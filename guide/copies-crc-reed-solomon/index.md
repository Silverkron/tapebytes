<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/

How TapeBytes recovers and verifies cassette data — TapeBytes

See when extra copies help, how TapeBytes verifies recovered files and when Reed–Solomon can repair missing data.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# How TapeBytes recovers and verifies cassette data

You recorded two copies, yet TapeBytes reports 115 out of 116. That number counts distinct pieces. Learn how the app recognizes a usable piece, when a second copy helps and how it checks the file.

## On this page

- [What does TapeBytes count during recovery?](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-1)
- [How does it tell whether a copy is usable?](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-2)
- [What does it check on the whole file?](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-3)
- [When does recording two copies help?](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-4)
- [How can the prototype rebuild a missing block?](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-5)
- [How can I measure the result on my deck?](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/#section-6)

## What does TapeBytes count during recovery?

TapeBytes divides the recorded package into numbered pieces called blocks. The count advances when it finds the first valid block for a position. Two copies of the same piece fill one position.

At 115 out of 116, one block is still missing. A complete recovery needs a valid copy of that piece or, in a format that supports it, enough information to rebuild the missing data.

![A and C are readable in the first copy. A and B are readable in the second. The result contains A, B and C once each.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-en.webp)

Count the columns, which represent distinct positions. The second copy supplies B and completes the set. It also supplies A, which was already valid.

## How does it tell whether a copy is usable?

During encoding, TapeBytes calculates a short check value from each block using a method called CRC32. When reading the block, it calculates the value again and compares it with the recorded one.

If the values differ, TapeBytes discards the block and keeps looking. The check tells the app that something went wrong. Standard FSK can recover that block from the next readable copy.

## What does it check on the whole file?

Once it has every block, TapeBytes puts the pieces in order and checks the package as a whole. It then uses SHA-256 to calculate a fingerprint of each file’s contents and compares it with the fingerprint saved during encoding.

The file becomes available after it passes the checks. If you have the original, you can also compare the two files byte for byte.

## When does recording two copies help?

In standard FSK, TapeBytes records the same blocks again. Imagine a small tape defect covers block A in the first copy. If block A passes the check farther along the tape, the app can fill that position.

In Stereo data, the two copies of a block go on different channels at different times. A second copy uses more tape but gives you another opportunity to read the block.

## How can the prototype rebuild a missing block?

The C60 prototype uses DQPSK modulation and adds repair blocks. These hold values calculated from a group of data blocks. The method that produces and uses those values for recovery is called Reed–Solomon. The figure calls those repair values parity.

A full group contains 64 data blocks and eight repair blocks. In the figure, only 60 data blocks arrive. All eight repair blocks are available and can rebuild the four missing ones. The limit applies to each group.

| Missing data blocks | Valid repair blocks | Result for this group |
| --- | --- | --- |
| 0 | 0 to 8 | The original data blocks already suffice |
| 5 | 5 or more | The five missing data blocks can be rebuilt |
| 5 | 4 | Recovery lacks one valid repair block |
| 9 | 8 | Recovery exceeds the group’s repair budget |

![Comparison of FSK repetition and DQPSK repair. FSK chooses the intact copy of a block; the Reed–Solomon example reconstructs four absent data packets using surviving parity.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-en.webp)

In the top row TapeBytes uses the second copy of block A. In the bottom row it uses the available repair blocks to rebuild four missing data blocks.

## How can I measure the result on my deck?

Record the same small file with one copy and then with two. Keep the profile and connections the same. Note the recording time, the distinct blocks recovered and whether the final file passes verification.

Use a separate WAV for a test of the prototype. That format includes repair blocks and handles damage differently. Compare the recovered files and the recording times.

## Sources

- [NIST, FIPS 180-4 Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF, Reed–Solomon forward error correction schemes](https://datatracker.ietf.org/doc/html/rfc5510)
- [TapeBytes, FSK checks and repeated blocks](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, erasure repair and volume verification](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Related guides

- [What is Reed–Solomon and how does it recover missing data?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)
- [Stereo data, a 3 kHz reference or mono: cassette channel modes](https://tapebytes.lucasciacca.com/guide/stereo-data-reference-mono/)
- [How tape speed affects data recovery](https://tapebytes.lucasciacca.com/guide/cassette-wow-flutter-timing-recovery/)
- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
