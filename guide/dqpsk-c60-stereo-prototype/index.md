<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/

How TapeBytes’ stereo DQPSK prototype works on a C60 — TapeBytes

See how the DQPSK C60 prototype works, where its 4.28 MB estimate comes from, and how to test it on your deck.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How TapeBytes’ stereo DQPSK prototype works on a C60

The C60 prototype is an experimental TapeBytes mode. Its planner estimates about 4.28 MB across two sides at 6,000 bit/s per channel. See where that capacity comes from and what to test on your own deck.

## On this page

- [What am I testing with the C60 prototype?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-1)
- [How can a tone carry data without changing frequency?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-2)
- [How does TapeBytes find where to start reading?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-3)
- [What if part of the tape is damaged?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-4)
- [What is in the WAV for each side?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-5)
- [How much fits on a C60?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-6)
- [How can I compare both rates on my deck?](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-7)

## What am I testing with the C60 prototype?

In standard mode, TapeBytes chooses which tone to play in each interval. The prototype uses several tones together on both the left and right channels. That allows it to send more data in the same time.

You can check a generated WAV directly in Decode. To find out whether your equipment preserves the signal, also run a separate test that records and captures the sound in stereo.

## How can a tone carry data without changing frequency?

A tone repeats the same oscillation. Its phase describes where we are in that cycle. Imagine a hand rotating around a dial. Moving it a quarter turn ahead changes its position by 90 degrees while it continues rotating at the same rate.

In the prototype, a pair of bits chooses one of four changes from one interval to the next. TapeBytes reads the difference between successive phases. The full name is differential quadrature phase-shift keying (DQPSK).

At the higher rate, 20 data tones work together on each channel. Each carries two bits per interval, at 150 intervals a second. That gives 20 × 2 × 150 = 6,000 bits per second per channel before the other signals needed for decoding.

![Two curves for the same tone show a peak arriving one quarter of a cycle earlier in the second curve.](https://tapebytes.lucasciacca.com/guide-figures/phase-shift-en.webp)

Compare the colored dots. A 90° advance moves the peak by a quarter of a cycle. Both curves still complete the same number of cycles in the same time.

## How does TapeBytes find where to start reading?

Each packet, or stretch of signal carrying a block, starts with two short bursts separated by a gap. Those markers help TapeBytes find the start of the data.

During the packet, a 6,000 Hz pilot tone helps follow small speed changes. Each channel carries its own pilot along with data. Keep left and right separate and check that the recording level leaves the peaks intact.

![Peaks at the start of a generated packet. Two bursts are separated by a gap before the data and pilot begin together.](https://tapebytes.lucasciacca.com/guide-figures/packet-start-en.webp)

The two bursts show where to look for the data. The blue peaks mark the start of the packet, where the pilot accompanies the data tones.

## What if part of the tape is damaged?

The prototype adds eight repair blocks to each group of up to 64 data blocks. Those repair blocks carry information calculated from the group using a method called Reed–Solomon.

In a full group, any 64 valid blocks out of 72 can be enough to rebuild the missing pieces. A long interruption or the loss of an entire channel can exceed that repair allowance. Files become available when the final checks pass.

## What is in the WAV for each side?

TapeBytes combines the files into an archive, a package with the data and the details needed to rebuild them. When the browser supports them, it tries gzip and Brotli, two lossless compression methods, and uses a compressed version only if it takes less space.

If everything fits on one side, download the WAV for side A. If it needs both, download two WAVs and record each on its own side. Decode accepts captures of the sides in either order.

## How much fits on a C60?

A nominal C60 has 30 minutes per side. With two channels at 6,000 bit/s each, the planner estimates about 2.14 MB of packed data per side, or about 4.28 MB across both sides. The estimate accounts for time used for alignment and repair.

The chart compares the two available rates on the same side. The original files can have a different size from the packed archive because some files compress and the archive also stores details needed to restore them.

| Setting per channel | Packed bytes per C60 side | Packed bytes across both sides |
| --- | --- | --- |
| 4,800 bit/s | 1,742,808 | 3,485,616 |
| 6,000 bit/s | 2,140,120 | 4,280,240 |

![Two bars show the C60 packed archive budget per side. The 4,800 bit/s profile fits about 1.743 MB and the 6,000 bit/s profile about 2.140 MB.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-en.webp)

Compare how much packed data the planner estimates for the same 30-minute side at each rate. In the chart, one MB equals one million bytes.

## How can I compare both rates on my deck?

Open the C60 prototype in Encode and start with a small file. Generate a WAV, check it in Decode and then record it on tape. Capture the playback with the channels kept separate and open that capture in Decode.

Repeat at 4,800 and 6,000 bit/s using the same connections and levels. Compare recording times and recovered files. The planner tells you what fits in the generated signal, and the tape test shows what you can recover from your own cassette.

## Sources

- [MathWorks, differential quadrature phase shift keying](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [TapeBytes, experimental stereo modem source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [TapeBytes, volume planner and repair source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [TapeBytes, controlled prototype recovery tests](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Related guides

- [What is Reed–Solomon and how does it recover missing data?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/)
- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [How tape speed affects data recovery](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [How TapeBytes recovers and verifies cassette data](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)
- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
