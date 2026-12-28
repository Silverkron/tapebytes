# How to store files on cassette tape with TapeBytes

[Documentation](README.md) · [Troubleshooting](troubleshooting.md) · [Channel modes](audio-modes.md)

## First run: no hardware needed

Open [TapeBytes](https://tapebytes.lucasciacca.com/). In **Encode**, choose **Sample file** or add a small file. File and folder selections accumulate in the list. Use **Remove** to take an item out before generation. Keep Stereo and Reference tone enabled, select 300 bit/s and generate the WAV. Disable the spoken introduction if you want a shorter test.

Switch to **Decode → From file → Verify the generated WAV**. The recovered filename and SHA-256 should appear. This tests the encoder and decoder in your browser. To test your deck, record the WAV on tape and capture its playback. Use the same tab for the software check so the generated WAV stays available.

![Generated WAV recovered and verified in Decode](assets/decode-verified.jpg)

## Record a real cassette

### 1. Connect the output

Connect the computer or audio interface's **stereo LINE OUT → cassette deck LINE IN**. Preserve left and right channels. For the default mode, left carries data and right carries a 3 kHz reference. Do not enable mono summing, spatial audio, equalizers or noise reduction in the signal path.

For playback back into TapeBytes, use **deck LINE OUT → audio interface LINE IN**. A laptop's headset microphone socket may be mono and is not a substitute for a stereo line input.

![Separate stereo connections for recording and playback](assets/signal-path.svg)

### 2. Prepare the file

In Encode, choose the files and cassette duration. A C60 side lasts 30 minutes. Select modulation and redundancy and check the **recording duration**, not just the selected file size. Begin with FSK 300 and a small file; increase speed only after successful physical recovery.

Stereo with the reference enabled is the default. Use Mono for a single isolated channel. To store data on both stereo channels, turn the reference off. [Choose a mode](audio-modes.md).

### 3. Calibrate and record

Open Studio. Use the generated WAV or select **Open a WAV** to reuse a saved recording file. Studio lists the available outputs when it opens. If your device is missing, use **Refresh** and grant audio access if prompted. If the browser cannot select an output, choose it in your operating system. The playback slider starts at 100% and can be changed. Play the **1 kHz, five-second calibration tone** and adjust the deck's input level below clipping. The app's meter measures digital output; check the deck's recording meter too.

Stop calibration. Move past the non-magnetic leader, press **REC on the deck**, then select **Play WAV** in Studio. Playback begins after three seconds. Let the complete signal play, then stop the deck manually.

![Studio with calibration, output selection and the generated WAV](assets/studio.jpg)

## Capture and decode the tape

1. Rewind to before the recorded signal and connect deck LINE OUT to the interface LINE IN.
2. In Decode, choose the input and enable monitoring. Use **Refresh inputs** if the interface is missing and grant audio access if prompted.
3. Set Stereo or Mono and Reference tone to match the recording. The automatic channel selection uses the channel count reported by the audio device.
4. Inspect both displays. With reference mode, the right channel should show a stable tone near 3 kHz. Its deviation can reflect tape-speed error.
5. Select **Start audio capture**, then press PLAY on the deck.
6. Let Auto stop finish or select **Stop and decode** after the complete recording.
7. Download the recovered files only after successful integrity checks. Keep the captured WAV if you need to investigate a failure.

Playback monitoring is off by default. It routes the left input to your output; it is not a full stereo confidence monitor. Avoid feeding the monitored output back into the recording input.

## Decode a WAV from Audacity or another recorder

Record the required channels separately in an uncompressed WAV. Open **Decode → From file**, set the appropriate channel and reference options and choose the WAV. For FSK recordings without a pilot, TapeBytes can reread missing blocks with adaptive timing and search for missing headers. Avoid MP3, normalization, downmixing and noise-removal processing. These can alter the signal the decoder expects.

## Several transmissions on one cassette

You can capture several consecutive block-format archives in one recording. For **five signals separated by two-second gaps**, set Auto stop to **five seconds**, or disable it. The one-second default would end capture at the first gap.

Auto stop waits until it has detected signal; it is a level-based end detector, not a decoder message saying “all files complete.” Hiss may keep it running. It does not automatically restart for the next signal. Multi-archive recovery applies to `TVBLK003`, `TVBLK004` and `TVBLK005`.

## Try the experimental DQPSK mode

In **Encode → C60 prototype · stereo data**, prepare your files and download the WAV for each occupied side. In Studio, you can reopen each WAV to record it onto its matching side. Use a lossless stereo capture for playback. Open the captured WAVs in **Decode → From file** in either order. TapeBytes verifies the assembled archive before offering the files. [Rates, compression and capacity](audio-modes.md#experimental-c60-prototype).

## Before erasing anything

Verify the recording that actually passed through the tape. Checking the original generated WAV proves the encoder/decoder path, not the cassette recording. Retain originals and a separate backup. See [limitations](limitations.md).
