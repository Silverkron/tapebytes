import test from 'node:test';
import assert from 'node:assert/strict';
import {PROFILES, RATE, SPB, blockLocations, crc32, decode, encode, pack, unpack} from '../src/assets/codec.js';
import {readTrackedFskBlock} from '../src/assets/fsk-timing.js';
import {decodeRecording} from '../src/assets/reference.js';

function randomBytes(length, seed) {
 return Uint8Array.from({length}, () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed >>> 24;
 });
}

function recording(payload, options, stereo = false) {
 const lanes = stereo ? [0, 1] : [0];
 return lanes.map(lane => {
  const clean = encode(payload, new Float32Array(), () => {}, {...options, stereoData:stereo, lane});
  clean.fill(0, 0, 1.5 * RATE); // Remove the opening tone.
  const leadIn = 3661;
  let noise = 1541 + lane;
  return Float32Array.from({length:Math.ceil(clean.length / 1.0009) + leadIn + 4000}, (_, i) => {
   const t = (i - leadIn) / RATE;
   const wow = 0.0027 * RATE / (2 * Math.PI * 0.63) * (Math.sin(2 * Math.PI * 0.63 * t + 0.8) - Math.sin(0.8));
   const flutter = 0.0011 * RATE / (2 * Math.PI * 8.2) * Math.sin(2 * Math.PI * 8.2 * t);
   const p = (i - leadIn) * 1.0009 + wow + flutter;
   const index = Math.floor(p);
   const fraction = p - index;
   noise = (Math.imul(noise, 1664525) + 1013904223) >>> 0;
   return 0.7 * ((clean[index] ?? 0) * (1 - fraction) + (clean[index + 1] ?? 0) * fraction) +
    0.013 * (2 * noise / 2 ** 32 - 1);
  });
 });
}

test('FSK tracks changing speed in mono without the opening tone or a reference channel', () => {
 const payload = randomBytes(1400, 24919);
 const [samples] = recording(payload, {profile:'fsk1200'});
 assert.deepEqual(decode(samples, () => {}, {autoSpeed:false}).payload, payload);
});

test('one-copy stereo 4-FSK finds missing headers and verifies the whole file without a pilot', async () => {
 const bytes = randomBytes(18073, 190873);
 const {payload} = await pack([new File([bytes], 'test.bin')]);
 const channels = recording(payload, {profile:'4fsk2400', redundancy:1}, true);
 const [archive] = decodeRecording(channels.reverse(), () => {}, {reference:true, autoSpeed:false});
 assert.equal(archive.blocks, 18);
 assert.equal(archive.version, 4);
 assert.equal(archive.reference, undefined);
 assert.deepEqual((await unpack(archive.payload))[0].bytes, bytes);
});

test('crossed stereo tail is decoded with speed fluctuations on both lanes',async()=>{
 const bytes=randomBytes(19111,190873);
 const {payload}=await pack([new File([bytes],'crossed.bin')]);
 const channels=recording(payload,{profile:'4fsk2400',redundancy:2},true);
 const [archive]=decodeRecording(channels,()=>{},{autoSpeed:false});
 assert.equal(archive.blocks,19);
 assert.equal(archive.version,5);
 assert.deepEqual((await unpack(archive.payload))[0].bytes,bytes);
});

test('a nearby starting phase recovers a 4-FSK block whose first clock path fails CRC', () => {
 const payload = randomBytes(1024, 417);
 const options = {profile:'4fsk2400'};
 const clean = encode(payload, new Float32Array(), () => {}, options);
 const [block] = blockLocations(payload.length, 0, options);
 // Read the six known header bytes used for timing. At sample 10 of a
 // nominal header bit the 1,200 Hz tone peaks and 2,400 Hz crosses zero.
 const headerTail = Uint8Array.from({length:6}, (_, i) => {
  let byte = 0;
  for (let bit = 0; bit < 8; bit++) {
   const sample = block.data - (48 - i * 8 - bit) * SPB + 10;
   byte = (byte << 1) | Number(clean[sample] < 0.25);
  }
  return byte;
 });
 const shifted = clean.slice();
 shifted.fill(0, block.data, block.end);
 shifted.set(clean.subarray(block.data, block.end), block.data - 24);
 const profile = {...PROFILES.find(p => p.id === options.profile), step:40, sampleRate:RATE};
 const header = {...PROFILES[0], step:SPB, sampleRate:RATE};
 const crc = crc32(payload);
 const result = readTrackedFskBlock(shifted, block.data, payload.length, profile, header, headerTail, bytes => crc32(bytes) === crc);
 assert.deepEqual(result, payload);
});
