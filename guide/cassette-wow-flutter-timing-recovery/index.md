<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/

How tape speed affects data recovery — TapeBytes

See how a small change in tape speed can disrupt data and how TapeBytes tries to recover it with or without a reference tone.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How tape speed affects data recovery

Your deck plays the tape slightly faster than expected. You might barely hear it, yet TapeBytes can end up listening to the next tone. See how the app finds the recording’s timing again.

## On this page

- [What changes when the tape runs faster?](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-1)
- [How can 0.06% shift the reading by nearly five tones?](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-2)
- [What does the reference tone measure?](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-3)
- [How does TapeBytes realign without a continuous tone?](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-4)
- [What does successful recovery look like?](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-5)
- [How can I tell timing, level and signal loss apart?](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/#section-6)

## What changes when the tape runs faster?

The tones rise in pitch and each interval ends a little sooner. For example, a 3,000 Hz tone can come back at 3,001.8 Hz if playback is 0.06% faster.

The offset can also vary as the tape plays. A slow speed variation is called wow and a faster one is called flutter. Both the average speed and these local changes matter during decoding.

## How can 0.06% shift the reading by nearly five tones?

In binary FSK, each brief tone interval carries one bit. That interval is called a symbol and lasts about 0.83 milliseconds at 1,200 bit/s. A 1 KiB block, or 1,024 bytes, takes about 6.83 seconds to send during its data portion.

At 0.06% faster playback, the last tones arrive about 4.1 milliseconds early. For a reader that uses a fixed pace, that is nearly five symbols. The chart shows the difference growing over a single data block. To repeat the calculation, multiply 6.83 seconds by 0.0006 and convert the result to milliseconds.

![Line chart where a constant 0.06% speed offset grows from zero to 4.10 ms over a 6.83-second FSK block, equivalent to about five symbols.](https://tapebytes.lucasciacca.com/guide-figures/timing-en.webp)

The line rises because the offset accumulates during reading. Use the dashed line, one symbol long, to compare it with the offset at the end of the block.

## What does the reference tone measure?

The opening tone helps TapeBytes estimate the average speed error and adjust the reading by one ratio. With Reference tone enabled in Stereo, TapeBytes also writes a continuous 3,000 Hz tone on the right, with data on the left.

By measuring the continuous tone repeatedly, TapeBytes can follow changes during playback. Both channels must arrive separately and the tone must be readable. A Stereo data recording uses both channels for data.

## How does TapeBytes realign without a continuous tone?

When a block is missing, TapeBytes returns to the data tones and tries shifting the intervals in which it reads them. It looks for places where a tone stands out clearly and can adjust its position as the pace changes.

A new reading must match the CRC, a check value recorded with the block. When the signal disappears from a stretch of tape, shifting the reading can still leave data missing.

![Across three tones for 0, 1, 0, a late reading crosses from the middle tone into the next. The adjusted window stays within the middle tone.](https://tapebytes.lucasciacca.com/guide-figures/timing-windows-en.webp)

The tape still carries all three tones. Moving the reading window back can let TapeBytes read the middle tone on its own.

## What does successful recovery look like?

In one development test, an initial reading found 115 of 116 distinct pieces. The recording held two copies of each. TapeBytes searched just before and after the expected position of the missing piece and obtained a valid reading.

The complete archive passed the final checks in that capture. Use the block count to follow the recovery attempts and verify the recovered file to establish whether the test succeeded.

## How can I tell timing, level and signal loss apart?

Compare the original WAV with the capture. A shifted reference tone suggests a change in speed. Flattened peaks suggest clipping, where the input level exceeds what the system can represent. A sudden level drop can indicate that part of the signal is missing.

If the original WAV decodes, try another capture with separate channels and a level that leaves the peaks intact. Keep the original capture so you can compare results.

![The same tone appears intact, with its peaks and troughs flattened by clipping, and with one flat stretch where the signal disappears.](https://tapebytes.lucasciacca.com/guide-figures/signal-damage-en.webp)

Compare the original with both faults. Clipping flattens the peaks. A dropout removes a whole stretch of the wave.

## Sources

- [Audio Precision ATS-1 Access User’s Manual, wow and flutter measurement](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, Symbol Sync](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, AFSK demodulator source](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [TapeBytes, timing recovery source](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Related guides

- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [How TapeBytes recovers and verifies cassette data](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)

[Open the cassette audio decoder](https://tapebytes.lucasciacca.com/decode/)
