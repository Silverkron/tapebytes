<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/wav-pcm-format/

WAV and PCM explained: from digital samples to a cassette signal — TapeBytes

Understand how TapeBytes stores a cassette signal in RIFF WAV, what 48 kHz and 16-bit PCM mean, and how to inspect a real example.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# WAV and PCM explained: from digital samples to a cassette signal

WAV describes how audio data is organized in a file. PCM represents the audio as a series of amplitude measurements. TapeBytes generates tones from the input data and writes their sample values as 48 kHz, 16-bit PCM in a WAV container.

## On this page

- [A WAV file describes an audio stream](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/#section-1)
- [What 48 kHz and 16 bits tell you](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/#section-2)
- [How to read the RIFF chunks](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/#section-3)
- [How PCM size relates to the data rate](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/#section-4)
- [Which WAV settings help the decoder](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/#section-5)

## Check the example

[Download the original text](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Download the sample WAV](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## A WAV file describes an audio stream

The same sequence of samples can be written with or without a file header. Raw PCM needs an external description of the sample rate, width, byte order and number of channels. A WAVE file can store that description together with the audio stream. Software uses those details to play samples at the correct interval and direct them to the intended channel.

WAVE can carry different sound encodings. TapeBytes generates linear PCM, which holds sample values directly. When a document or image is turned into cassette audio, its bytes first determine which tones to synthesize. The PCM values then describe those tones. A decoder needs the signal format and the modulation rules to turn the signal into document bytes again. A WAV parser alone can extract the audio samples.

## What 48 kHz and 16 bits tell you

Sample rate tells you how many amplitude values appear each second on each channel. TapeBytes generates 48,000 values per second per channel, an interval of roughly 20.83 microseconds between samples. A 1,200 Hz tone spans 40 samples per cycle at that rate. A 2,400 Hz tone spans 20 samples per cycle. The encoder can place several cycles in a symbol depending on the selected data rate.

Bit depth tells you how many bits store each amplitude measurement. With signed 16-bit PCM, the permitted integer values run from −32,768 to 32,767. The WAV writer scales its internal sample values, rounds to an integer and limits values at the boundaries. Bit depth affects how finely the waveform is represented. It does not determine the number of bits represented by one FSK tone.

A sample frame groups the measurements made at the same instant across all channels. In mono, one 16-bit frame occupies two bytes. In stereo, the left and right measurements form a four-byte frame. When audio is interleaved, the stereo sample sequence is left at time zero, right at time zero, left at the next instant, right at the next instant, and so on.

![Stem plot of the first 24 samples of the first data symbol in the downloadable WAV. The amplitude varies from zero to a positive peak and then goes negative.](https://tapebytes.lucasciacca.com/guide-figures/wav-pcm-en.webp)

Each dot is an actual PCM sample from the example. At 48 kHz, consecutive samples are about 20.83 µs apart. The connecting line helps trace the waveform between the stored samples.

## How to read the RIFF chunks

The first four bytes of the generated file say RIFF. The WAVE identifier follows the RIFF size field. The fmt chunk describes PCM, the channel count, sample rate, byte rate, frame size and bits per sample. Then the data chunk contains the PCM sample bytes, in little-endian order for each of the 16-bit numbers.

The simple WAVs that TapeBytes generates have a 44-byte header. That offset is a property of these files. Another valid WAV can place extra chunks before the audio, so an importer should walk the file’s chunks and use their declared sizes to find the start of data. Skipping 44 bytes works for the bundled example and can produce the wrong samples with other WAVs.

A 48 kHz stereo WAV still describes both audio channels in a single file. In data-plus-reference mode the second channel carries a 3 kHz timing tone, so the file uses the same PCM space as two-channel audio carrying data in both channels. The WAV layer describes how to play the channels. Their purpose comes from the chosen cassette transport mode.

The format fields also give you a basic consistency check. A 16-bit stereo file should report four-byte frames. At 48 kHz it should report 192,000 bytes per second. The data chunk must contain complete frames to preserve the alignment of left and right. In the example, the format fields and data size together give the same duration as the recording played at its declared rate.

## How PCM size relates to the data rate

For uncompressed 16-bit PCM at 48 kHz, multiply the frame rate by the bytes per frame. Mono uses 96,000 bytes for one second of audio. Stereo uses 192,000 bytes. Add the actual WAV header and any extra chunks to get the file size. The audio stream rates are 768,000 bit/s in mono and 1,536,000 bit/s in stereo.

Compare this with a mono FSK payload sent at 1,200 bit/s. In the portion containing payload tones, the theoretical rate is 150 file-data bytes per second before the time spent on the headers, reference signals and repeated blocks. That payload rate and the much larger PCM rate describe different layers. Adding a second PCM channel doubles the byte rate of the WAV, while its effect on file transfer depends on whether it carries a timing tone or usable data.

The bundled mono example holds 192,640 frames. At two bytes per frame, the data chunk is 385,280 bytes. Adding 44 bytes gives the observed file size of 385,324 bytes and dividing 192,640 by 48,000 gives about 4.013 seconds. The 15-byte text file is restored by decoding the tones, even though its WAV takes hundreds of thousands of bytes to describe that short waveform.

| PCM at 48 kHz and 16 bits | Bytes per frame | Audio bytes per second |
| --- | --- | --- |
| Mono | 2 | 96,000 |
| Stereo | 4 | 192,000 |

## Which WAV settings help the decoder

Use uncompressed PCM when exporting a tape capture and keep both channels if your recording has both. A downmix adds the two waveforms together and loses their separate channel assignments. Lossy audio compression, aggressive noise reduction and clipping can also change the tones or the timing marks that the decoder checks.

A capture device can have an input rate different from 48 kHz. TapeBytes resamples imported audio to the rate used by its decoder. When making a new export, keep the exact sample rate in the WAV header. Relabeling 44,100 samples per second as 48,000 without resampling would make the playback faster and shift the apparent tone frequencies. Correct resampling changes the sample count while preserving timing.

Keep the original capture if a file does not decode so you can retry it with different channel settings or compare it against the generated WAV. First check whether both channels are present, whether the waveform is clipped, and whether the recording spans the full transmission before changing the audio.

Choose the channel mode in Decode according to what was recorded. With a continuous reference on the right, retaining stereo makes that reference available for timing correction. With the stereo data mode, preserving both channels lets the decoder search for blocks and copies on each. A mono WAV should be read in Mono mode.

## Sources

- [Microsoft reference for RIFF, WAVE, fmt and data](https://learn.microsoft.com/en-us/windows/win32/xaudio2/resource-interchange-file-format--riff-)
- [Microsoft WAVEFORMATEX reference for sample and frame fields](https://learn.microsoft.com/en-us/windows/win32/wmdm/-waveformatex)
- [Library of Congress WAVE with linear PCM format description](https://www.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml)
- [TapeBytes stereo and mono WAV writing](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)

## Related guides

- [How to encode digital files as cassette audio](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
