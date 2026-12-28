<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/

FSK and 4-FSK modulation for cassette audio — TapeBytes

Follow a sequence of bits as it becomes tones and see how FSK and 4-FSK change the data rate on cassette.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# FSK and 4-FSK modulation for cassette audio

TapeBytes can store a file on tape by using a low tone for 0 and a high tone for 1. See how that rule works and why four tones can carry more data than two.

## On this page

- [How can a tone represent data?](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-1)
- [What can two tones carry?](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-2)
- [How do four tones carry twice as much?](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-3)
- [What is the difference between frequency and data rate?](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-4)
- [Which profile should I try on my deck?](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-5)

## How can a tone represent data?

Imagine you want to send 0, 1, 0. If the receiver knows the rule, you can send a low tone, a high tone and a low tone. Each choice takes up a short interval, so the receiver knows when to move on to the next one.

Changing the frequency of a tone to convey data is called frequency-shift keying (FSK). Frequency, measured in hertz (Hz), tells you how many cycles the tone completes in a second.

## What can two tones carry?

In binary FSK, TapeBytes uses 1,200 Hz for 0 and 2,400 Hz for 1. Each choice is a symbol, the value sent in one interval. With two tones a symbol carries one bit. A byte consists of eight bits and needs eight intervals.

At 1,200 bit/s, TapeBytes sends 1,200 of these intervals each second. Each lasts about 0.83 milliseconds, so the tones can change very quickly.

![Three equal intervals for bits 0, 1, 0. Each outer interval contains one cycle and the middle interval contains two.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-en.webp)

Read from left to right. The middle tone completes two cycles in the same time that the lower tone completes one.

## How do four tones carry twice as much?

With four frequencies, each tone can represent a pair of bits. TapeBytes uses 1,200 Hz for 00, 2,400 Hz for 01, 3,600 Hz for 10 and 4,800 Hz for 11. Sending 00011011 now takes four intervals, one for each pair.

The chart uses that same sequence. The label 0x1B is another way to write the same byte. Look for the four equal intervals and see how many more cycles fit into an interval as the pitch rises.

| Bits in the symbol | 4-FSK 2,400 tone |
| --- | --- |
| 00 | 1,200 Hz |
| 01 | 2,400 Hz |
| 10 | 3,600 Hz |
| 11 | 4,800 Hz |

![Waveform for byte 0x1B. Four equal symbol intervals show 00 at 1,200 Hz, 01 at 2,400 Hz, 10 at 3,600 Hz and 11 at 4,800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-en.webp)

The four bands have equal durations. In each band the tone represents the pair shown above it, so the byte 00011011 takes four intervals.

## What is the difference between frequency and data rate?

Hertz measures the cycles of the tone. The number of intervals per second measures how often TapeBytes can choose a new tone. That second rate is called baud. Bits per second measures how much information those choices carry.

Both 1,200 bit/s FSK and 2,400 bit/s 4-FSK make 1,200 choices a second. 4-FSK carries twice as much because each choice represents two bits.

## Which profile should I try on my deck?

Start with a small file and a two-tone profile. Verify the generated WAV first and then test a tape recording. If you recover the file, try 4-FSK with the same setup and compare recording time and recovery.

4-FSK uses higher pitches as well. If a tape or deck weakens those tones, TapeBytes may confuse two values. The usable rate is the one at which you can recover the whole file on your equipment.

In the table, a sample is one number that records the sound level at an instant. The WAV stores 48,000 samples a second on each channel.

| Profile | Payload per data channel | Symbol rate | Samples per interval at 48 kHz | Tones in Hz |
| --- | --- | --- | --- | --- |
| FSK 300 | 300 bit/s | 300 baud | 160 | 1,200 / 2,400 |
| FSK 600 | 600 bit/s | 600 baud | 80 | 1,200 / 2,400 |
| FSK 1,200 | 1,200 bit/s | 1,200 baud | 40 | 1,200 / 2,400 |
| 4-FSK 1,200 | 1,200 bit/s | 600 baud | 80 | 1,200 / 1,800 / 2,400 / 3,000 |
| 4-FSK 2,400 | 2,400 bit/s | 1,200 baud | 40 | 1,200 / 2,400 / 3,600 / 4,800 |

## Sources

- [TapeBytes profile definitions and FSK encoder](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Microchip TB3350, binary FSK modulation and demodulation](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)
- [GNU Radio Symbol Sync reference](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Related guides

- [How TapeBytes turns a file into audio for cassette](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/)
- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [How tape speed affects data recovery](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
