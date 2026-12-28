// Score all symbol alignments in one block with sliding quadrature correlations.
function toneWindows(samples, from, to, {step, tones, sampleRate}) {
 from = Math.max(0, Math.floor(from));
 to = Math.min(samples.length - step + 1, Math.ceil(to));
 const size = Math.max(0, to - from);
 const powers = new Float32Array(size);
 const runnersUp = new Float32Array(size);
 const totals = new Float32Array(size);
 const symbols = new Uint8Array(size);
 const inPhase = new Float64Array(size + step);
 const quadrature = new Float64Array(size + step);

 for (const [symbol, hz] of tones.entries()) {
  // A symbol contains a whole number of periods of every tone in its profile.
  const cos = Float64Array.from({length:step}, (_, i) => Math.cos(2 * Math.PI * hz * i / sampleRate));
  const sin = Float64Array.from({length:step}, (_, i) => Math.sin(2 * Math.PI * hz * i / sampleRate));
  for (let i = 0; i < inPhase.length - 1; i++) {
   const sample = samples[from + i] || 0;
   inPhase[i + 1] = inPhase[i] + sample * cos[i % step];
   quadrature[i + 1] = quadrature[i] + sample * sin[i % step];
  }
  for (let i = 0; i < size; i++) {
   const power = (inPhase[i + step] - inPhase[i]) ** 2 + (quadrature[i + step] - quadrature[i]) ** 2;
   totals[i] += power;
   if (power > powers[i]) {
    runnersUp[i] = powers[i];
    powers[i] = power;
    symbols[i] = symbol;
   } else if (power > runnersUp[i]) {
    runnersUp[i] = power;
   }
  }
 }

 // The floor reduces the influence of near silence on timing.
 const floor = step * step * 0.00002;
 for (let i = 0; i < size; i++) powers[i] = (powers[i] - runnersUp[i]) / (totals[i] + floor);
 return {
  confidence: pos => powers[pos - from] ?? 0,
  symbol: pos => symbols[pos - from] ?? 0,
 };
}

function readTimedSymbols(windows, position, length, bits) {
 const bytes = new Uint8Array(length);
 const symbolsPerByte = 8 / bits;
 for (let byte = 0; byte < length; byte++) {
  for (let symbol = 0; symbol < symbolsPerByte; symbol++) {
   const pos = Math.round(position(byte * symbolsPerByte + symbol));
   bytes[byte] = (bytes[byte] << bits) | windows.symbol(pos);
  }
 }
 return bytes;
}

function trackClock(windows, start, step, count, windowSize, initialVelocity = 0) {
 const radius = 8;
 const penalty = 0.027;
 const shifts = [];
 let shift = 0;
 let velocity = initialVelocity;
 for (let begin = 0; begin < count; begin += windowSize) {
  const end = Math.min(count, begin + windowSize);
  const prediction = shift + velocity;
  const center = Math.round(prediction);
  let best = -Infinity;
  let bestShift = center;
  for (let candidate = center - radius; candidate <= center + radius; candidate++) {
   let score = -penalty * (candidate - prediction) ** 2;
   for (let i = begin; i < end; i++) score += windows.confidence(start + i * step + candidate);
   if (score > best) {
    best = score;
    bestShift = candidate;
   }
  }
  velocity = 0.65 * velocity + 0.35 * (bestShift - shift);
  shift = bestShift;
  shifts.push(shift);
 }
 // Place each estimate at the center of the window whose symbols voted for it.
 return i => {
  const window = Math.max(0, (i - (windowSize - 1) / 2) / windowSize);
  const index = Math.floor(window);
  const fraction = window - index;
  const current = shifts[index];
  const next = shifts[index + 1] ?? current;
  return start + i * step + current + fraction * (next - current);
 };
}

function signedConfidence(windows, pos, symbol) {
 return windows.confidence(pos) * (windows.symbol(pos) === symbol ? 1 : -1);
}

