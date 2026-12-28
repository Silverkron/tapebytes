<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/

Cassette data storage guide and capacity — TapeBytes

Learn how to record and recover files on cassette, estimate C60 and C90 capacity and choose between FSK and experimental stereo DQPSK.

MANUAL / BEFORE YOU RECORD

# How to store data on cassette tapes

## Technical guides

- [How to encode digital files as cassette audio](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/) Follow a file through TapeBytes from bytes and metadata to FSK tones and a recordable WAV, then verify the result with a small reproducible example.

- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/) Understand how TapeBytes stores a cassette signal in RIFF WAV, what 48 kHz and 16-bit PCM mean, and how to inspect a real example.

- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/) See how TapeBytes finds headers, demodulates FSK, recovers missing blocks and verifies a file. Learn how to interpret an incomplete cassette decode.

- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/) Compare C60 and C90 data capacity in bytes per side and per tape. See how 4-FSK bitrate, stereo channels, block overhead and copies change the TapeBytes estimate.

- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/) Learn how two FSK tones carry one bit and four tones carry two. Compare TapeBytes frequencies, symbol rates and PCM samples with a worked byte example.

- [Cassette wow and flutter: recovering the data clock](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/) See how tape speed changes shift FSK symbols and how TapeBytes uses a 3 kHz pilot, adaptive timing and CRC checks to recover blocks.

- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/) Compare TapeBytes cassette channel modes, see what is recorded on left and right, and choose a setup for more capacity or reliable timing.

- [Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/) Learn how TapeBytes checks blocks with CRC32, verifies files with SHA-256, uses repeated FSK copies and repairs missing DQPSK blocks with Reed–Solomon.

- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/) Explore TapeBytes’ experimental C60 mode: stereo DQPSK, timing pilots, Reed–Solomon repair and a calculated capacity of about 4.28 MB.

## Your first complete round trip

- Choose files, modulation and redundancy in Encode. The right-channel reference is enabled by default.
- Generate the stereo WAV. Left carries data; right carries the 3 kHz reference. The spoken introduction is optional.
- In Studio, use the generated WAV or open a saved one. Calibrate the level, press REC on the deck and start the playback countdown.
- In Decode, capture both channels or open a recorded WAV. Match the channel mode to the recording and download the files after verification.

### FSK and 4-FSK recording formats

TapeBytes reads TVFSK001/002 and TVBLK003–005. Stereo data uses both channels. The TVBLK005 layout crosses the final copies when it shortens the recording. Every recovered archive and file must pass its integrity checks.

Reference enabled: data on the left, 3 kHz reference on the right. Disable it to store data on both channels. With two copies, blocks cross channels at different times; capacity is similar to one data channel.

Mono input: connect one isolated channel, never a sum of L + R. Stereo data with ×1 needs both channels; with ×2, either complete channel contains all blocks. Reference correction requires stereo. Without it, the left data channel can be read with correction disabled. Hardware validation is still required for the new stereo-data mode.

### Local processing

Files and audio stay in this tab. No accounts or file uploads. The site integrates Google Tag Manager. Audio-device permissions are requested only when you use those controls. A compatible browser and HTTPS or localhost are needed for audio input.

## Recover files when tape speed varies

A separate 3 kHz reference helps track tape speed. Without it, the FSK decoder can retry missing blocks with adaptive timing, nearby starting phases and a search for missing headers.

### Practical limits

Higher data rates need a cleaner signal. Clipping or dropouts can damage every copy of a block. Verify a recording from your own deck before relying on it.

### Connection checklist

Keep left and right channels separate. Match input and output sample rates in your audio settings and avoid mixing direct monitoring into playback. With a Fast Track Pro, set Mix to PB while recording.

### Crackles or missing reference?

Crackling can be caused by the sample rate configured for the audio interface, especially when input, output and the browser audio engine are not aligned. On macOS, open Audio MIDI Setup, select the interface and set input and output to 48,000 Hz (48 kHz), the sample rate TapeBytes uses for WAV files. Then disable and re-enable the input in TapeBytes to recreate the audio connection. This setting is separate from the reference tone frequency (3 kHz). If crackling persists, check levels, connections and drivers and compare a capture made with Audacity. The reference cannot restore missing audio samples.

### Motion and accessibility

Operation animations follow actual progress. Audio meters use the live signal. Reduced motion disables decorative animation; hidden tabs stop visual updates.

The introduction identifies the recovery website: tapebytes.lucasciacca.com. Include it so the recording remains understandable later.

## How much data can a cassette tape hold?

A C60 gives you 30 minutes per side and a C90 gives you 45. On a C90 at 2,400 bit/s per channel with both channels carrying 4-FSK data, the archive budget is about 1.19 MB per side with one copy or 595 kB with two. File metadata and a spoken introduction reduce the available space. Use the live estimate in Encode for your files.

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)

## What equipment do I need?

A stereo cassette recorder with line input and output, suitable cables, and a computer with stereo audio input and output. A USB audio interface can provide these connections. For a first software check, generate a WAV and verify it directly in Decode before recording a cassette.

## Can I decode any cassette recording?

TapeBytes reads its own data format, including supported earlier versions. It is not a general decoder for Commodore, ZX Spectrum or Kansas City Standard tapes, nor a tool for converting music recordings into digital files. Start with a small file and verify a complete recording and recovery on your own equipment.

## Experimental stereo DQPSK for C60

DQPSK runs at 4,800 or 6,000 bit/s per channel. The software plan at 6,000 bit/s fits about 4.28 MB of packed data across both sides of a nominal C60. The mode uses timing pilots and Reed–Solomon repair. Verify capacity and recovery on your own deck.

In Encode, open the C60 prototype and prepare the files. Record each downloaded WAV on its own side, then import the captured sides in Decode in either order. The app verifies the full archive before making files available.

[Open the cassette audio decoder](https://tapebytes.lucasciacca.com/decode/)
[Read the technical documentation](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
