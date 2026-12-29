> [!WARNING]
> The model, technical atlas, and even this README were generated entirely by AI. The reconstruction was checked briefly by eye, but its physical dimensions have not been verified. This is a best-effort approximation, errors in the geometry and measurements should be expected.

# PlayStation VR2 (CFI-ZVR1)

A textured 3D reconstruction of Sony's PlayStation VR2 headset, including its housing, headband, light shield, lenses, tracking cameras, controls and cable. The accompanying dimensional atlas documents the model down to its individual components.

*v3.2 and R03.2 are internal revision names chosen during generation. They identify this reconstruction only.*

![Three-quarter front view of the PlayStation VR2 model](Model/Renders/overview.png)

## Project overview

| Project details | Specification |
| :--- | :--- |
| Research and modelling | GPT-6.3 Astra (OpenAI) |
| Post-processing | GPT-6.2 Astra (OpenAI) |
| Model formats | Blender, glTF 2.0 |
| Geometry (wired model) | 178 meshes, 288,945 triangles, 25 materials |
| Articulation | 8 animation clips |
| Technical atlas | 526 A2 sheets |
| Subassemblies | 33 |
| Axial profiles | 76 retained ring sets and 4 revised sections |
| CAD drawings | 216 DXFs |
| Measurement dataset | 25 CSV tables, 147,578 welded points within meshes and 436,229 edges |

## Model

The [Blender project](Model/PSVR2-v3.2.blend) contains the editable model. The two self-contained GLB files are available [with the long cable](Model/PSVR2-v3.2-wired.glb) and [without it](Model/PSVR2-v3.2.glb). The controls and adjustment mechanisms can be animated independently, and the status LED has a separate material. See the [model guide](Model/PSVR2-v3.2-guide.md) for dimensions, coordinates and animation controls.

![Front view of the PlayStation VR2 model](Model/Renders/front.png)

[More renders](Model/Renders/)

## Wearer-left label

Open the [label editor](Label/index.html) locally to generate a transparent PNG or repackage either GLB with a new serial and QR. The release uses a fictional serial. See [print variants and evidence](Label/README.md) for the English multi-market layout, the partly visible alternate layout and the unmarked fallback.

## Dimensional atlas

The atlas contains orthographic drawings, cross-sections and dimensions extracted from the model. The drawing index begins on sheet 39. See sheets 522–526 for the headphone fastener, stereo jack, strain relief and label. Seven component views were replaced in place. Earlier assembly views and marked historical sections retain R03.1 geometry. Use the current measurement tables and `Crosswalk.csv` for wired mesh IDs.

[![Preview of the dimensional atlas](Atlas/PSVR2-R03-2-Preview.jpg)](Atlas/PSVR2-R03-2-Atlas.pdf)

- [PDF atlas](Atlas/PSVR2-R03-2-Atlas.pdf)
- [DXF drawings](Atlas/PSVR2-R03-2-DXF.zip)
- [Measurement tables and data dictionary](Atlas/PSVR2-R03-2-Measurements.zip)

The [reference notes](Model/PSVR2-v3.2-references.md) document the sources used to reconstruct the headset, including Sony's published specifications, patent drawings, teardown footage and photographs. Measurements derived from the digital model should not be mistaken for production dimensions.

[SHA-256 checksums](SHA256SUMS.txt)

## License

The bundled JavaScript QR encoder has a separate [MIT notice](Label/README.md#third-party-encoder).

The original model, renders, documentation and measurement data are made available under the [Creative Commons Attribution 4.0 International license](LICENSE), to the extent that the repository publisher holds rights in those materials. When sharing the material or adaptations under the license, credit this project, link to the repository where practicable, include the license and indicate any changes. Where the material is not protected by copyright or similar rights, attribution is appreciated.

Sony and PlayStation names, logos and the underlying product design remain subject to the rights of their respective owners. The license grants no patent or trademark rights and does not grant permission to use Sony’s underlying product design or other third-party intellectual property.

This is an independent, unofficial reconstruction. Sony Group Corporation, Sony Interactive Entertainment and their affiliates have not authorised, endorsed or sponsored this project and are not responsible for its contents. The material is provided without warranty, subject to the terms and limitations in the license and applicable law.

---

<p align="center">
  <img src="https://raw.githubusercontent.com/ecliPSVR2/.github/refs/heads/main/corgi.gif" width="32" height="32" alt="" align="middle"/>
  <sub>@corgisolutions</sub>
</p>
