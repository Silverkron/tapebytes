<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/

How TapeBytes’ stereo DQPSK prototype works on a C60 — TapeBytes

Explore TapeBytes’ experimental C60 mode: stereo DQPSK, timing pilots, Reed–Solomon repair and a calculated capacity of about 4.28 MB.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How TapeBytes’ stereo DQPSK prototype works on a C60

The TapeBytes C60 prototype sends data at 4,800 or 6,000 bit/s per channel by changing the phase of several carriers in parallel. At 6,000 bit/s, the planner allows about 4.28 MB of packed archive data across two 30-minute sides. Your usable capacity depends on whether your deck, tape and capture path can reproduce the signal.

## On this page

- [What makes the C60 mode experimental](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-1)
- [How differential phase carries data across several tones](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-2)
- [How markers and the 6 kHz pilots keep packets aligned](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-3)
- [How frame checks and repair blocks handle dropouts](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-4)
- [How files are packed and divided between sides A and B](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-5)
- [What fits on a nominal C60 in the software planner](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-6)
- [Run a repeatable stereo tape test](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/#section-7)

## What makes the C60 mode experimental

The prototype is a separate recording format available under Encode. It carries an archive using both stereo tracks, with a timing pilot embedded in each track. The encoder can generate a WAV for one side or split a larger archive across two side WAVs. This is useful for testing transfer rates and recovery on real tape alongside the standard FSK formats.

The high-rate settings place more demands on the recording path. The signal depends on several carriers arriving together with enough signal quality for the decoder to distinguish their phase changes. A successful software round trip demonstrates that the modem, framing, repair and file checks are connected. A physical pass through your deck is a separate test. Try both settings if you want to measure that difference directly.

## How differential phase carries data across several tones

In DQPSK, each carrier encodes a pair of bits as one of four phase changes compared with the preceding symbol on that carrier. The four choices cover the directions 0°, +90°, −90° and 180°. An initial symbol supplies the phase reference. Once transmission is underway, the receiver compares successive phases for the same frequency. A phase shift that affects two consecutive symbols equally has less effect on that comparison.

TapeBytes sends 16 data carriers at 4,800 bit/s per channel and 20 at 6,000 bit/s per channel. A symbol takes 320 samples at 48 kHz, so the modem sends 150 symbol intervals each second. At the higher rate, 20 carriers × 2 bits × 150 intervals/s yields 6,000 bit/s on one channel before frame overhead. Both stereo tracks run this scheme in parallel. The 48 kHz number describes the sampling of each waveform, while the smaller numbers describe how many bits the carriers can represent.

Of the 320 samples in each symbol interval, 256 contain the part used for frequency analysis and 64 form a cyclic prefix, a copy of the tail placed at the beginning. The prefix provides room for some uncertainty in the start of the analysis window and for limited signal spreading. Synchronization and the pilot are still important when tape speed changes.

## How markers and the 6 kHz pilots keep packets aligned

At the start of each packet, two pilot pulses separated by a gap form an acquisition marker. The receiver searches for both pulses, estimates their timing and starts reading the following symbol windows. The initial search for this format covers up to the first 60 seconds of the capture. If you have a long blank lead-in, trim it on a copy of the captured WAV so the first recorded signal is within that window.

A 6 kHz pilot accompanies the data carriers on each channel. Its phase informs small timing corrections while a packet is being read. Each channel has its own marker and pilot, so the decoder processes the tracks separately. This arrangement differs from the standard FSK reference mode, which reserves the right track for the 3 kHz pilot. The prototype needs the captured left and right signals kept separate so the modem can identify their own framing and data.

Clipping can distort the composite waveform because carriers sometimes add to a large peak. Loss of high frequencies or an interruption to the pilot can keep the receiver from staying aligned. These effects vary with the deck, tape and capture path. The pilot offers timing information when it survives the recording.

## How frame checks and repair blocks handle dropouts

A data or repair frame contains up to 1,024 bytes in its block area and a 32-byte header. The decoder uses the header for side, group and block position. It checks the header and the block separately. A payload that fails CRC is treated as an erasure, so an intact header can still tell TapeBytes where a block is missing.

The prototype adds eight Reed–Solomon repair blocks to each group of up to 64 data blocks. In a full group, any 64 valid blocks out of 72 can supply the information needed for reconstruction. The encoder spreads blocks across up to four groups to distribute a short stretch of damage. A long dropout may exceed the repair budget of individual groups. Losing a complete stereo channel generally removes many more blocks than the parity can replace.

After repair, the decoder checks the side’s bytes again. When all sides are present, it checks that their identifiers, offsets and lengths agree, verifies the digest of the joined archive and verifies each unpacked file. The side and archive checks are part of the same end-to-end pass that makes files available for download.

## How files are packed and divided between sides A and B

The preparation step compares the raw bytes of each file with gzip and Brotli where the browser has compatible stream support. TapeBytes stores the representation with the lower contribution to archive size. Highly repetitive files may shrink substantially. An already compressed archive or image may stay raw. The displayed packed size includes an archive manifest and is the amount the side planner uses.

When the packed archive fits on one side, Encode offers side A. For a larger archive within capacity, it divides the packed data across side A and side B. Each side carries the archive digest plus its own offset and identification. The two sides can be imported in either order. The first verified side remains in the current browser session while TapeBytes waits for the other. Keep both captures and complete the import in the same session. A browser reading a Brotli-packed file needs support for Brotli decompression.

## What fits on a nominal C60 in the software planner

A C60 gives you 1,800 nominal seconds per side. At 6,000 bit/s per channel the raw modulation rate would account for 5.4 million bytes across both sides if every symbol carried payload. The planner accounts for markers, frame headers, alignment, repair blocks and the space reserved for each side’s own header. This leaves 2,140,120 bytes of packed archive per side, or 4,280,240 across both. The archive manifest occupies part of that budget.

For an exact planning check, four million packed bytes split into two parts of two million bytes at 6,000 bit/s. With the headers and repair blocks included, the generated WAV for each side lasts about 1,682.61 seconds, or 28 minutes 2.61 seconds. At 4,800 bit/s, two sides together have a smaller budget and the same packed archive exceeds it. These are decimal bytes and nominal recording times. The packed file size, usable tape length and reliability of a physical recording are distinct limits.

| Setting per channel | Packed bytes per C60 side | Packed bytes across both sides |
| --- | --- | --- |
| 4,800 bit/s | 1,742,808 | 3,485,616 |
| 6,000 bit/s | 2,140,120 | 4,280,240 |

![Two bars show the C60 packed archive budget per side. The 4,800 bit/s profile fits about 1.743 MB and the 6,000 bit/s profile about 2.140 MB.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-en.webp)

The planner allows 1,742,808 or 2,140,120 bytes per 30-minute side after deducting the 40-byte volume header. This is a calculation for the generated WAV. Physical capacity still needs testing on the target deck.

## Run a repeatable stereo tape test

In Encode, open C60 prototype · stereo data and choose Prepare 2 MB test file to create the built-in deterministic test input, or prepare a small file you can discard. Choose the tape duration and rate and note the original size, packed size and planned duration. Generate each available side WAV and decode those generated files first to check the software path.

Record each WAV on its corresponding side with a wired stereo connection. Test levels using a short sample and preserve both tracks independently. Capture the playback as unprocessed stereo PCM WAV. For direct import, use 48 kHz, 16-bit stereo PCM, which matches the prototype’s output format. Then open the capture under Decode, From a file, and import the remaining side if the decoder asks for it. Verify the recovered file byte for byte or by comparing its SHA-256 digest with a separately saved original digest.

Log the deck, tape, input and output routing, rate, side duration, number of repaired blocks and whether final verification passed. Repeat with the lower rate if the first recording fails, changing one setting at a time. The repository has software tests that deliberately erase frames and test speed variation. Your physical captures are the evidence for what your setup can store.

## Sources

- [MathWorks, differential quadrature phase shift keying](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [TapeBytes, experimental stereo modem source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [TapeBytes, volume planner and repair source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [TapeBytes, controlled prototype recovery tests](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Related guides

- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [Cassette wow and flutter: recovering the data clock](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)
- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
