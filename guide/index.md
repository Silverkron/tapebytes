<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/

Cassette data storage guide and capacity — TapeBytes

Learn how to record and recover files on cassette, estimate C60 and C90 capacity and choose between FSK and experimental stereo DQPSK.

MANUAL / BEFORE YOU RECORD

# How to store data on cassette tapes

## Technical guides

- [How TapeBytes turns a file into audio for cassette](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/) Follow a small text file as TapeBytes turns it into a WAV for cassette. Learn what the tones carry and try recovering the original file.

- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/) See what 48 kHz and 16-bit PCM mean, and why a small text file produces a much larger WAV.

- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/) Try recovering a file from a WAV. See what TapeBytes looks for in the audio and what it means when one block is missing.

- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/) Estimate how much data fits on one or both sides of a C60 or C90, and see how stereo and extra copies change the result.

- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/) Follow a sequence of bits as it becomes tones and see how FSK and 4-FSK change the data rate on cassette.

- [How tape speed affects data recovery](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/) See how a small change in tape speed can disrupt data and how TapeBytes tries to recover it with or without a reference tone.

- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/) See what travels on the left and right in mono, stereo with reference and stereo data, and why one channel can go quiet.

- [How TapeBytes recovers and verifies cassette data](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/) See when extra copies help, how TapeBytes verifies recovered files and when Reed–Solomon can repair missing data.

- [What is Reed–Solomon and how does it recover missing data?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/) A visual introduction to Reed–Solomon error correction, with examples from networks, QR codes and tape, and links to libraries in seven environments.

- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/) See how the DQPSK C60 prototype works, where its 4.28 MB estimate comes from, and how to test it on your deck.

## Your first complete round trip

- In Encode, choose a small file. You can keep the default settings for your first test.
- Generate the WAV. Use “Verify this WAV” to check that you can recover the file before recording it.
- In Studio, set the level. Press REC on the deck, start playback and let it run to the end.
- Rewind the tape. In Decode, capture sound from the deck or open the WAV you already captured. Download the file after it passes the checks.

### How the audio carries the files

TapeBytes represents files with tones and saves the sound in a WAV. During recovery it reads the tones, puts the pieces back together and checks the files before download.

Data goes on the left. The steady tone on the right helps track tape speed. To use both channels for data, turn off Reference tone.

For Mono, use one isolated track. In Stereo data with one copy, keep both tracks. With two copies, one complete track can be enough if you can read all its blocks. Keep both channels when using a reference tone.

### Local processing

Files and audio stay in this tab. No accounts or file uploads. The site integrates Google Tag Manager. Audio-device permissions are requested only when you use those controls. A compatible browser and HTTPS or localhost are needed for audio input.

## Recover files when tape speed varies

A deck can play tape slightly faster or slower. A steady tone on the right helps TapeBytes follow those changes. Without it, TapeBytes can look for the right timing in the data tones.

### Practical limits

A deck can weaken higher tones or lose the signal on a stretch of tape. Start with a short recording and check the recovered file before using a whole side.

### Connection checklist

Keep left and right channels separate. Match input and output sample rates in your audio settings and avoid mixing direct monitoring into playback. With a Fast Track Pro, set Mix to PB while recording.

### Crackles or missing reference?

If you hear crackling, first check levels and connections. Then check that the audio interface’s input and output use 48 kHz, or 48,000 signal measurements a second. On macOS, use Audio MIDI Setup. After the change, turn the input off and back on in TapeBytes and try a fresh capture.

### Motion and accessibility

Operation animations follow actual progress. Audio meters use the live signal. Reduced motion disables decorative animation; hidden tabs stop visual updates.

The introduction identifies the recovery website: tapebytes.lucasciacca.com. Include it so the recording remains understandable later.

## How much data can a cassette tape hold?

A C60 offers 30 minutes per side and a C90 offers 45. With two data channels at 2,400 bit/s each, TapeBytes estimates about 1.19 MB of archive data per C90 side with one copy, or 595 kB with two. Use Encode to check your files with your chosen settings.

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)

## What equipment do I need?

For a tape test, connect a stereo deck with line input and output to your computer. A USB audio interface can provide those connections. You can try generating and decoding a WAV without this equipment.

## Can I decode any cassette recording?

TapeBytes reads its own data format, including supported earlier versions. It is not a general decoder for Commodore, ZX Spectrum or Kansas City Standard tapes, nor a tool for converting music recordings into digital files. Start with a small file and verify a complete recording and recovery on your own equipment.

## The higher-capacity C60 prototype

The C60 prototype is an experimental mode that uses both channels to send more data. At 6,000 bit/s per channel, the software estimates about 4.28 MB of packed data across both sides. A tape test tells you how much you can recover on your deck.

Open the C60 prototype in Encode. If you download two WAVs, record the first on side A and the second on side B. You can open captures of the sides in Decode in either order. TapeBytes checks the contents once it has all the pieces it needs.

[Open the cassette audio decoder](https://tapebytes.lucasciacca.com/decode/)
[Read the technical documentation](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
