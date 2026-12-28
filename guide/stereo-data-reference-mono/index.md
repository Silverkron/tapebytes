<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/

Stereo data, a 3 kHz reference or mono: cassette channel modes — TapeBytes

Compare TapeBytes cassette channel modes, see what is recorded on left and right, and choose a setup for more capacity or reliable timing.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# Stereo data, a 3 kHz reference or mono: cassette channel modes

TapeBytes can record data on the left with a 3 kHz timing reference on the right, place data blocks on both stereo channels, or use one isolated channel in mono. The best setting depends on your recording path and whether you want a separate reference, more room for data, or support for a mono device.

## On this page

- [What TapeBytes puts on the left and right channels](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-1)
- [Keep the recording path in stereo](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-2)
- [How one, two or more copies use the two channels](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-3)
- [Why the right channel sometimes goes quiet in stereo data mode](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-4)
- [Which channel mode to try first](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/#section-5)

## What TapeBytes puts on the left and right channels

Stereo with the reference enabled is the default choice for a new recording. It gives the decoder a continuous pilot alongside the data. Stereo with the reference disabled allocates both channels to blocks of the same archive. Mono carries the archive as a single data stream, which suits a mono deck or an interface that reports only one usable input.

Channel layout, modulation and copy count are separate choices. The channel layout decides where the signals go. The FSK or 4-FSK profile determines which tones represent symbols and how quickly they are sent. Copy count determines how often the archive’s blocks are written. A stereo WAV says that the file contains two channels, while the options used for recording determine what each channel actually contains.

Use the same mode for the first decode attempt. A file captured in stereo might contain a pilot, two streams of data blocks or a useful signal on only one side. Automatic input detection follows the number of channels the device reports. You still choose how to interpret the recording.

| Mode | Left channel | Right channel | Typical reason to choose it |
| --- | --- | --- | --- |
| Stereo with reference | Data | Continuous 3 kHz pilot | Preserve a separate timing reference |
| Stereo data | Data blocks | Other blocks from the same archive | Use both tracks for payload |
| Mono | One data stream | No second recorded stream | Use one isolated audio channel |

## Keep the recording path in stereo

For a recording, connect the computer or interface line output to the deck’s line input. For recovery, connect the deck’s line output to a stereo input or to two separately mapped inputs on an interface. Check that the input device reports two channels and that left and right remain distinguishable in the captured WAV. A stereo plug by itself does not establish that the operating system, interface or adapter actually delivers two separate tracks.

Disable mono summing in the hardware and operating system. Adding two data channels together overlaps symbols that may carry different tones at the same time. Adding the pilot to the data can also interfere with tone detection. A valid mono recovery attempt starts from a genuine single-channel recording or an isolated track exported from an existing stereo capture.

TapeBytes preserves both channels when capturing a stereo input. The playback monitor listens to the left channel, so hearing only the data side during monitoring is consistent with a stereo capture. Inspect the two meters or the recorded stereo waveform when you need to diagnose the routing. In Mono, Decode reads the left channel of a stereo file. If you mean to test the right track in isolation, extract it as a mono WAV first.

## How one, two or more copies use the two channels

With one copy in stereo data mode, the codec places successive blocks on alternating channels and writes pairs in parallel when possible. For an archive containing multiple blocks, each intact channel may supply only part of the archive. Keep both channels for the complete read. A single-block archive uses one data slot, so a quiet second track can be expected.

With two copies, corresponding blocks are placed on opposite channels and at different times. That arrangement lets the decoder combine validated blocks from either track and from either recording of a block. It can also let a complete isolated channel supply the whole archive. The channel still has to contain a readable copy of every block and the associated headers.

Three and five copies use pairs of rounds plus one extra round. Extra copies occupy tape time. They help when an earlier copy of a block was lost but another copy survives. In reference mode, all data copies remain on the left. The right signal provides timing assistance and contains no second recording of those blocks. For capacity estimates, select both the channel mode and copy count in Encode before comparing durations.

## Why the right channel sometimes goes quiet in stereo data mode

When three blocks A, B and C remain, the original stereo layout can write A and B together, then use a slot for C alone on one channel. With two copies, C can appear alone first on one track and later on the other. The unused track in those intervals is a consequence of the layout. Header gaps and the start or end of the signal can also account for short quiet periods.

TapeBytes uses the newer crossed layout, TVBLK005, when placing the final three blocks across three paired slots shortens the recording. The superscripts in the table identify the first and second copies. The first and second copies of a block still use different channels and time slots. One channel may stop earlier within a pair if it carries the shorter final block.

You can reproduce the layout comparison with a packed archive of 2,828 bytes, FSK 1,200 bit/s, two copies and no voice introduction. The planner yields approximately 30.70 seconds for TVBLK004 and 25.90 seconds for TVBLK005. At 2,200 packed bytes with the same settings, the last block is short enough that the original paired layout is selected, yielding approximately 22.32 seconds. These are durations of generated signals. Actual recovery also depends on the tape, deck and capture path.

| Slot | Left | Right |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Two stereo schedules for the same three blocks. TVBLK004 leaves one channel idle in each final slot and takes 30.70 seconds overall. TVBLK005 crosses the copies in three paired slots and takes 25.90 seconds.](https://tapebytes.lucasciacca.com/guide-figures/stereo-en.webp)

Both schedules come from the codec for a 2,828-byte archive with two copies at 1,200 bit/s per channel. Blocks A, B and C retain both copies. Only this specific example saves 4.80 seconds.

## Which channel mode to try first

For a first hardware check, use a small file and the default stereo reference setting. Generate the signal, verify the generated WAV, then record and capture it. This separates a software or configuration issue from an interruption introduced by the recording path. Switch to stereo data if both channels are clean and you want to measure how much more payload fits. Use Mono when you can intentionally record and retrieve only one data channel.

During recovery, verify what was actually recorded before changing modes. If the selected 3 kHz pilot is missing or invalid, TapeBytes can fall back to reading the available data channels. Returning a verified archive still depends on the recorded blocks. A mono downmix, a disconnected right input or a tape side that was recorded without a requested reference can all present missing reference symptoms.

Before committing a long cassette side, run a short trial using the chosen mode and copy count. Measure the encoded duration, inspect the captured channels and wait for the full file verification. If a quiet interval appears in the original WAV as well as the capture, the layout may explain it. If it appears only in the capture, check the selected input, cabling, deck and recording level.

- Choose stereo with reference to preserve a dedicated timing track.
- Choose stereo data when both tracks are available for blocks and the estimated duration matters.
- Choose mono for a single isolated track. Preserve a stereo original when experimenting with recovery.

## Sources

- [Audacity Manual, recording with USB cassette decks](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [TapeBytes, archive layout and block placement source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, stereo data and reference modes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Related guides

- [Cassette wow and flutter: recovering the data clock](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
