# Documentation images and animation

[Documentation](../README.md)

Captured **2026-10-21** from the local source at `7dc1795`, English UI, with
Google Tag Manager omitted in the preview build. No hardware audio permission
was requested and no personal recordings were used.

| Asset | Meaning |
| --- | --- |
| home-dark.jpg / home-light.jpg | Real responsive homepage in both themes |
| encode.jpg | Built-in memories.txt sample encoded as FSK 300, stereo reference, one copy, no spoken intro |
| studio.jpg | Generated WAV ready; calibration and output controls visible; no physical recording represented |
| decode-tape.jpg | Idle input configuration and stereo monitors, before enabling input |
| decode-verified.jpg | Real generated-WAV recovery with SHA-256 matching the built-in sample |
| cassette-preview.gif | Frames of the actual decorative homepage cassette animation |
| cassette-preview.jpg | Static alternative to the animation |
| signal-path.svg | Explanatory diagram authored for the docs; not a screenshot |

The captures use the available narrow browser viewport and include the complete
page where relevant. Long screenshots are placed in expandable README content.
The GIF is a short loop, not a real-time demonstration of data recovery.

To refresh: build a local preview without GTM, repeat the built-in sample flow,
capture actual pages without fabricating meter activity, and record the new source
revision/date here. Do not include device identifiers, private files or tokens.
Use descriptive alt text and keep a static alternative for animated media.

## Technical guide figures

Technical figures are published in all five site languages as optimized WebP files
under `src/assets/guide-figures/`. Each use has a localized caption and
alternative text in the guide chapter. A chapter can refer to a reusable figure
by its `asset` name. The figure with the same name as the guide remains its
preview image. Figure labels are maintained in `scripts/guide-figure-labels.json`
and rendered with the number format for each language.

The workflow, connection, phase, reading-window and signal damage diagrams are
schematic. The PCM, FSK and DQPSK packet figures use samples from the encoders.
The capacity and stereo charts use the planners. The constant timing offset
chart uses a calculation. The DQPSK capacity chart reports software-planned
packed bytes after the volume header.

To regenerate the figures, use Node.js 22+, ImageMagick 7 and Resvg. Install
Resvg outside the project; the normal site build reads the committed WebP files.

```sh
npm install --prefix /tmp/tapebytes-figure-tools --no-audit --no-fund @resvg/resvg-js@2.6.2
NODE_PATH=/tmp/tapebytes-figure-tools/node_modules node scripts/render-guide-figures.mjs
```

Review all language variants after regenerating. Check that the labels fit, the axis
units are visible, and that simulated or calculated values remain distinguishable
from recorded measurements.
