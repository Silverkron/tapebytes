<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/

How much data can a C60 or C90 cassette hold? — TapeBytes

Estimate how much data fits on one or both sides of a C60 or C90, and see how stereo and extra copies change the result.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How much data can a C60 or C90 cassette hold?

A C90 can carry about 1.19 MB of archive data per side with the 2,400 bit/s profile, two data channels and one copy. See where the estimate comes from and how it changes with your settings.

## On this page

- [How much time can I use on one side?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-1)
- [How do rate, channels and copies affect the result?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-2)
- [What does TapeBytes estimate for C60 and C90 tapes?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-3)
- [Why does less fit than the first calculation suggests?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-4)
- [How do I choose settings for my own cassette?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/#section-5)

## How much time can I use on one side?

C60 and C90 refer to the nominal duration of the entire cassette. A C60 offers 30 minutes per side and a C90 offers 45. In Encode, choose the time for the side you are recording. If it already contains a recording, use the remaining time and leave a margin at both ends.

For the standard profiles, prepare a WAV for each side. The tape capacity figures describe the size of the archive, or package carried by the signal. WAV files take up disk space to describe the sound for the whole recording.

## How do rate, channels and copies affect the result?

A C60 gives you 1,800 seconds per side. At 2,400 bit/s, one channel carries at most 1,800 × 2,400 ÷ 8 = 540,000 bytes before gaps and checks. Divide by eight because a byte contains eight bits.

With data on left and right, both channels can work at the same time. With a reference tone on the right, only the left carries the files. A second copy uses some of the time to record the same data again.

## What does TapeBytes estimate for C60 and C90 tapes?

The table uses 4-FSK at 2,400 bit/s per channel. This profile uses four tones to represent data. Its stated rate applies while the data tones are playing. The figures use the nominal duration of a side without a spoken introduction.

The byte amounts include room for the package holding the files, including names and other details. The total column adds two sides with the same settings. In the chart, one MB equals one million bytes.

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

Compare the bars for the same cassette to see how much room a second copy uses. These are estimates for the entire archive, including the details used to describe each file.

## Why does less fit than the first calculation suggests?

TapeBytes divides the package into numbered pieces of up to 1,024 bytes. Before each piece it sends a short gap, a recognizable pattern and the instructions for reading it. Together those take about 1.22 seconds before the data, even when the last piece is small.

File names, sizes and check values require room as well. A spoken introduction, if enabled, takes time. Two selections with the same total file size can therefore produce WAVs of different lengths.

![Scaled bar for a full block. The opening takes 1.223 seconds and the 1,024 data bytes take 3.413 seconds.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-en.webp)

The purple segment comes before the data. A shorter block still needs it. Here the blue segment shows a full block at 2,400 bit/s.

## How do I choose settings for my own cassette?

Add your actual files in Encode and compare the estimated duration with the time remaining. First make a small test recording with those settings, then check whether your deck lets you recover the complete files.

The C60 prototype uses a separate format with its own calculation. At 6,000 bit/s per channel, it estimates about 4.28 MB of packed data across both sides of a C60. The experimental mode guide explains how to compare that estimate with a tape test.

## Sources

- [TapeBytes FSK codec and duration calculation](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes DQPSK volume and capacity planning](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [TapeBytes audio modes and capacity reference](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Related guides

- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
