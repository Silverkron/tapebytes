<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/

How TapeBytes turns a file into audio for cassette — TapeBytes

Follow a small text file as TapeBytes turns it into a WAV for cassette. Learn what the tones carry and try recovering the original file.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How TapeBytes turns a file into audio for cassette

You start with a text file and get a WAV that sounds like a series of beeps. Play that audio into a cassette deck and the tape can carry the information needed to recover the file. This guide follows the same small example all the way through, so you can also try it without a cassette deck.

## On this page

- [What happens to the original file?](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-1)
- [Why split the archive into numbered blocks?](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-2)
- [How does a 0 or a 1 become a sound?](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-3)
- [What changes with more than one copy?](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-4)
- [Why does a 15-byte file produce four seconds of WAV?](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-5)
- [How can I check that the file comes back?](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-6)

## Check the example

[Download the original text](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Download the sample WAV](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## What happens to the original file?

The example starts with tapebytes-demo.txt. It contains the words “TapeBytes demo” followed by a line break. The file is 15 bytes long. A byte is a unit of digital data made up of eight bits, and each bit is either a 0 or a 1. In this example, each character, including the space and the line break, takes one byte.

TapeBytes needs to carry both the contents and the name so it can give you back the same file. It puts the original bytes and details such as the file name and length into one package called an archive. The example archive takes 156 bytes, of which 15 are the original text.

## Why split the archive into numbered blocks?

If a worn spot on the tape makes a short stretch of audio unreadable, it helps to know exactly which part went missing. TapeBytes sends the archive in numbered chunks called blocks. A block can carry up to 1,024 bytes from the archive, so this example fits into one block.

A short, recognizable pattern marks the start of each block. Next comes the header, a small set of instructions that says which block it is and how to read it. TapeBytes also sends a check value called CRC32. When reading the block back, it calculates the value from the recovered data and rejects the block if the values differ.

![Scaled bar for a full block. The opening takes 1.223 seconds and the 1,024 data bytes take 3.413 seconds.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-en.webp)

The purple segment comes before the data. A shorter block still needs it. Here the blue segment shows a full block at 2,400 bit/s.

## How does a 0 or a 1 become a sound?

TapeBytes plays a lower tone for 0 and a higher tone for 1. In the example, those tones have frequencies of 1,200 and 2,400 hertz (Hz). For the sequence 0, 1, 0, you would hear a low tone, a high tone and a low tone in that order. On playback TapeBytes measures the tones in short, consecutive intervals to read the bits back.

This way of carrying data by changing the tone frequency is called frequency-shift keying (FSK). The example sends 1,200 bits per second during the data portion. The two numbers in hertz describe the pitches of the tones. The number in bits per second describes how quickly TapeBytes sends the data.

![Three equal intervals for bits 0, 1, 0. Each outer interval contains one cycle and the middle interval contains two.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-en.webp)

Read from left to right. The middle tone completes two cycles in the same time that the lower tone completes one.

## What changes with more than one copy?

The example uses a single audio channel (Mono) and sends each block once. If you ask TapeBytes to send two copies and a worn spot damages one, the app can use the other copy of the same block if it passes the check. Recording a second copy takes more time.

A stereo connection carries two separate audio channels, left and right. In Stereo data mode, TapeBytes can send different blocks on the two channels at the same time. To use that mode, the connection and the deck need to keep both channels separate.

## Why does a 15-byte file produce four seconds of WAV?

A WAV file tells an audio player how to play a sound. TapeBytes creates the sound from the tones and saves the signal level at regular intervals. Each of those values is an audio sample. In this WAV, each second contains 48,000 samples (48 kHz), and TapeBytes uses 16 bits to store each value. That way of representing sound is called pulse-code modulation (PCM).

The WAV stores samples for the whole signal, including the opening timing tone, the block header and the data tones. That is why the 15-byte file produces about four seconds of audio. To record it, play the WAV into the cassette deck’s line input and let it run to the end.

![Six steps with arrows from the 15-byte text file through the 156-byte archive and one block to two tones, audio samples and a four-second mono WAV.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-en.webp)

Follow the arrows from the original text to the WAV. The 15 and 156 bytes describe the file and the archive. The last box shows the duration of the resulting audio.

## How can I check that the file comes back?

Select “Download the sample WAV” at the top of this page. In Decode, set the audio mode to Mono, open the From file tab and select that WAV. TapeBytes reads the tones, rebuilds the archive and checks the recovered file before offering it for download.

Check that the result is named tapebytes-demo.txt and contains “TapeBytes demo” followed by a line break. The sample text file at the top of the guide is the original. This test checks the generated audio. To test a cassette deck, record the WAV, capture the audio as it plays back from tape and run the same check on that capture.

## Sources

- [TapeBytes encoder, archive layout and modulation profiles](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes stereo and reference WAV generation](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Microchip technical note on FSK modulation and demodulation](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)

## Related guides

- [WAV and PCM explained: from digital samples to a cassette signal](https://tapebytes.lucasciacca.com/guide/wav-pcm-format/)
- [FSK and 4-FSK modulation for cassette audio](https://tapebytes.lucasciacca.com/guide/fsk-vs-4fsk-audio/)
- [How much data can a C60 or C90 cassette hold?](https://tapebytes.lucasciacca.com/guide/cassette-data-storage-capacity/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
