# CFI-ZVR1 identification print · R3.2

Open [index.html](index.html) locally after extracting the archive. Keep the adjacent scripts together. No install, server, photo, account or network is required. English is the default. Choose a print by comparing the lines below, enter the headset serial exactly and clear the origin if unknown. Save the PNG, or select either supplied GLB under **Embed in a GLB** and save a new copy. The serial is readable from the texture and the QR. Keep the fictional value for a public release.

[![GLB close-up](../Model/Renders/mark.png)](../Model/Renders/left.png)

## How to distinguish the prints

Read the inside with the brow up and nose down. In an unmirrored view the printing sits outboard of the wearer's left lens, on the side of the overhead connector. “Right-edge” below describes the artwork within that same left-hand panel. It does not move the label across the headset.

| Preset | Distinguishing evidence | Contents and limits |
|---|---|---|
| `multi` | Model and manufacturer above a Tokyo address. Large horizontal mark row. Origin and serial on one line. QR centred below. | English reference. UKCA, RCM, CE, NOM, crossed-out wheeled bin with bar. CAN ICES-3(B) / NMB-3(B) and 12 V DC 0.6 A. The five symbols are redrawn, with the combination taken from Sony’s illustration. |
| `edge` | In the cropped GIGAZINE photo the QR sits toward the right above the origin. Serial on its own line, then a manufacturer line. A model suffix is visible above. | Partial reconstruction. Visible fragments include VR1, “in China” and the end of the manufacturer name. The English product line, full manufacturer, origin completion and horizontal offsets are inferred. A partial non-Latin header, circular emblem and final digits do not identify a complete legend, certification, market or date. Those elements are omitted. |
| `plain` | No reliable match, or source too small to read. | Editorial fallback. No certification block. Clear the origin when unknown. No physical third variant claimed. |

**Market selection.** The UK, Australia/New Zealand, European, Mexican and Canadian indications occur together in the English source. They do not prove five separate labels. A Japanese publication does not establish a Japanese SKU. Neither language, seller location, regional manual, carton stock number nor serial prefix establishes the printed layout. No legible complete alternate set of KC, VCCI, Taiwan, mainland China or Brazilian marks was established. No automatic market selection is implemented. Regulatory symbols here describe the illustrated product only.

**Model and country.** The headset itself is labelled CFI-ZVR1. The editor rejects other model strings so it cannot silently display a different identifier from the artwork. Use the headset print, not a bundle, Sense controller or PC adapter number. “Made in China” is visible in the English reference. In the alternate crop only the ending can be read. The Tokyo line is a business address. No evidence established that every unit has the same origin.

## Evidence and reproduction

