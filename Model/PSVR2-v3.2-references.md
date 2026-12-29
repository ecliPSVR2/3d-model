# PS VR2 · References and validation

**Subject:** Sony CFI-ZVR1, assembled retail headset at the short-band setting. AI-generated reconstruction from reference views. No scan, factory CAD, physical sample or toleranced part drawing was available.

## v3.2 • Rear support and wearer-left print

This revision starts from [ecliPSVR2/3d-model at bdddf71](https://github.com/ecliPSVR2/3d-model/tree/bdddf71a9a18bfde1305d4829efb705a387a5247). All entries in the published manifest matched before editing. The repo's general renders show the earlier revision. See the [attachment](Renders/anchor.png), [cable](Renders/wire.png), [eye cavity](Renders/left.png) and [printing](Renders/mark.png) renders for the changes. The model represents an assembled headset with the earphones removed.

### What the second opening does

1. Sony's [English instruction manual, p. 15](https://www.playstation.com/content/dam/global_pdc/en-gb/corporate/support/manuals/psvr2-docs/CFI-ZVR1_PSVR2_IM%24en-gb.pdf#page=15) labels A on the underside as the headphone attachment hole and B as the stereo headphone jack. In the separate headphone drawing, B is the fastener and C the plug. The two diagrams use different letter keys. On p. 14 the earpiece holders are a third feature used to park the buds.
2. [GIGAZINE, 16 February 2023](https://gigazine.net/gsc_news/en/20230216-playstation-vr2-appearance/) describes installing both ends. Compare [empty band](https://i.gzn.jp/img/2023/02/16/playstation-vr2-appearance/18.jpg) and [fitting the harness](https://i.gzn.jp/img/2023/02/16/playstation-vr2-appearance/29.jpg). The underside photograph is rotated relative to the manual. The cable is a reliable side cue. The cable and jack share the wearer-left side. The plain opening sits on wearer right.
3. [PPE unboxing](https://www.ppe.pl/news/313502/ps-vr2-unboxing-i-zdjecia-zestawu-kontrolery-sense-robia-wrazenie.html) provides a useful [oblique close-up](https://pliki.ppe.pl/storage/c26a9573fca51e562c5d/c26a9573fca51e562c5d.jpg) with the harness lifted. It shows a fine rounded edge cut directly into the dark insert, a distinct flush ring at the jack, and staggered gaps along the cable boot.
4. Sony's [US D1,016,808 S, Fig. 10](https://patentimages.storage.googleapis.com/57/53/71/b3aa8640d743b7/USD1016808.pdf#page=11) shows the underside silhouette. That sheet omits the socket detail needed to derive either bore. It has no callout for diameter, fit, retention, depth or a cable gland section. I found no applicable dimensioned utility patent or toleranced production drawing for those features.

| Parameter | Model, mm | Basis |
|---|---:|---|
| Right cylindrical bore | 5.60 diameter | Owner's rough reading, retained at nominal value. No tolerance implied. |
| Right bore end | 7.00 below seat | Recessed dark closure for rendering. Blind vs through, stop depth, and internal retention remain unknown. |
| Left bore | 3.60 diameter | Clearance representation for the 3.5 mm audio plug. The internal contact block is omitted. |
| Centre separation | 142.404 | Unchanged pivot spacing. In the 890 px GIGAZINE underside photo, centres are about 562 px apart and the right mouth spans around 25 px, versus about 17 px for the audio opening. Their ratio supports unequal openings. A scale inferred from pivot spacing gives about 6.3 mm at the outer edge, subject to perspective, lip width and pixel selection. |
| Seat datum | 0.55 inward | Relative to the v3.1 animation pivots. Moulded seat and pad locally reshaped for clearance. |
| Tether envelope | 7.76 to 6.64 diameter | Model at axial stations 0 and 21.60. Last edge rolled. Nine lands and eight alternating relieved intervals inferred from the PPE and GIGAZINE photographs. |
| Relief spacing | 2.50 pitch | Visual estimate. Groove depth, alternating webs, material, draft, anchoring and bend limits are unverified. |

### Identification

[Photo catalogue, regional discriminators, code verification and artwork measurements](../Label/README.md). Two independently decoded serials establish the bare payload in those examples. Origin, QR placement, certification row and country cannot be inferred from a serial alone.

The SONY wordmark uses the model's press-reference contours. Sony describes [SST and its uses](https://www.sony.com/en/SonyInfo/design/stories/sst-font/). The English manual contains SST Roman, Medium, Light and Condensed and Arial Bold. The fixed text uses a raster reconstruction from the manual's SST Roman letterforms, with Light and fallback glyphs as needed. The dynamic origin and serial lines use Arial or a local sans serif fitted to ink bounds. Neither the manual nor the photographs establish the production print font. Font, spacing, symbol contours, curvature, size and ink colour are estimates. The nominal printed width is 29.4 mm within a 33.6 mm projected square. Surface distances vary with curvature.

### R3.2 validation

| Export | Nodes | Meshes | Triangles | Split vertices | Materials | Bytes |
|---|---:|---:|---:|---:|---:|---:|
| Compact | 195 | 171 | 259,453 | 145,804 | 23 | 9,206,480 |
| Wired | 203 | 178 | 288,945 | 161,276 | 25 | 9,753,096 |

Both GLBs were parsed and reimported into Blender 4.3.2. Six embedded images, no external buffers, unique node names, finite accessors, unit normals, no degenerate triangles or reversed mean normals found. All eight animation tracks compared to R3.1 by target, time and sample. The four press starts and endpoints match rest. Lens spacing spans 59–72 mm. Each opening passed 1,025 axial ray tests inside the nominal rim. These tests check digital clearance only.

The dedicated 765-triangle mesh has 469 welded points. The wired rest-pose BVH check reports 251 intersecting pairs across the assembly and none involving Label.Left. The open perimeter on this print surface is intentional. Both new interior renders decoded to the synthetic serial. Changing to the partial preset and another serial through the editor changed only the image buffer view content in both GLBs. PNG alpha was decoded separately for all presets. No hardware authentication, measured optical accuracy or performance benchmark is implied.

## Dimensions and evidence

| Feature | Basis | Value used |
|---|---|---|
| Headset envelope, W × H × D | Sony instruction manual, p. 19, approximately 212 × 158 × 278 mm at shortest band excluding projections | Exported main housing and padding bounds 210.5 × 158.0 × 278.2 mm. Measurement excludes wire, earpiece bosses, projecting dial and release. |
| Cable | Sony FAQ, approximately 4.5 m, USB-C | Wired option only. 4.5 m model path to boot. Wire diameter about 4.2 mm inferred. Coil position and number of turns are staging choices. |
| Tracking windows | Patent front and side views scaled to the envelope, checked against photographs | Upper centres ±70.8 mm across, 77.0 mm above base. Lower ±41.8 and 10.6 mm. Apertures about 14 mm. Optical axes follow the tangent fit, with no camera calibration. |
| Visor | Scaled patent sections and matching retail views | White skin approximately 204 mm wide. Central upper edge 102 mm above base, black lip another 5 mm. Side tip about 100 mm behind the foremost surface. |
| Controls | Scaled underside and plan views | Mic and function centres about ±31.5 mm. Power centred, recessed approximately 1.4 mm at rest. Top wheel and scope release about 81 and 78 mm off centre. Rear dial base about 41 mm, release face about 29 mm, axis inclined about 25° below horizontal. |
| Optics | Reported device IPD, teardown and photographs | 65 mm rest, 59–72 mm sweep, opposite half-travel. Clear face roughly 43 × 39 mm with flattened chords. Shroud about 53 mm across. Optical shape is inferred. |

The manual supplies the nominal envelope. The patent is an orthographic design reference without dimensions. Front, profile and plan silhouettes were scaled separately, using the housing extremities as datums. Registration points included window centres, scope tip, brow crest, ear holders and the dial axis. Differences in wear position, projection and perspective limit comparison. Decimal places describe model coordinates, not measurement precision.

## Sources used

1. [Sony CFI-ZVR1 manual](https://www.playstation.com/content/dam/global_pdc/en-gb/corporate/support/manuals/psvr2-docs/CFI-ZVR1_PSVR2_IM%24en-gb.pdf), pp. 11, 14–15 and 18–19. Part identities, underside, mic, LED states, shield installation and scale.
2. [Morisawa and Otsuka, Sony Interactive Entertainment, US D1,016,808 S](https://patentimages.storage.googleapis.com/57/53/71/b3aa8640d743b7/USD1016808.pdf), especially figures 3–10. Orthographic matching, sloped band, visor perimeter, crown, underside and face cavity. Broken lines were cross-checked against retail imagery.
3. [Sony fitting instructions](https://www.playstation.com/en-us/support/hardware/adjust-ps-vr2-headset/) and [Sony FAQ](https://blog.playstation.com/2023/02/06/playstation-vr2-the-ultimate-faq/). Press and slide scope, press and pull band, clockwise tightening, lens dial, texture motifs, cable and audio.
4. [iFixit teardown with Sony stills](https://www.ifixit.com/Teardown/Sony%27s%2BPlayStation%2BVR2%2BTeardown/158170), steps 3–4 and 20–23. Rail interface, dial, horizontally translating lens units and dark IR surrounds.
5. [GIGAZINE retail photo sequence](https://gigazine.net/gsc_news/en/20230216-playstation-vr2-appearance/), particularly [profile](https://i.gzn.jp/img/2023/02/16/playstation-vr2-appearance/11.jpg), [top](https://i.gzn.jp/img/2023/02/16/playstation-vr2-appearance/16.jpg) and [underside](https://i.gzn.jp/img/2023/02/16/playstation-vr2-appearance/18.jpg). Also [product view from below](https://www.visions.ca/media/wysiwyg/imgi_45_16593426.png). Cable routing, earpiece retainers, sockets, PS inlays and overlapping surfaces.
6. [GamerBraves](https://www.gamerbraves.com/psvr2-review-a-comfortable-way-to-slip-into-virtual-reality/), [Android Central](https://www.androidcentral.com/ps-vr2-vs-psvr), [GamingTrend](https://gamingtrend.com/reviews/sony-playstation-vr2-hardware-review-sony-just-won-the-vr-war/) and [UploadVR](https://www.uploadvr.com/playstation-vr2-review/). Macro references for the seven mic holes, control legends, vent lettering, tread, index, lens profiles, shield and wear sensor.
7. [MetalVR headset notes](https://github.com/metalsharp/MetalVR/blob/main/docs/HEADSETS.md) identify 59–72 mm as reported IPD. [ComputerBase](https://www.computerbase.de/artikel/gaming/sony-playstation-vr2-psvr2-test.83472/) gives a slightly wider range. Sony's fitting page calls 59–72 mm a scope adjustment without defining its datum. This model uses the reported IPD interpretation and sets independent, illustrative fore–aft travel.

## Limits

No reliable switch-stroke measurements were located. Both mechanical releases have an authored stroke of roughly 1 mm. Power and function have shorter illustrative strokes. Dial sign for IPD, angular ranges, gearing, band travel and scope travel remain estimates. See the [model guide](PSVR2-v3.2-guide.md) for all values.

The normal maps represent satin plastic, pebbled rubber, small symbol relief and Fresnel rings. Colours, gloss, groove spacing, marking sizes and positions, fastener heads and details of the USB plug are visual estimates. The optical materials respond to the scene and do not simulate transmission, distortion, tracking or IR optics. No serial numbers or regional stickers were inferred. The concealed service catch, internal electronics, individual shield clips, earphones and controllers are outside the visible headset assembly.

## Interior, markings and cable

- **Nose and wear sensor.** Compared the [Dapper Tux interior](https://www.dappertux.com/post/playstation-vr2-hardware-review), [Android Central](https://www.androidcentral.com/ps-vr2-vs-psvr), [used-unit photo](https://assets.pawnamerica.com/ProductImages/23722046134/6f123674-9703-4674-8ddd-b77e8c18bec5.jpg), [Shacknews](https://www.shacknews.com/article/134266/playstation-vr2-psvr2-review-score) and [Digital Baka close-up](https://digital-baka.up.seesaa.net/image/s-watermarked-DSC04427-5b69a.jpg). Two layers of thin flexible leaves meet the shield. The centre slit remains open. The glossy horizontal window sits inside the eye bed. Its roughly 11 × 9 mm opening and 0.35–0.61 mm inset are visual estimates.
- **Markings.** Outlines based on [Sony France](https://www.sony.fr/presscentre/category/a-propos-de-sony) and [Sony Norway](https://www.sony.no/presscentre/contacts) press imagery. Scaled uniformly, then projected onto the housing. The centre SONY mark spans 13.65 × 2.38 mm and the two side PlayStation symbols span 13.6 × 10.49 mm before projection. Exported triangles were checked for unintended bridges between letters.
- **Earpiece sockets.** The three sides curve inward.
- **Light and cable.** An achromatic falloff mask modulates emission across the visor. This approximates diffusion through plastic. The lead-free view keeps the flex and a recessed termination in the relief. It is a cable-free geometry variant, not a wireless product configuration.

## Twin exhaust

Sony’s [teardown](https://www.youtube.com/watch?v=NYhngu66Ccc) and [iFixit stills](https://www.ifixit.com/Teardown/Sony%27s%2BPlayStation%2BVR2%2BTeardown/158170) show the [assembled duct](https://guide-images.cdn.ifixit.com/igi/ID2oLC3Cl4BpawBH.medium), [two outlet faces](https://guide-images.cdn.ifixit.com/igi/iDCGiT2eOmpPM2xB.medium) and [detached duct](https://guide-images.cdn.ifixit.com/igi/hmfrGnpuUYxfaCYv.medium). Five separators make six passages per side. Compare figures 5 and 1 of [Sony USD1016808S1](https://patentimages.storage.googleapis.com/57/53/71/b3aa8640d743b7/USD1016808.pdf). The tips are visible low in the opening. The upper view reveals more of each rib.

The drawing is undimensioned. In the front-view crop the ribs were spaced about 15 pixels apart across a roughly 790-pixel housing. Scaling the housing to the manual’s approximate 212 mm gives about 4 mm per pitch. The outlet spans roughly 20–22 mm at its lower edge. This scaling is an estimate. The curved lip, depth in perspective and line weight limit precision.

**Actual exported model dimensions** in millimetres. Each row samples one of the five rib centre planes on either side. The visible amount is the vertical difference between the rib crest and the top of the white lip when projected straight ahead.

| Rib | Distance from centre | Clear lip gap | Rib above white lip |
|---|---:|---:|---:|
| 1 | 38.22 | 4.25 | 1.06 |
| 2 | 42.16 | 4.08 | 0.98 |
| 3 | 46.10 | 3.86 | 0.89 |
| 4 | 50.04 | 3.57 | 0.80 |
| 5 | 53.98 | 3.19 | 0.71 |

Each 0.67 mm-thick separator has a rounded crown, then extends downward. The concealed return sweeps about 6.6 mm inward and 9 mm below the shell edge. These are modelling choices. The true wall thickness, hidden sweep, radius and depth were unavailable. The visible duct terminates in a shadowed floor. The concealed fan and PCB are omitted.

## USB-C plug

[USB-IF Type-C Cable and Connector Specification, release 2.0, figure 3-3, pages 46–48](https://www.usb.org/sites/default/files/USB%20Type-C%20Spec%20R2.0%20-%20August%202019_0.pdf#page=46). The end uses the 8.25 × 2.40 mm nominal plug shell, with 6.65 mm exposed and a 0.10 mm chamfer. The overmould spans 12.25 × 6.42 mm. The plug has a dark open insert and 22 contact representations on 0.50 mm pitch. This is a visual reconstruction of a full-featured plug. Sony-specific contact population, overmould dimensions, finishes and hidden construction remain unverified. No electrical functionality or compliance certification.

## R3.1 verification record (historical)

The checks below are from the model generation and validation records. They are software and visual checks, not physical measurements.

- Blender 4.3.2, GLB 2.0, 196 nodes, 172 meshes, 22 materials, 245,464 triangles, 138,265 exported vertices. Wired variant has 204 nodes, 179 meshes, 24 materials, 274,956 triangles and 153,737 vertices. Both have five embedded PNGs, three 512², one 1024² and one 512 × 256. No external buffer or image URIs. The only extension used is KHR_materials_emissive_strength.
- Verified the ten rib meshes have closed edges after welding coincident UV splits.
- Parsed the binary header, buffer views, accessors, indices and animation channels. All accessor values finite, indices in range, normals unit length within 0.001. No zero-area triangles or triangles with an opposing mean vertex normal were detected.
- Reimported each file into an empty Blender scene. Set resting press translations from the first press keys. Replayed all eight clips. Lens separation agreed with the 59–72 mm sweep within 0.001 mm at 61 samples. All four press clips reached their authored depth and returned. The emitter has one material user. Release and ear-holder finishes are independently editable.
- Sampled mesh intersections against button surrounds, lens shield, nose leaves, sensor, dial openings and the brow while moving. Moving-pair tests were limited to selected parts. The R03.1 atlas listed all 258 intersecting mesh pairs in the static model, including joined surfaces and overlapping seats. The fixed rails intentionally enter the solid rear liner. These tests are sampled visual checks, not a collision guarantee, a watertightness test or a manufacturing fit analysis.
- Inspected reimported renders from orthogonal and oblique views. Studio lights and image denoising are external to the runtime asset. The GLBs are 8.44 MB and 8.99 MB respectively. Frame rate depends on the viewer, GPU and shading. No rendering performance benchmark was recorded.

All 19 shared visor and LED boundary points agreed within 0.00002 mm in the exported mesh. The base UVs matched. Maximum absolute difference per normal component was 0.00011. White, red, blue and disabled emission were inspected. Blue was a colour test, not a documented hardware LED state.

Both pairs of fixed silicone leaves overlap the bellows along their seats. At the top of the slit the outer leaves share a small root region about 1.3 mm high. The individual panels do not deform with a wearer’s face. The narrow slit below the root is intentional.
