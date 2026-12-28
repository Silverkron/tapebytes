# Changelog

## Unreleased

### Added

- Added localized diagrams and codec-generated or calculated figures to all nine technical guides, with captions and alternative text in the online, Markdown, and portable editions.
- Published nine technical guides in English and Italian, with a guide index, cross-links, localized metadata and Markdown versions. The encoding, WAV and decoding guides share a verified downloadable example.
- Added an experimental stereo DQPSK transport at 4,800 and 6,000 bit/s per channel. It uses acquisition markers, a timing pilot on each channel and interleaved Reed–Solomon repair blocks to recover missing data.
- Added per-file selection of the smallest available lossless representation among raw data, gzip and Brotli for DQPSK archives. Brotli requires browser support.
- Added exact side planning, separate WAV downloads for sides A and B, a deterministic 2 MB test file and recovery of sides in either order. The app verifies the assembled archive and every file before offering downloads.
- Added direct mono and stereo WAV import in Studio. The recording panel shows the loaded file, countdown and playback progress alongside the existing waveform and spectrum.

### Changed

- Updated titles, descriptions, structured data and public guides in all five languages. The public guides now link to the repository documentation and cover C60/C90 capacity, adaptive FSK recovery and experimental DQPSK.
- Redesigned the Encode file picker as a monochrome desktop folder. It shows a file count, total size and separate columns for name, extension and size. File-type icons include 3D models. Individual files can be removed with keyboard focus restored to the list or picker.
- Added the `TVBLK005` stereo FSK layout. When crossing the final three blocks saves time, two rounds occupy three paired slots, with each block repeated on the opposite channel at a different time. Capacity estimates use the same layout as the encoder. The version marker is covered by the new header CRC.
- Added build-versioned app and stylesheet URLs and a full page load when navigation encounters a different build version. The portable HTML includes the updated FSK and DQPSK workers.
- Updated the interface across English, Italian, Spanish, German and French. Expanded the English documentation for channel modes, capacity, compatibility and the experimental DQPSK workflow.

### Fixed

- Adding files or folders appends to the current Encode selection so separate actions can build one archive.
- Studio and Decode enumerate their audio devices when opened. Manual refresh can request permission when named devices are unavailable, releases the temporary input stream afterward and preserves the selected device across refreshes.
- FSK recovery now tracks the symbol clock when the first read fails, retries nearby starting phases, and rereads or searches for missing block headers. Header, block and archive CRCs and file SHA-256 checks still apply.
- Selecting reference mode can recover a data-only recording if the dedicated pilot fails validation and the data passes the archive checks. The decoder also retains support for older `TVBLK003`, `TVBLK004`, `TVFSK001` and `TVFSK002` recordings.

### Tests

- Added coverage for audio-device discovery and refresh, localized build output, crossed stereo layouts and legacy compatibility, FSK speed variation and phase recovery, and DQPSK capacity, erasure repair, side assembly and worker round trips.
