<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/

How to decode a cassette WAV back into digital files — TapeBytes

See how TapeBytes finds headers, demodulates FSK, recovers missing blocks and verifies a file. Learn how to interpret an incomplete cassette decode.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How to decode a cassette WAV back into digital files

TapeBytes reads a cassette recording as audio samples, locates blocks and identifies the tones that represent data. It accepts a block after checking its CRC. When all the blocks are present, it checks the assembled archive and verifies the SHA-256 hash of each file before offering it for download.

## On this page

- [Start with an intact capture and the right channels](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/#section-1)
- [Find the block boundaries and read the header](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/#section-2)
- [Read the tones at the right moment](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/#section-3)
- [Merge valid block copies without counting duplicates](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/#section-4)
- [Assemble the archive and check each file](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/#section-5)
- [Try a clean decode, then diagnose a missing block](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/#section-6)

## Check the example

[Download the original text](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Download the sample WAV](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Start with an intact capture and the right channels

The main FSK decoding path uses one or two PCM channels at 48 kHz. You can import the WAV you originally generated or a WAV captured from a cassette deck’s line output. When the source is a tape, the digitized audio can differ substantially from the generated samples. Background noise, level changes and small speed variations can be present even when the file is eventually recovered byte for byte.

Keep both channels separate if the recording is stereo. In data-plus-reference mode, the left channel carries the blocks and the right must preserve the continuous 3 kHz timing tone for dedicated reference correction. In stereo data mode both channels can contain blocks. For the mono example supplied here, select Mono and use the audio channel in the file. The experimental DQPSK transport has its own decoder and can assemble separately captured sides.

## Find the block boundaries and read the header

For the current FSK block formats, the encoder sends a short synchronization pattern and a header at 300 bits per second. The decoder scans the samples at candidate phases for a format marker such as TVBLK003, TVBLK004 or TVBLK005. The marker is followed by fields that identify the modulation profile, archive length, block index, expected payload length and copy number.

The decoder validates the header CRC and checks whether those fields are consistent. An apparent marker discovered in noise does not identify a usable block by itself. A validated header gives the decoder the approximate beginning of the data and tells it which tones and symbol duration to expect in the faster payload.

When the ordinary scan misses a header, TapeBytes can use neighboring headers that it has already validated to estimate the missing slot’s position. It searches nearby and still requires the recovered header to pass validation before reading the block data. The expected position is a search hint.

## Read the tones at the right moment

A frequency detector evaluates the signal around a candidate symbol boundary. Binary FSK uses two tones, corresponding to one bit per symbol. Four-tone FSK uses four possible tones, so a recognized symbol gives two bits. The decoder combines the detected symbols in sequence to build bytes.

When a usable right-channel reference is enabled, TapeBytes can correct the data channel’s timing by resampling it using intervals measured on the reference. For recordings without reference correction, the normal reading path can use an opening tone to estimate a constant overall speed offset if that option is enabled. It begins with fixed symbol timing and checks the resulting block.

If a block does not validate, the decoder has a separate timing recovery path that estimates nearby symbol boundaries from the data tones themselves. It can try nearby starting phases and reread the block. The recovered bytes still have to match the CRC in the block header. These retries can correct some timing errors when enough of the signal is present. Clipped or missing audio can put a block beyond recovery.

## Merge valid block copies without counting duplicates

Blocks belong to an archive group identified by fields including the format, archive length, expected archive CRC, profile and number of copies. Within a group, each block index occupies exactly one position. If the first copy fails the payload CRC, TapeBytes can use a valid copy encountered later on the same channel or the opposite stereo channel.

The progress number counts unique block indexes recovered from that group. For example, 115 out of 116 means one block position is still missing, even if the whole recording was made with two copies. Finding another copy of a block already accepted leaves that count unchanged.

The current FSK transport selects a readable copy for each block. CRC checking can reject changed bytes, and copying gives the decoder more than one chance to read them. In the experimental DQPSK transport, Reed–Solomon repair can additionally reconstruct some missing blocks using separate repair data.

![Decoder flowchart: PCM capture, preamble, block header, tone and timing recovery, block CRC, archive and file verification.](https://tapebytes.lucasciacca.com/guide-figures/decode-audio-en.webp)

The preamble and header locate the data symbols. The decoder accepts a valid copy of each block, then verifies the assembled archive and the SHA-256 of each file.

## Assemble the archive and check each file

After collecting every block, TapeBytes places the bytes in block-index order, trims the result to the archive length and checks its CRC. The manifest then tells the application the names, types, sizes and SHA-256 hashes of the files. It extracts the specified number of bytes and computes a fresh hash for every file.

For the bundled mono example, the expected recovered file is tapebytes-demo.txt, 15 bytes. Its SHA-256 is b7879a4bab18d3ad683ad0d185d1084d7b46549200f2a313dd2e6e713176f4fb. An independently computed matching hash gives you a comparison between the recovered file and the original. The hash describes file content rather than what the audio waveform looks like.

If you want to check the file independently after download, calculate its hash with a local tool. On macOS, for example, use shasum -a 256 tapebytes-demo.txt. On Linux, sha256sum tapebytes-demo.txt is commonly available. Compare the 64 hexadecimal characters with the expected digest.

## Try a clean decode, then diagnose a missing block

Import the bundled WAV in Decode in Mono mode and download the recovered text. Compare its hash with the value above. Repeat the test using audio captured from an actual cassette. Keeping the generated WAV as well as the separate capture makes it possible to isolate an encoding problem from a playback or recording problem.

A second software test can show exactly what duplication does. Generate 2,304 bytes with the byte at index i equal to i modulo 256, save them as blocks.bin with type application/octet-stream, and encode using stereo data, FSK 1,200 and two copies without a spoken introduction. In the current codec this produces a 2,453-byte archive with three blocks. Mute the first block’s payload in the first copy while preserving its header and the other channel. A valid second copy still gives three recovered blocks. Mute both payload copies of that block instead and the decoder reports two out of three.

For a real incomplete capture, check whether you recorded the complete WAV and retained both channels. Then check level, clipping, tape speed and channel settings. Compare with a fresh capture before editing the signal. If the original WAV works but the capture loses blocks across repeated attempts, a lower data rate or another copy is a reasonable setting for a new recording.

## Sources

- [TapeBytes block scanning and archive assembly](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes FSK timing recovery](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)
- [TapeBytes reference correction and recording decoder](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [GNU Radio Symbol Sync reference](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Related guides

- [How to encode digital files as cassette audio](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/)
- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/)
- [Cassette wow and flutter: recovering the data clock](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)

[Open the cassette audio decoder](https://tapebytes.lucasciacca.com/decode/)
