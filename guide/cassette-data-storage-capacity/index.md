<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/

How much data can a C60 or C90 cassette hold? — TapeBytes

Compare C60 and C90 data capacity in bytes per side and per tape. See how 4-FSK bitrate, stereo channels, block overhead and copies change the TapeBytes estimate.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How much data can a C60 or C90 cassette hold?

With 4-FSK at 2,400 bit/s per data channel, TapeBytes fits about 0.79 MB of archive data on one C60 side or 1.19 MB on one C90 side using stereo data and one copy. With two copies, those estimates fall to about 0.40 MB and 0.59 MB per side. These are software estimates for nominal tape lengths without a spoken introduction. Your file allowance is smaller once the archive includes its file manifest.

## On this page

- [How long is one side of a C60 or C90?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-1)
- [What bitrate, stereo and copies contribute](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-2)
- [C60 and C90 capacity in TapeBytes at 2,400 bit/s](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-3)
- [Why the archive budget is below the raw bitrate ceiling](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-4)
- [What changes at the end of a side and in DQPSK](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-5)

## How long is one side of a C60 or C90?

A C60 gives you a nominal 30 minutes per side, or 1,800 seconds. A C90 gives you 45 minutes per side, or 2,700 seconds. Set the duration for the side you are recording in Encode. For a total across both sides, calculate the budget for each side and add them. For the FSK workflow, prepare one WAV per side.

These durations refer to tape time. If you have already recorded part of a side, start with the remaining time. A non-recordable leader and variation in a deck’s real running time matter when the WAV nearly fills the side. Leave room at the end and check that the recording reaches the final block.

Keep the archive size and the WAV size separate. The archive is the data being sent by the audio signal. The WAV stores the audio samples of that signal, so a long stereo recording can occupy tens or hundreds of megabytes on a computer while carrying a much smaller file through the cassette.

## What bitrate, stereo and copies contribute

A quick ceiling before overhead is seconds × bits per second per data channel × data channels ÷ 8 ÷ copies. A C60 side at 2,400 bit/s has 1,800 × 2,400 ÷ 8 = 540,000 bytes of raw capacity with one channel and one copy. Both channels carrying data would raise that ceiling to 1,080,000 bytes for one copy, or bring it back to 540,000 for two copies.

Count data channels rather than WAV channels. In Stereo + reference, the right channel carries a 3 kHz timing tone and the left channel carries the archive. For the same profile and copy count, its planned duration matches mono. With the reference switched off in stereo, TapeBytes can send different indexed blocks simultaneously on left and right.

Copies trade capacity for another chance to read a block. Stereo data with two copies places repeats on opposite channels and at different times. That can help when a dropout damages one attempt or when a channel has problems. The nominal bitrate describes how fast a data channel sends bits while active. It cannot tell you whether your deck records those bits reliably.

## C60 and C90 capacity in TapeBytes at 2,400 bit/s

Every row below uses 4-FSK at 2,400 bit/s per data channel, a nominal side length and no spoken introduction. The estimates include the encoder’s block overhead and fixed timing. The archive budget includes metadata as well as file bytes. The two-side figures assume separate FSK WAVs with the same settings on both sides.

Values are exact byte counts from the software model. A decimal MB is 1,000,000 bytes and a KiB is 1,024 bytes. Use bytes when comparing a file near the limit. The amounts do not guarantee that the chosen modulation will survive a playback on your deck.

For a capacity table, the practical upper bound is the largest archive size whose planned duration still fits the side. The estimate can jump at a block boundary when one more byte requires a new block or changes how the last stereo slots are filled. Avoid scaling a small test file’s measured duration as if every byte cost the same. In the source codec, capacity([], 1800, 0, {profile: '4fsk2400', stereoData: true, redundancy: 2}) returns the raw-file budget for an empty selection. Add its overhead field to obtain the 396,288-byte archive limit used in the table.

| Cassette | Data channels | Copies | Archive bytes per side | Archive bytes across both sides |
| --- | --- | --- | --- | --- |
| C60 | 1 | 1 | 397,079 | 794,158 |
| C60 | 1 | 2 | 198,539 | 397,078 |
| C60 | 2 | 1 | 793,367 | 1,586,734 |
| C60 | 2 | 2 | 396,288 | 792,576 |
| C90 | 1 | 1 | 595,881 | 1,191,762 |
| C90 | 1 | 2 | 297,940 | 595,880 |
| C90 | 2 | 1 | 1,190,825 | 2,381,650 |
| C90 | 2 | 2 | 594,944 | 1,189,888 |

![Horizontal bar chart of stereo 4-FSK archive budgets per side. The C60 fits about 0.793 MB with one copy and 0.396 MB with two. The C90 fits about 1.191 MB with one and 0.595 MB with two.](https://tapebytes.lucasciacca.com/guide-figures/capacity-en.webp)

Calculated with the TapeBytes planner for stereo data at 2,400 bit/s per channel and no introduction. The bars show the archive budget, including space for file metadata, before adding any audio introduction.

## Why the archive budget is below the raw bitrate ceiling

The FSK encoder packages the files into an archive and divides it into blocks of up to 1,024 bytes. Each block needs an initial gap, a preamble and a header. TapeBytes sends the preamble and 40-byte block header at 300 symbols per second using binary FSK. Together with the 50 ms gap, that is about 1.223 seconds before the data in each block. A full block of 1,024 data bytes takes about 3.413 seconds at 2,400 bit/s.

Long labels and more files increase the metadata. The archive records items such as file names, lengths and SHA-256 values. A spoken introduction, if selected, consumes tape time too. These costs explain why the same combined size may fit differently when it is spread across many files.

For a reproducible check, model one 100,000-byte file named demo.bin with MIME type application/octet-stream, no spoken introduction, 4-FSK 2,400, stereo data and two copies. The archive is 100,149 bytes across 98 logical blocks. TapeBytes plans about 456.14 seconds, or 7 minutes and 36 seconds. This is the generated signal duration, before allowance for the physical leader or any manually left gap.

The same distinction matters when comparing one big file with many smaller ones. For a test with no private data, keep the total file size constant, create a second selection with several named binary files and read both estimates in Encode. The profile and number of copies stay the same. The change in duration comes from how the manifest grows and where the resulting payload falls relative to the block boundaries.

## What changes at the end of a side and in DQPSK

A stereo data slot ends when the longer of its two blocks finishes. Each channel has its own block, so a short last block or an odd block count can leave some channel time unused. The TVBLK005 layout crosses the final copies when doing so saves time. A decoder that supports earlier layouts can still distinguish older recordings by the format identifier.

The experimental DQPSK planner uses a different transport. At 6,000 bit/s per data channel, its plan allows 2,140,160 packed bytes per nominal C60 side, or about 4.28 MB across both sides. This is planned packed data after the transport’s overhead and repair allocation. Compression and metadata affect the number of original file bytes that fit, and the number is not a measured physical tape capacity.

To decide whether a selection fits, use the actual files and settings in Encode. Compare its planned duration with the time you have left, then verify the recovered files after a real record-and-playback test. A smaller file at a setting your deck can reproduce is a more useful result than an archive that fits the theoretical budget but fails on playback.

## Sources

- [TapeBytes FSK codec and duration calculation](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes DQPSK volume and capacity planning](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [TapeBytes audio modes and capacity reference](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Related guides

- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
