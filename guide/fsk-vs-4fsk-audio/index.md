<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/

FSK and 4-FSK modulation for cassette audio — TapeBytes

Learn how two FSK tones carry one bit and four tones carry two. Compare TapeBytes frequencies, symbol rates and PCM samples with a worked byte example.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# FSK and 4-FSK modulation for cassette audio

Frequency-shift keying, or FSK, represents digital symbols with tones at different frequencies. Binary FSK uses two tones and carries one bit per symbol. 4-FSK uses four tones and carries two bits per symbol. In TapeBytes, 4-FSK at 2,400 bit/s uses the same symbol rate as binary FSK at 1,200 bit/s but asks the receiver to distinguish between twice as many frequencies.

## On this page

- [What is frequency-shift keying?](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-1)
- [Binary FSK carries one bit per symbol](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-2)
- [4-FSK carries two bits per symbol](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-3)
- [Baud, bit/s, frequencies and samples measure different things](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-4)
- [TapeBytes profiles and how to choose one](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/#section-5)

## What is frequency-shift keying?

In an audio modem, the encoder divides binary data into symbols and sends the matching tone during each symbol’s time window. A symbol is one choice from a fixed set. The choices have to be distinguishable after the signal travels through the recorder, tape and playback path. The decoder estimates which tone was present in the time window and reverses the mapping.

A run of equal symbols can sound like one long, steady tone. Each symbol still occupies its own window, even if the frequency stays the same. This is why the receiver has to recover the time boundaries as well as recognize the frequency. An incorrectly placed window can contain part of the previous or next tone.

The WAV stores the sampled waveform. The relationship between tone and symbol lives in the TapeBytes protocol. A player can reproduce the signal using the WAV header alone, while a decoder also needs to recognize the framing, timing and symbol mapping.

## Binary FSK carries one bit per symbol

TapeBytes assigns 1,200 Hz to binary 0 and 2,400 Hz to binary 1 in its three FSK profiles. The profiles send the same pair of tones but use different symbol durations. At FSK 300, each bit takes 1/300 of a second, about 3.333 ms. At FSK 1,200, each bit takes about 0.833 ms. The high tone remains at 2,400 Hz in both profiles.

For example, the bit sequence 0 1 1 0 becomes four successive windows at 1,200 Hz, 2,400 Hz, 2,400 Hz and 1,200 Hz. At FSK 300, the four windows occupy about 13.333 ms. At FSK 1,200, they occupy about 3.333 ms. You can measure the difference without changing the tone labels or the WAV’s sample rate.

Longer windows give the receiver more samples to compare when the waveform is noisy, attenuated or mildly distorted. They also take more time to record. That is one reason to start with a slow profile on an unfamiliar tape path, test a small archive, then try a faster setting.

## 4-FSK carries two bits per symbol

Four distinct states can describe the bit pairs 00, 01, 10 and 11. In the 4-FSK 2,400 profile, TapeBytes maps those pairs in order to 1,200 Hz, 2,400 Hz, 3,600 Hz and 4,800 Hz. During a symbol window it sends one of those four tones.

Consider a byte with hexadecimal value 1B. Its binary form is 00011011. The encoder reads the pair at the most significant end first, producing 00, 01, 10 and 11. The resulting four windows contain the four frequencies in ascending order. Binary FSK needs eight windows for the same byte. At 1,200 baud, those two representations take approximately 3.333 ms and 6.667 ms respectively.

The tradeoff is the extra decision the receiver must make. A deck can attenuate higher frequencies, smooth a transition or shift apparent frequency and duration as the tape speed changes. Comparing four candidates accurately depends on a clean capture and correct timing. A profile that works well with a generated WAV can still need a recording test on your own deck.

| Bits in the symbol | 4-FSK 2,400 tone |
| --- | --- |
| 00 | 1,200 Hz |
| 01 | 2,400 Hz |
| 10 | 3,600 Hz |
| 11 | 4,800 Hz |

![Waveform for byte 0x1B. Four equal symbol intervals show 00 at 1,200 Hz, 01 at 2,400 Hz, 10 at 3,600 Hz and 11 at 4,800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-en.webp)

Signal produced by the 4-FSK 2,400 bit/s encoder. Each of the four symbols occupies 40 samples at 48 kHz, about 0.833 ms, and represents two bits.

## Baud, bit/s, frequencies and samples measure different things

Baud counts symbols per second. The data rate is the symbol rate times the number of bits in each symbol. That gives 1,200 baud × 2 bits per symbol = 2,400 bit/s for the 4-FSK 2,400 setting. The highest tone in that setting is 4,800 Hz, which describes waveform cycles per second. Neither of those rates is the PCM sample rate.

TapeBytes writes PCM at 48,000 samples per second per channel. Divide 48,000 by the symbol rate to find the samples in a nominal symbol. At 1,200 baud, that is 40 samples in about 0.833 ms. The four tones complete one, two, three or four cycles respectively over those 40 samples. To inspect the example byte, look at successive 40-sample windows inside its payload. The preamble and header appear earlier and use the fixed slower binary FSK profile.

For an isolated software check, pass Uint8Array.of(0x1B) to the codec’s encode function with profile 4fsk2400. Find the start of its data using blockLocations(1, 0, {profile: '4fsk2400'})[0].data. Split the next 160 samples into four groups of 40. Compare their strongest frequencies against the table above. This checks modulation on the generated waveform before the cassette adds any speed or level changes.

Check the position of a probe before interpreting its frequency. A window that starts on the 1,200 Hz opening tone says nothing about the payload, and a window over the block header measures binary FSK even when the data profile is 4-FSK. On a capture, slight speed changes can move those boundaries. A practical decoder therefore starts with the framing, evaluates the candidate tones in a symbol window and can retry the alignment. A recovered block also has to pass its CRC, so a clear-looking tone trace is only a signal-quality clue.

## TapeBytes profiles and how to choose one

The table gives the payload quantities for a single data channel. It also shows why FSK 1,200 and 4-FSK 1,200 have the same planned payload duration: the binary profile uses more symbols, and the four-tone profile uses longer symbols. The two can still behave differently on a physical deck. At a fixed bitrate, compare both when you want to understand the receiver’s margin.

The profile rate excludes preamble, header, gaps and copies. Stereo data can carry different blocks on two channels. Stereo + reference uses the second channel for the timing tone. For a fair test of two profiles, keep channel mode, copy count, playback chain and source file constant, measure both final WAV durations and verify the recovered file from each recording. The combination that reduces time and still produces verified files is useful for your particular deck.

When you compare captures, use the same section of the WAV or tape and look at the tones expected for that profile. A weak 4,800 Hz component is easier to diagnose in a known sequence that contains 11 than in an arbitrary file window whose symbol is unknown. A small defined sequence makes the comparison repeatable without sending real documents through the tape.

| Profile | Payload per data channel | Symbol rate | Samples per symbol | Tones in Hz |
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

- [How to encode digital files as cassette audio](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/)
- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [Cassette wow and flutter: recovering the data clock](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