export function readTrackedFskBlock(samples, dataStart, length, profile, headerProfile, headerBytes, validate) {
 const {step, bits} = profile;
 const count = length * 8 / bits;
 const end = dataStart + count * step;
 const margin = 2 * headerProfile.step + Math.ceil(count * step * 0.004);
 if (!length || dataStart < 0 || dataStart >= samples.length || end - margin > samples.length) return null;
 const data = toneWindows(samples, dataStart - margin, end + margin, profile);

 // Use the known tail of the CRC-validated header to fix the first payload
 // boundary before the decision-directed loop follows unknown data.
 const tail = headerBytes.subarray(-6);
 const headerStep = headerProfile.step;
 const headerStart = dataStart - tail.length * 8 * headerStep;
 const search = Math.floor(headerStep * 0.8);
 const header = toneWindows(samples, headerStart - search, dataStart + search + 1, headerProfile);
 let best = -Infinity;
 let start = dataStart;
 for (let shift = -search; shift <= search; shift++) {
  let score = 0;
  for (let i = 0; i < tail.length * 8; i++) {
   const bit = (tail[i >> 3] >> (7 - (i & 7))) & 1;
   score += signedConfidence(header, headerStart + shift + i * headerStep, bit);
  }
  for (let i = 0; i < Math.min(16, count); i++) score += 0.25 * data.confidence(dataStart + shift + i * step);
  if (score > best) {
   best = score;
   start = dataStart + shift;
  }
 }
 // The slow header can leave the first fast symbol ambiguous. Try nearby
 // starting phases only if the previous clock path failed the block CRC.
 const halfStep = Math.round(step / 2);
 for (const shift of [0, -halfStep, halfStep, -step, step]) {
  const position = trackClock(data, start + shift, step, count, 24);
  if (position(0) < 0 || position(count - 1) + step >= samples.length + 1) continue;
  const bytes = readTimedSymbols(data, position, length, bits);
  if (validate(bytes)) return bytes;
 }
 return null;
}

export function recoverTrackedFskHeader(samples, magicStart, framing, validate) {
 const {profile, preamble, magic, byteLength} = framing;
 const {step} = profile;
 const search = Math.floor(step * 0.8);
 const first = magicStart - preamble * step;
 const knownCount = preamble + magic.length * 8;
 const end = first + (knownCount + byteLength * 8) * step;
 const margin = step * 4;
 if (first < -margin || end - margin > samples.length) return null;
 const windows = toneWindows(samples, first - margin, end + margin, profile);
 const symbols = Array.from({length:knownCount}, (_, i) => {
  if (i < preamble) return i % 2;
  const bit = i - preamble;
  return (magic[bit >> 3] >> (7 - (bit & 7))) & 1;
 });

 // Align the alternating preamble and the magic at a small range of local
 // rates. A good match provides the starting phase and speed for the header.
 const candidates = [];
 for (let shift = -search; shift <= search; shift += 5) {
  for (let rate = -6; rate <= 6; rate++) {
   const drift = rate * step * 0.00109375;
   let score = 0;
   for (let i = 0; i < knownCount; i++) {
    const pos = Math.round(first + shift + i * (step + drift));
    score += signedConfidence(windows, pos, symbols[i]);
   }
   if (score >= knownCount * 0.25) candidates.push({shift, drift, score});
  }
 }
 candidates.sort((a, b) => b.score - a.score);
 const count = byteLength * 8;
 const windowSize = 12;
 for (const {shift, drift} of candidates.slice(0, 12)) {
  const estimated = Math.round(first + shift + knownCount * (step + drift));
  for (const delta of [0, -5, 5]) {
   const start = estimated + delta;
   const tracked = trackClock(windows, start, step, count, windowSize, drift * windowSize);
   for (const position of [tracked, i => start + i * (step + drift)]) {
    if (position(count - 1) + step >= samples.length + 1) continue;
    const bytes = readTimedSymbols(windows, position, byteLength, 1);
    const header = validate(bytes);
    if (header) return {...header, dataStart:Math.round(position(count)), offset:magicStart};
   }
  }
 }
 return null;
}