1. [PlayStation support](https://www.playstation.com/en-us/support/hardware/ps-vr2-find-serial-numbers/) specifies 17 alphanumeric characters and the location inside the light shield. Its [headset artwork](https://gmedia.playstation.com/is/image/SIEPDC/support-vr2-headset-serial-08mar23$en?wid=2400) supplies the English composition. The circled 1 and placeholder Xs are editorial aids. The illustration uses dark-on-light for legibility.
2. [Tweakers review](https://tweakers.net/reviews/10928/playstation-vr2-de-beste-vr-ervaring-van-dit-moment.html) · [original 2500 × 1667](https://tweakers.net/i/okiA57Xd0jV-PoeJsnjp1NVK0gI%3D/i/2005660924.jpeg). Light ink and light QR modules. The QR gives a bare serial equal to the printed line. The class pattern is `A00000A0A00000000`, where A denotes any letter and 0 any digit.
3. [GIGAZINE sequence](https://gigazine.net/gsc_news/en/20230216-playstation-vr2-appearance/) · [direct 1200 × 675 frame 14](https://i.gzn.jp/img/2023/02/16/playstation-vr2-appearance/14.jpg). Adjacent file in the photo sequence, accessed directly. The symbol at the extreme left of the photo decodes with pattern `A00A000A000000000`. The final four digits agree with the visible end of the line. The rest of the line is cropped.
4. [GameStar](https://images.cgames.de/images/gamestar/226/sony-psvr2-linsen_6220367.jpg) corroborates the model-line ending and bin. [UploadVR](https://www.uploadvr.com/playstation-vr2-review/) shows partial compliance marks over a lower code. [NEXTPOP](https://www.nextpop.tw/playstation-vr2-unpacked/) and [ComputerDIY](https://www.computerdiy.com.tw/playstation-vr2-unbox/) do not establish another readable certification row. A reflected, obscured or out-of-frame marking is not evidence that it is absent.
5. Compared the same support path across en-us, en-gb, en-au, en-nz, en-in, en-sg, fr-ca, de-de, es-mx, pt-br, ar-sa, ja-jp, ko-kr, zh-hans-cn, zh-hant-hk and zh-hant-tw. All referenced the same English headset-serial asset. Count that as one illustration. [Sources.csv](Sources.csv) records 197 distinct image files by SHA-256 from the search and gallery review, including tangential views, repeated viewpoints, accessories and listings. “Discovery only” carries no evidentiary weight. This is a finite search log, not a census of production runs. Source photos and real serial strings are excluded.

For an independent check save the originals in items 2 and 3 locally. Match their SHA-256 against rows lens9 and 14. With NumPy, SciPy, opencv-python-headless and zxing-cpp installed, run `python verify_photos.py tweakers.jpg gigazine.jpg`. The script contains the measured four corners in source pixels. It samples 21 × 21 module centres by homography, tries a small corner adjustment and several local thresholds, inverts the light ink and asks ZXing to decode. It does not supply missing payload bits, patch modules or print the real serial. A resized, mirrored or recompressed copy may fail.

**QR result.** Both samples decode as version 1, level M, exactly 17 uppercase letters and digits, without a URL, separator, extra model or country. The two letter positions differ. These observations do not establish a universal mask, allocation scheme, alphabet, plant, date or checksum. The editor uses alphanumeric mode for uppercase input and generates the mask locally. It preserves leading zeros and does not normalize the input. Lowercase uses a separate version 2 byte-mode fallback, unobserved on hardware. Syntax validation cannot authenticate a unit. The default `A00000A0A00000000` is synthetic. Test transparent images by decoding the alpha channel or compositing over dark grey. Filtering, glare and minification can prevent a scan.

## Dashboard and artwork

Load qrcode.js, art.js and label.js as ordinary scripts in that order. Paint once per change. The local sample below assumes an existing Three.js loader and headset root. Find the material by name because loaders may sanitize punctuation in node names.

```js
let label
headset.traverse(o => { if (o.material?.name === 'Identity.Ink') label = o })
const canvas = document.createElement('canvas')
await PSVR2Label.paint(canvas, {layout:'multi', serial:'A00000A0A00000000'})
const map = new THREE.CanvasTexture(canvas)
map.flipY = false
map.colorSpace = THREE.SRGBColorSpace
label.material = label.material.clone()
label.material.map = map
label.material.transparent = true
label.material.depthWrite = false
label.material.needsUpdate = true

async function updatePrint(fields) {
  await PSVR2Label.paint(canvas, fields)
  map.needsUpdate = true
}
```

Hide with `label.visible = false`. Dispose the private map and cloned material on teardown. The editor's `repack(arrayBuffer, canvas)` is specific to these two single-buffer R3.2 files and returns a Blob. It splices the PNG field, updates the aligned byte offsets and removes the previous label bytes. Do not pass an unrelated GLB. The Blender source uses a packed image. Replace and repack it on a copy or run [refresh.py](refresh.py) after replacing [Label.png](Label.png).

| Field | Top-left x,y in pixels | Extent |
|---|---:|---:|
| Static multi-market ink in art.js | 0,0 | 2048 × 1280 |
| Multi origin / serial | 128,1354 / 861,1354 | 650 × 70 / 1059 × 70 |
| Multi code | 898,1462 | 252 × 252 |
| Edge code | 1668,748 | 252 × 252 |
| Edge origin / serial | 1270,1055 / 736,1166 | 650 × 70 / 1059 × 70 |
| Edge reserved artwork | 128,620 | 1070 × 475 |
| Plain origin / serial | 699,745 / 495,890 | 650 × 70 / 1059 × 70 |
| Plain code | 898,1040 | 252 × 252 |

Supply a transparent 2048 × 2048 PNG through Additional regional artwork or pass a decoded image as `overlay`. It draws last. Leave clear space around codes and do not obscure variable fields. For other placements edit the coordinates in [label.js](label.js). The embedded PNG in art.js contains only fixed artwork. Physical scale and type choice are discussed in [model references](../Model/PSVR2-v3.2-references.md). No manufacturer font is bundled. Dynamic line metrics depend on available browser fonts.

## Third-party encoder

[qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator), JavaScript distribution in qrcode.js. MIT license. Copyright (c) 2009 Kazuhiko Arase.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
