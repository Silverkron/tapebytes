# Cassette data capacity, stereo modes and redundancy

[Documentation](README.md) · [Setup guide](getting-started.md) · [Format implementation](../src/assets/codec.js)

## Three channel modes

**Stereo + reference** uses left-channel data and a continuous 3 kHz tone on the right. The decoder validates the pilot and reconstructs timing from it. This is the default, and helps with tape-speed drift and variations. It cannot reconstruct missing samples or reverse clipping.

**Stereo data** uses both channels for blocks of one archive. Uncheck Reference tone while Stereo is selected. This does not create two independent user files: even a single file can be split across L and R and reconstructed on decode.

**Mono** writes one data channel. Decode uses the isolated left input, or the left channel of a stereo WAV, without averaging L and R. Reference correction is disabled. To recover a reference recording from an isolated left channel, disable the reference and accept losing continuous correction.

## Copies and block placement

Archives are divided into 1 KiB blocks. Each has an index and CRC. With one-copy stereo data, successive blocks occupy alternating channels. With two copies:

| Time slot | L | R |
| --- | --- | --- |
| 1 | Block A | Block B |
| 2 | Block B | Block A |

Copies cross channels at different times. When two rounds of the last three blocks can be written faster together, the stereo writer schedules them as A₁/B₁, B₂/C₁ and C₂/A₂. For three or five copies it applies the same schedule to each pair of rounds, then writes the final round in the paired layout. A short enough last block still uses the original layout because its separate slots take less time. The decoder keeps valid blocks belonging to the same archive; redundancy is repeated data, not Reed–Solomon error correction.

An isolated channel of a complete dual-data recording with two or more copies can contain every block. One-copy multi-block recordings require both channels. **An L+R downmix is not an isolated channel** and cannot reliably separate the simultaneous signals.

## Modulation profiles

| Profile | Data rate per data channel | Tones |
| --- | ---: | --- |
| FSK | 300 bit/s | 1,200 / 2,400 Hz |
| FSK | 600 bit/s | 1,200 / 2,400 Hz |
| FSK | 1,200 bit/s | 1,200 / 2,400 Hz |
| 4-FSK | 1,200 bit/s | 1,200 / 1,800 / 2,400 / 3,000 Hz |
| 4-FSK | 2,400 bit/s | 1,200 / 2,400 / 3,600 / 4,800 Hz |

The reference is 3 kHz on a separate channel. Sample rate (48,000 samples/s in generated WAVs), carrier frequency (Hz) and data rate (bit/s) are different quantities. Neither the highest tone nor the sample rate is the file transfer rate.

## Capacity

The raw ceiling for one data channel is `seconds × bits per second / 8`. A C60 side at 300 bit/s has a 67,500-byte ceiling before overhead; at 2,400 bit/s it is 540,000 bytes. One KiB is 1,024 bytes.

Actual capacity includes metadata, block headers, synchronization, gaps, introductions and copies. Dual data approaches double capacity only for sufficiently large one-copy archives. Short files and an odd block count can leave one channel idle. The crossed layout reduces that idle time when the final block is large enough. Two copies use much of the gain for resilience. The UI calculates the usable estimate for your actual settings.

No preset file-count or file-size cap is imposed, but browser memory, available tape duration and the roughly 4 GiB RIFF limit still apply. FSK writes one archive per generated WAV. The experimental DQPSK planner can split a packed archive across two side WAVs. Stereo WAVs take about twice the space of equal-duration mono WAVs.

### C90 at 4-FSK 2,400 bit/s per channel

A C90 has 45 minutes per side. These limits use both channels for data and include block headers, synchronization and pauses. Deduct file metadata and any spoken introduction from the archive budget.

| Copies | Archive bytes per side | Archive bytes across both sides |
| --- | ---: | ---: |
| 1 | 1,190,825 | 2,381,650 |
| 2 | 594,944 | 1,189,888 |

## Compatibility and validation

Mono and data with reference use `TVBLK003`. Stereo data uses `TVBLK004` for the original paired layout and `TVBLK005` when it uses the crossed tail. The format version identifies the slot order used for recovery. `TVBLK005` also covers the version marker in the header CRC. The decoder can read both stereo layouts as well as `TVBLK003`, `TVFSK001` and `TVFSK002`. Recordings using the crossed tail require an updated decoder.

The FSK decoder first tries the existing fixed-speed read, including the optional constant correction per channel from the opening tone. If blocks are missing, it uses the recorded headers and the confidence of the data tones to track symbol timing. It can reread damaged headers and look near the expected positions of missing blocks. This recovery also works without the opening tone or a dedicated reference channel and uses the existing block and archive CRCs. The file hashes still have to pass before download.

The crossed tail uses the same modulation, block size and copy counts. Tests cover changing speed, channel loss and short dropouts. Recording quality and recovery on any particular deck still need a physical round trip.

## Experimental C60 prototype

1. In **Encode**, select the files and tape length, then open **C60 prototype · stereo data**. Choose 4,800 or 6,000 bit/s per channel and prepare the files. **Prepare 2 MB test file** uses deterministic pseudorandom bytes to exercise tape capacity without depending on compression.
2. Download side A and, when offered, side B. Record each WAV to its own tape side using both channels. The prototype uses an in-band timing pilot on each channel. Use a wired stereo connection and capture the playback as lossless stereo audio. Avoid a mono mix.
3. In **Decode → From a file**, open the recorded WAVs in either order. The decoder remembers the first verified side for the current browser session. When both sides are present, it checks the complete archive and the original files before offering downloads.

The prototype uses multicarrier DQPSK with periodic acquisition markers and a pilot-tracked sampling clock. Frames carry a header CRC and a block CRC. A systematic Reed–Solomon group of up to 64 data blocks has 8 repair blocks, interleaved over up to four groups. This can rebuild up to eight missing or rejected blocks in a group when enough valid repair blocks remain. A full stereo channel loss can exceed that budget.

The plan uses the actual packed bytes. It compares original bytes, gzip and Brotli per file. Brotli is used when the encoding browser exposes both compression and decompression for it, and an archive that uses Brotli needs a decoder browser with Brotli support. The side and archive checksums cover the packed data, and SHA-256 also verifies each decompressed file. The experimental frame format is separate from TVBLK003/004/005.

At 6,000 bit/s per channel a nominal C60 can hold about **4.28 MB of packed data** using the implemented frame sizes and parity. This figure assumes 30 minutes per side. The software proof can erase sections of a generated WAV, but tape bandwidth, speed variations, capture quality and contiguous damage still have to be measured with real hardware.
