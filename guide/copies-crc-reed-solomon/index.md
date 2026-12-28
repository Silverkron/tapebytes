<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/

Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon — TapeBytes

Learn how TapeBytes checks blocks with CRC32, verifies files with SHA-256, uses repeated FSK copies and repairs missing DQPSK blocks with Reed–Solomon.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# Cassette data recovery with copies, CRC32, SHA-256 and Reed–Solomon

TapeBytes checks recorded data at several levels. CRC32 helps reject damaged blocks, SHA-256 verifies the recovered files against the digests stored in the archive, and the recovery method depends on the recording format. Standard FSK can take a valid block from another copy. Experimental DQPSK can rebuild missing blocks from repair blocks.

## On this page

- [Start with unique blocks, not the number of copies](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-1)
- [What a CRC32 verifies on tape](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-2)
- [Where SHA-256 fits in the recovery](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-3)
- [How repeated copies work in standard FSK](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-4)
- [How Reed–Solomon repair works in the experimental mode](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-5)
- [A repeatable comparison for your deck](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-6)

## Start with unique blocks, not the number of copies

TapeBytes packages files into an archive and sends the archive in indexed blocks. A normal FSK data block carries up to 1 KiB of archive bytes. A damaged interval on the tape can affect a block header, individual symbols or an entire section of the recording. The index lets the decoder tell which part of the archive a valid block belongs to, even when it arrives on a different channel or in a later round.

The progress display counts distinct block positions within the archive. For example, an archive with 116 blocks and two recorded copies still requires 116 unique valid blocks. If block 12 is recovered twice, the second read adds confidence that a copy survived but leaves the recovered block count unchanged. If both copies of block 13 fail, file recovery still has a hole at that position.

An erasure is a location known to be missing or unusable. A decoder can mark a block as erased when it fails a checksum or when its expected position never yields a valid frame. Knowing the position is useful to the DQPSK repair stage, which can reconstruct missing blocks within each group’s budget.

## What a CRC32 verifies on tape

A cyclic redundancy check condenses the bytes under test into a value that the reader can recompute. TapeBytes uses it on FSK block headers and block contents. The header check protects information that tells the decoder how to interpret the recording, including the block index and data length. The data check protects the payload bytes read from the tape.

If the data CRC fails, TapeBytes can revisit the timing, try a nearby starting phase or seek the same block in a later copy. The CRC supplies a stopping rule for the read: a plausible sounding tone sequence or header is insufficient if the resulting bytes fail their check. After the valid blocks are joined in order, the FSK decoder also checks the reconstructed archive against its archive CRC.

In experimental DQPSK the modem checks the frame header and block bytes. A frame whose header survives can still yield an erasure if the block CRC fails. Rebuilt side data must then pass the side CRC. These checks turn problems in the waveform into block-level decisions.

## Where SHA-256 fits in the recovery

When creating the archive, TapeBytes computes a SHA-256 digest for each original file and stores the digest in its metadata. SHA-256 produces 256 bits, commonly displayed as 64 hexadecimal characters. After reassembly, TapeBytes computes the digest of each recovered file and compares it with the recorded value. The experimental mode performs the file check after decompression and also verifies the packed archive’s digest after joining its cassette sides.

The file check works at a different scale from the block CRC. A CRC-valid block can still belong to an incomplete archive. A passing file digest checks the bytes brought back from that archive and gives you a value to compare with a digest you computed independently from the original. For your own comparison, hash the contents of the original file and the contents of the recovered file. Hashing the generated WAV and the playback capture compares two recordings that can legitimately differ.

The checks establish consistency with the recorded archive. Confidentiality and authenticated authorship require separate protections. Store the original data and its digest independently if you need to repeat the verification later.

## How repeated copies work in standard FSK

Standard FSK offers 1, 2, 3 or 5 copies. Each repetition sends the same archive blocks again. With stereo data, paired copies of a block are placed on opposite tracks at different times. With stereo and reference enabled, the repetitions are on the left while the right carries timing information.

Suppose copy one contains readable A and C, but B fails its data CRC. If copy two provides valid B, TapeBytes can finish the archive using those three blocks. A complete undamaged read from either round is therefore unnecessary. The decoder groups the valid blocks by archive, then takes one valid result per index. If every recorded copy of B is unreadable, there is no FSK repair block to derive B from A and C.

Copies take recording time, while gaps or localized dropouts can make the alternate positions valuable. As you compare settings, judge the result by complete verified files and unique block counts from repeatable captures. The same defect can affect more than one copy when it persists across a long stretch or changes the entire channel.

## How Reed–Solomon repair works in the experimental mode

The experimental stereo DQPSK mode puts up to 64 data blocks in each group and adds 8 repair blocks. It uses a systematic Reed–Solomon erasure code: the original data blocks are transmitted in readable form, and the repair blocks contain combinations of that group’s data. A full group has 72 transmitted blocks. If 64 valid blocks remain in that group, including any needed repair blocks, the missing data can be reconstructed.

Only surviving repair blocks contribute equations. For example, five missing data blocks can be repaired if at least five valid repair blocks remain. Five missing data blocks and four missing repair blocks leave just four valid repair blocks, which is insufficient. A group can normally tolerate up to eight missing or rejected blocks total. What matters in each case is whether enough valid blocks remain in that exact group.

The encoder interleaves up to four groups so nearby positions on the tape can belong to different groups. A localized dropout can therefore become a smaller number of erasures in each group. A longer interruption or the loss of an entire stereo channel can exceed the budget in one or more groups. The repaired side is checked before it is used to assemble and verify the archive.

| Missing data blocks | Valid repair blocks | Result for this group |
| --- | --- | --- |
| 0 | 0 to 8 | The original data blocks already suffice |
| 5 | 5 or more | The five missing data blocks can be rebuilt |
| 5 | 4 | Recovery lacks one valid repair block |
| 9 | 8 | Recovery exceeds the group’s repair budget |

![Comparison of FSK repetition and DQPSK repair. FSK chooses the intact copy of a block; the Reed–Solomon example reconstructs four absent data packets using surviving parity.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-en.webp)

The example uses a full group of 64 data packets and eight repair packets. Repair succeeds when enough valid parity remains for the erasures in that group. Archive and file checks still follow.

## A repeatable comparison for your deck

Start with a small synthetic file and keep its original digest. Generate a WAV in the chosen format and decode it directly first. Record it on tape, capture a separate WAV and decode that recording. Record the rate, mode, copy count or repair count and unique blocks. Keep both captures for testing a later change without altering several settings at once.

For a software check of FSK repetitions, remove one occurrence of an indexed block from a working WAV and keep the other occurrence. Then compare a separately edited copy where both occurrences are lost. For the DQPSK repair test, the repository’s tests erase frames in a generated WAV, recover sides and compare original file bytes, then exercise a loss case that exceeds the available repair blocks. Treat those tests as controlled software experiments.

A physical pass establishes an outcome for the specific tape, deck and capture path you used. If a failure repeats at the same place, retain the original capture and inspect both channels. A clean capture or new recording at a lower rate may make more difference than adding copies to a signal that is distorted continuously.

## Sources

- [NIST, FIPS 180-4 Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF, Reed–Solomon forward error correction schemes](https://datatracker.ietf.org/doc/html/rfc5510)
- [TapeBytes, FSK checks and repeated blocks](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, erasure repair and volume verification](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Related guides

- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [Cassette wow and flutter: recovering the data clock](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
