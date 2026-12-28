<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/

Stereo data, a 3 kHz reference or mono: cassette channel modes — TapeBytes

See what travels on the left and right in mono, stereo with reference and stereo data, and why one channel can go quiet.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# Stereo data, a 3 kHz reference or mono: cassette channel modes

A quiet channel can be part of the WAV or a symptom of a connection problem. See what TapeBytes sends on the left and right and how to tell those cases apart.

## On this page

- [What travels on the left and right?](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-1)
- [How can I check that both channels reach the deck?](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-2)
- [Where do the two copies go?](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-3)
- [When can TapeBytes keep both channels busier?](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-4)
- [How do I tell if a quiet channel is a fault?](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-5)

## What travels on the left and right?

In Mono, TapeBytes uses one audio channel for data. In Stereo with Reference tone, the files travel on the left and the right plays a steady 3,000 Hz tone that helps track tape speed.

In Stereo data, both channels carry file contents. TapeBytes splits the data into numbered pieces called blocks and can send two different blocks at the same time.

| Mode | Left channel | Right channel | Typical reason to choose it |
| --- | --- | --- | --- |
| Stereo with reference | Data | Steady tone at 3,000 Hz | Follow changes in tape speed |
| Stereo data | Data blocks | Other blocks from the same archive | Use both tracks for payload |
| Mono | One data stream | No second recorded stream | Use one isolated audio channel |

## How can I check that both channels reach the deck?

Use the deck’s line input and output. For capture, use a stereo input or two interface inputs mapped separately to left and right. A single stereo-looking connector can still feed a mono mix.

Use the two meters or open the captured WAV and compare the tracks. Playback in Decode listens to the left. To test just the right, first save that track as a mono WAV. In Mono mode, TapeBytes reads the left channel of a stereo WAV.

![For recording, computer LINE OUT connects to deck LINE IN. For capture, deck LINE OUT connects to computer LINE IN. Left and right stay separate.](https://tapebytes.lucasciacca.com/guide-figures/stereo-connections-en.webp)

Follow the arrows for the operation you need. The signal travels in opposite directions during recording and capture. Left stays left and right stays right.

## Where do the two copies go?

With one copy, imagine three blocks A, B and C. TapeBytes can write A and B together, one on the left and one on the right. C still has to go on by itself, so one track can be quiet for that stretch.

With two copies in Stereo data, each block returns on the opposite channel at a different time. TapeBytes can collect usable blocks from both tracks. When the right is reserved for a reference tone, all data copies stay on the left.

## When can TapeBytes keep both channels busier?

With three blocks of similar length left to record and two copies of each, TapeBytes can pair them in three time intervals. The chart labels name the layouts. TVBLK004 is the earlier layout and TVBLK005 is the crossed layout. A₁ and A₂ are the two copies of the same block.

In the chart example the crossed layout takes 25.90 seconds instead of 30.70. When one block in a pair ends sooner, its channel can still be quiet until the next pair.

| Interval | Left | Right |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Two stereo schedules for the same three blocks. TVBLK004 leaves one channel idle in each final slot and takes 30.70 seconds overall. TVBLK005 crosses the copies in three paired slots and takes 25.90 seconds.](https://tapebytes.lucasciacca.com/guide-figures/stereo-en.webp)

Follow each color across the two tracks to find both copies of a block. Compare the durations at the top right of the two layouts.

## How do I tell if a quiet channel is a fault?

Compare the original WAV with the capture. A pause in the original can come from the way blocks are arranged. If a channel drops out only in the capture, check the connections and verify that the interface gives you two separate inputs.

Before recording a whole side, use a small file and test recovery on your deck in the mode you plan to use.

## Sources

- [Audacity Manual, recording with USB cassette decks](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [TapeBytes, archive layout and block placement source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, stereo data and reference modes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Related guides

- [How tape speed affects data recovery](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [How TapeBytes recovers and verifies cassette data](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
