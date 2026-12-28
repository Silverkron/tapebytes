<!-- Language: en -->

Source: https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/

What is Reed–Solomon and how does it recover missing data? — TapeBytes

A visual introduction to Reed–Solomon error correction, with examples from networks, QR codes and tape, and links to libraries in seven environments.

[Technical guides](https://tapebytes.lucasciacca.com/guide/)

# What is Reed–Solomon and how does it recover missing data?

On January 24, 1986, Voyager 2 flew past Uranus. By the time its radio signal reached the antennas on Earth, about two hours and 45 minutes had passed since transmission. That faint signal carried pictures of the planet, one number at a time. If some data arrived corrupted, a request to send it again and the reply would take another five and a half hours of radio travel. The mission team had prepared a way to repair the data on Earth. It was called Reed–Solomon.

## On this page

- [How can you recover a message without asking for it again?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-1)
- [How can you rebuild the values without their copies?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-2)
- [How does a missing value differ from a wrong one?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-3)
- [What does the integrity check do, and what does the repair code do?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-4)
- [Where is it used, and what does the protection cost?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-5)
- [How does this work on a TapeBytes cassette?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-6)
- [Which library fits your project?](https://tapebytes.lucasciacca.com/guide/reed-solomon-error-correction/#section-7)

## How can you recover a message without asking for it again?

The problem predated Voyager. In the 1950s, Irving Reed and Gustave Solomon worked at Lincoln Laboratory on getting radar data intact across noisy links. One approach was to send the same message several times and take the most common value at each position. Every repeat took up the link, and the most common value could still be wrong. In 1960, Reed and Solomon published another idea: calculate extra information from the original data and send it with the message so the receiver can repair it.

To see how that works, imagine sending the brightness of two points in an image. The first is 1 and the second is 3. Before sending them, you add a third number, their sum: 4. The first value and the sum arrive. The second value is missing, but the receiver subtracts 1 from 4 and gets 3 from what is already on hand.

Now remove both originals. The 4 is still there, but it could come from 1 + 3 or 2 + 2. To pick the right answer, the receiver needs a second clue that tells it something different about the same data. The extra values calculated before sending are called parity values. In the next example, two parity values let the receiver recover both originals.

![The first reception takes two hours and 45 minutes. In a hypothetical resend, the request and second signal take another five and a half hours.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-resend-en.webp)

Compare the first trip with the two extra ones. With enough repair data already on Earth, the receiver can recover the loss without waiting for a resend.

## How can you rebuild the values without their copies?

On a chart, put the piece index on the horizontal axis and its value on the vertical axis. The original data gives points (0, 1) and (1, 3). Draw a line through them. Extend it to positions 2 and 3 to get the repair values 5 and 7.

Now imagine that only points (2, 5) and (3, 7) arrive. Draw the line through them and read its height at positions 0 and 1. You recover 1 and 3. The relationship between the points preserved the information even though both originals were absent.

The figure uses an ordinary straight line to make the idea visible. Reed–Solomon codes calculate in a finite field, a limited set of values with defined rules for arithmetic. The same idea extends to more points with polynomials, formulas that can describe curves as well as straight lines.

![The first plot shows input values 1 and 3 defining repair values 5 and 7. The second uses 5 and 7 to rebuild the line and read the originals.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-en.webp)

Read the line at positions 0 and 1 in the right plot. Only the two repair points are needed to get back 1 and 3.

## How does a missing value differ from a wrong one?

When the receiver knows which position is unreadable, it is called an erasure. If 6 arrives in place of 3 and looks ordinary, that is an error at an unknown position. The decoder has to find the position as well as the correct value.

With two parity values, a Reed–Solomon decoder that handles both cases can correct two erasures or one unknown-position error. Within the same group, budget two units of redundancy for each error at an unknown position and one for each erasure. Some libraries require you to point out the missing pieces first.

![The sent sequence is 1, 3, 5, 7. One row has two gaps. Another has a 6 where the 3 should be, highlighted for the reader.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-loss-en.webp)

Both cases have the same two parity values. In the erasure row the missing positions are already known. In the last row, the color points out the altered 6 to you. The receiver has to discover which value is wrong.

## What does the integrity check do, and what does the repair code do?

A real system can add a check value to each piece, such as a CRC. The receiver calculates it again from the data it got. If the check fails and the piece index is known, the system can reject that piece and treat its position as an erasure.

Parity supplies the information used for reconstruction. Adding it before transmission is an example of forward error correction (FEC). If enough valid pieces arrive, the receiver can complete the group without waiting for the missing ones to be sent again.

## Where is it used, and what does the protection cost?

On a network distributing a stream to several receivers, parity can make up for lost packets. In distributed storage, it can let you rebuild pieces from an unavailable disk. In QR codes, it helps correct data that a reader misinterpreted.

Protection takes space, bandwidth or time. Four data pieces and two repair pieces mean six pieces to store or send, 50% more than the data alone. In a long stream, the repair allowance applies within each group. Losses spread across groups count separately.

## How does this work on a TapeBytes cassette?

The C60 prototype in DQPSK mode groups up to 64 data blocks and adds eight repair blocks to each group. For a full group, if 60 valid data blocks and at least four valid repair blocks arrive, it can recover the four missing ones.

If nine data blocks are missing and all eight repair blocks are available, that group remains incomplete. In a full group, the eight repair blocks add 12.5% to the data-block count. Timing signals and other format elements take additional space. TapeBytes standard FSK instead recovers usable blocks from recorded copies.

## Which library fits your project?

Start with what the receiver has. If the format or a separate check identifies pieces to discard, look for erasure recovery. If wrong values may look normal at receipt, look for a decoder that also handles errors at unknown positions.

The links go to the projects or their maintainers’ documentation. Before mixing two libraries, check the code parameters, the order of data and parity, and the representation of the pieces. Two Reed–Solomon implementations can use different formats.

| Language or runtime | Project | What it supports |
| --- | --- | --- |
| Java | [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon) | Use decodeMissing to rebuild pieces marked as missing. |
| JavaScript / TypeScript | [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm) | WebAssembly erasure recovery for Node.js and browsers. |
| Python | [reedsolo](https://pypi.org/project/reedsolo/) | Handles errors and erasures. Useful for comparing both cases. |
| Rust | [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/) | Generates parity and rebuilds missing pieces. |
| Go | [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon) | Use Reconstruct to rebuild pieces marked as missing. |
| Deno | [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557) | Symbol correction with QR parameters. Tested in Deno using the default import from npm:@zxing/library@0.23.0. |
| PHP | [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode) | Example of Reed–Solomon encoding and correction in the QR format. |

## Sources

- [MIT Lincoln Laboratory, the problem behind Reed–Solomon](https://www.ll.mit.edu/impact/empowering-digital-communications)
- [Reed and Solomon, original 1960 paper](https://epubs.siam.org/doi/10.1137/0108018)
- [NASA, Reed–Solomon during the Uranus flyby](https://ntrs.nasa.gov/citations/19860056298)
- [NASA, signal travel time during the flyby](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf#page=124)
- [Carnegie Mellon, introduction to Reed–Solomon codes](https://www.cs.cmu.edu/~guyb/realworld/reedsolomon/reed_solomon_codes.html)
- [RFC 5510, forward error correction schemes](https://www.rfc-editor.org/rfc/rfc5510.html)
- [Reed–Solomon implementation in the TapeBytes prototype](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Deno, importing modules from npm](https://docs.deno.com/examples/npm/)
- [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon)
- [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm)
- [reedsolo](https://pypi.org/project/reedsolo/)
- [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/)
- [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon)
- [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557)
- [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode)

## Related guides

- [How TapeBytes recovers and verifies cassette data](https://tapebytes.lucasciacca.com/guide/copies-crc-reed-solomon/)
- [How TapeBytes’ stereo DQPSK prototype works on a C60](https://tapebytes.lucasciacca.com/guide/dqpsk-c60-stereo-prototype/)
- [How to decode a cassette WAV back into digital files](https://tapebytes.lucasciacca.com/guide/decode-cassette-wav/)

[Estimate capacity in Encode](https://tapebytes.lucasciacca.com/encode/)
