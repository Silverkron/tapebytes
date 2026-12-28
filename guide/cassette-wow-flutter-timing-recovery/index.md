<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/

Cassette wow and flutter: recovering the data clock — TapeBytes

See how tape speed changes shift FSK symbols and how TapeBytes uses a 3 kHz pilot, adaptive timing and CRC checks to recover blocks.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# Cassette wow and flutter: recovering the data clock

A cassette deck can play a data signal slightly faster or slower than it was recorded. Even a small time error can shift the decoder’s reading window into the next symbol. TapeBytes can correct timing from a continuous reference in stereo or estimate it from the recorded data when that reference is unavailable.

## On this page

- [Constant speed error, wow and flutter](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-1)
- [Why a tiny speed difference matters to FSK](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-2)
- [What the opening tone and the 3 kHz reference do](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-3)
- [How TapeBytes retries a block using the data tones](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-4)
- [What a recovery result actually tells you](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-5)
- [How to distinguish drift, clipping and dropouts](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-6)

## Constant speed error, wow and flutter

A constant speed error stretches or compresses the whole signal. A deck running fast produces higher frequencies and shorter symbol intervals. The symbol rate and tones shift together. Wow and flutter are variations in speed over time. Wow describes slower fluctuations, while flutter describes faster ones. A single playback can have both kinds of fluctuation and a constant offset.

A steady reference tone makes the distinction easier to observe. If a nominal 3,000 Hz tone measures 3,001.8 Hz, the indicated instantaneous speed is about 0.06% high, assuming the capture clock and the original tone are accurate. If the measured frequency moves above and below that value during playback, its average gives only part of the picture. The local timing changes matter while the decoder is reading the symbols.

Laboratory wow and flutter figures depend on measurement conventions such as weighting and the way peaks are reported. The frequency readout in TapeBytes is a diagnostic for its own reference track. Report it as an approximate observation of the capture, with the nominal frequency and conditions noted. A measurement tape or calibrated source serves a different purpose when you want to characterize the deck independently.

## Why a tiny speed difference matters to FSK

Binary FSK sends one bit per symbol. At 1,200 bit/s, each bit takes about 0.833 ms. A 1 KiB data block contains 8,192 bits, so transmitting its payload alone takes about 6.83 seconds. If the decoder that reads it assumes the nominal rate and playback runs 0.06% fast the whole time, the last bit arrives about 4.1 ms earlier than expected. That is nearly five nominal symbol intervals.

This calculation describes a reader using a fixed clock for the entire payload. A decoder that reacquires timing or follows the incoming signal can limit the accumulated error. To reproduce the arithmetic, divide 8,192 by 1,200, then multiply the duration by 0.0006. To express the result as symbol intervals, multiply the time difference by 1,200. The calculation excludes the preamble and header and gives no measured failure threshold.

The reading window matters because it can contain pieces of two adjacent tones when a boundary slips. If their energies are close, the strongest candidate can change as the window moves a few samples. The problem can look intermittent even when the average playback speed barely changes. The example uses binary FSK. At the same number of bits per second, 4-FSK carries two bits per symbol and uses fewer, longer symbol intervals.

![Line chart where a constant 0.06% speed offset grows from zero to 4.10 ms over a 6.83-second FSK block, equivalent to about five symbols.](https://tapebytes.lucasciacca.com/guide-figures/timing-en.webp)

Calculated example for a 1 KiB payload at binary FSK 1,200 bit/s. The dashed line marks one symbol. The graph isolates a constant offset from the faster variations called wow and flutter.

## What the opening tone and the 3 kHz reference do

The opening tone provides one estimate of the overall speed difference. TapeBytes can rescale the captured signal using that estimate and then try the fixed timing path. A single ratio is useful when the whole recording is stretched by roughly the same amount. It cannot describe every local fluctuation on a tape.

When the Stereo and Reference tone options are enabled on encode, TapeBytes writes data on the left and a continuous 3 kHz pilot on the right. During decode the pilot’s upward zero crossings mark cycles. Their spacing varies with the recording and playback path. After validating the pilot, TapeBytes uses the spacing between crossings to map samples from the data channel onto a corrected clock. Both channels must preserve the timing they shared on the tape.

A pilot that is too weak, heavily distorted, interrupted, or mixed with the data can fail validation. Set the decoder to match the recording. Keep the two channels separate for a tape recorded with a pilot. For stereo data recorded with the reference switched off, select Stereo and leave the reference off during recovery. The data-derived timing path is available in that mode.

## How TapeBytes retries a block using the data tones

If the fixed timing pass leaves gaps in the archive, the decoder can use the validated block header to refine the position of the first data symbol. It examines candidate positions by comparing the energies of the expected tones. The margin between the strongest tone and the runner-up provides a confidence score for each candidate window. A noise floor reduces the influence of near silence.

The tracking pass updates the read position over groups of 24 data symbols. It searches near the predicted position and penalizes sudden jumps. The resulting position can move gradually as the tape speeds up or slows down. If the block checksum fails, the decoder tries nearby starting phases, such as a shift of half a symbol, so an uncertain transition from the slow header to faster data does not rule out the whole block.

TapeBytes can also reread a damaged header using its alternating preamble and known format marker. After it has identified the archive layout, it can look near the expected positions of missing blocks. Every candidate data block still has to pass its CRC, and recovery finishes with the archive and per-file verification checks.

## What a recovery result actually tells you

In one TapeBytes development case, the first usable read found 115 of 116 unique blocks. There were two recorded copies, but the count referred to 116 distinct block positions in a single archive. Rereading the remaining block at nearby symbol phases made a CRC-valid read possible. The final archive contained all 116 blocks and passed file verification.

The case illustrates a timing error that a second pass could address. It gives no general recovery percentage. The other copy of a block can help when part of one copy is damaged, but both copies can be affected by the same recording fault. A tone that survives with correctable timing and a piece of tape whose signal is gone call for different remedies.

Record the modulation, copy count, channel mode and number of unique blocks for a repeatable comparison. Keep the generated WAV as a known baseline and keep the untouched capture so the same input can be retried. Compare verified output files with the originals. A similar-looking waveform or audible sequence of tones gives only a rough indication that the data survived.

## How to distinguish drift, clipping and dropouts

Check the generated WAV in Decode first. If it passes, compare it with a fresh capture taken from the deck. A steadily shifted pilot points toward a speed difference. A smoothly varying pilot points toward changing speed. Flat-topped waveforms suggest clipping. A sudden level collapse, broken pilot or long interruption suggests signal loss. These are diagnostic clues. More than one fault can be present at the same time.

Try a new capture with the levels set below clipping and both channels routed separately. If the signal still falls apart during playback, make a short test at a lower data rate and compare verified recoveries. More copies can give the decoder another instance of a damaged block. In a separate stereo pass, the right-channel pilot can help isolate timing from level or routing problems. Save both captures without applying normalization, noise reduction or a mono mix.

- Start by checking whether the original generated WAV verifies before recording it.
- Check the live monitor and the recorded left and right waveforms separately.
- Judge a change in settings by verified files and unique blocks, not by whether the audio sounds steady.

## Sources

- [Audio Precision ATS-1 Access User’s Manual, wow and flutter measurement](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, Symbol Sync](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, AFSK demodulator source](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [TapeBytes, timing recovery source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Related guides

- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)

[Open the cassette audio decoder](https://tapebytes.lucasciacca.com/decode/)
