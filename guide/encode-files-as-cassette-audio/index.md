<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/

How to encode digital files as cassette audio — TapeBytes

Follow a file through TapeBytes from bytes and metadata to FSK tones and a recordable WAV, then verify the result with a small reproducible example.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How to encode digital files as cassette audio

TapeBytes packages file bytes into an archive, divides the archive into numbered blocks and maps the bits to audio tones. It writes the resulting samples to a WAV you can play into a cassette deck. A compatible decoder reads the tones and reconstructs the original file.

## On this page

- [From selected files to an archive](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-1)
- [How the archive becomes numbered blocks](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-2)
- [How bytes become audio tones](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-3)
- [Where the encoder places the copies](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-4)
- [From the generated signal to a recordable WAV](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-5)
- [Reproduce the example with the downloadable WAV](https://tapebytes.lucasciacca.com/guide/encode-files-as-cassette-audio/#section-6)

## Check the example

[Download the original text](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Download the sample WAV](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## From selected files to an archive

The input can be text, an image or another file type. The encoder reads the file as a sequence of bytes. It builds a manifest with the file name or relative path, type, byte count and SHA-256 digest. The archive starts with a four-byte field containing the length of the UTF-8 manifest, followed by that manifest and the original file bytes in the same order as the entries.

The manifest tells the decoder where each file begins and how long it is. A saved path also lets it keep track of files that share a name in different folders. SHA-256 gives the decoder a value to compare with the hash of the recovered bytes. Someone who can rewrite a complete archive can also replace that value. Keep the original file or a separately trusted hash if you need an independent comparison.

In the standard FSK workflow, TapeBytes writes those bytes directly into the archive. A file that is already compressed, such as a ZIP or JPEG, is carried in its existing representation. Generating a WAV does not decompress it. The separate experimental DQPSK workflow can choose a lossless compressed representation for individual files before transmission.

## How the archive becomes numbered blocks

The FSK transport divides a single archive into blocks of up to 1,024 bytes. Each block carries a 40-byte header with information such as the modulation profile, archive length, block index and copy number. Checksums cover the header and the block payload. The archive also has a CRC, so the decoder can check the result after assembling the set of blocks.

Ahead of each header is a 50 ms gap and a 32-symbol alternating preamble. The preamble and header are sent at 300 bits per second. Together with the gap, they take about 1.223 seconds per block even when the data that follows uses a faster profile. A short final block still needs a complete header. These costs explain why doubling the payload bit rate does not halve every recording.

A damaged spot can affect only some blocks. Later copies have their own headers and describe the same archive, so a valid copy can fill a missing position. A complete block set can also be assembled from different copies on different channels.

## How bytes become audio tones

With binary FSK, each transmitted symbol carries one bit. In TapeBytes the two tones are 1,200 and 2,400 Hz for bits 0 and 1. The FSK 1,200 profile sends 1,200 symbols per second. At 48 kHz one symbol lasts 40 samples, so each byte takes eight symbols and 320 samples.

The 4-FSK 2,400 profile uses 1,200, 2,400, 3,600 and 4,800 Hz for the pairs 00, 01, 10 and 11. It still sends 1,200 symbols per second, but each symbol carries two bits. A byte therefore takes four symbols and 160 samples. For example, hexadecimal A6 is binary 10100110, so this profile emits the pairs 10, 10, 01 and 10 in order.

The tones have frequencies measured in hertz, while the symbols are counted per second and the payload rate is counted in bits per second. The encoder creates sample values for each tone and places them consecutively in the chosen channel. The higher tone frequencies also have to survive the frequency response of your deck and tape.

![Flowchart from the 15-byte fixture through a 156-byte archive and one CRC-protected block to FSK and a 4.013-second mono WAV.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-en.webp)

The downloadable example uses one block at 1,200 bit/s. The 1,200 and 2,400 Hz labels are the two tone frequencies. PCM records the generated waveform at 48 kHz.

## Where the encoder places the copies

Mono puts the archive on one data channel. Stereo with the reference enabled places the data on the left and a continuous 3 kHz timing tone on the right. Stereo data uses both channels for different data blocks. That last mode can put two blocks on tape at once, provided your playback and recording connections really keep left and right separate.

When stereo data uses two copies, their usual paired layout moves each block to the opposite channel at a different time. TapeBytes can also cross the last three blocks when that schedule is shorter. The change is signaled by format TVBLK005. TVBLK004 describes the original paired layout. The decoder uses the reported format to interpret the slot positions, including when it searches for an unreadable header.

The copy count is a choice about available recovery opportunities. Additional copies take more recording time. The capacity estimate uses the selected profile, channel mode, copies, file metadata, block overhead and any enabled spoken introduction.

## From the generated signal to a recordable WAV

TapeBytes writes the signal as 16-bit PCM at 48,000 samples per second per channel. A WAV header describes the sample representation and number of channels. The bytes of the original document or image are carried by the sequence of tones inside that audio. Playing it feeds an ordinary audio signal to a deck through its line input.

The spoken introduction is optional. It can identify a recording when you listen back, but it takes time on the same side of the cassette. The standard FSK waveform also has an opening timing tone, separate from the optional continuous right-channel reference. Leave room for the cassette leader and record the full WAV so that the last blocks are present.

## Reproduce the example with the downloadable WAV

The sample file tapebytes-demo.txt contains the fourteen ASCII characters TapeBytes demo followed by one line feed, hexadecimal 0A. The original is 15 bytes. With Mono, FSK 1,200, one copy, and no spoken introduction, the bundled example encodes a 156-byte archive in a single data block. Its WAV contains 192,640 sample frames and lasts about 4.013 seconds.

The WAV is 385,324 bytes. Most of it represents time on the audio line, including the opening timing signal, synchronization and payload tones. The recovered 15 bytes have SHA-256 b7879a4bab18d3ad683ad0d185d1084d7b46549200f2a313dd2e6e713176f4fb. Compare the digest before and after the round trip, as well as opening the extracted file.

First import the example WAV in Decode with Mono selected, or generate it from the supplied text file and use Verify the generated WAV. Then record it onto a cassette and decode a separate capture from the deck. A successful result on the generated WAV checks the encoder and decoder together. The second test measures what your physical recording path preserves.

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
