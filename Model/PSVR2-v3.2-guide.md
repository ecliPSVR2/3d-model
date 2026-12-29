# PS VR2 · Model guide

## Load and frame

[PSVR2-v3.2.glb](PSVR2-v3.2.glb) omits the long cable and USB-C end. The proprietary plug, short flex, connector marks and rear strain relief remain. [PSVR2-v3.2-wired.glb](PSVR2-v3.2-wired.glb) adds the lead. The contact rows use `USB.Terminals` and `Connector.Contact`. Both glTF 2.0 files contain eight animation clips, four embedded normal maps, one emission mask and a separate RGBA label. Provide scene lighting and an environment for the glass. All buffers are internal. No decoder or device access is required.

One unit is **one metre**. Orbit around `PSVR2` at (0, 0, 0), near the centre of the short-band housing envelope. In the right-handed GLB, +Y is up, +Z points out of the visor, and +X is **wearer left**. L and R always refer to the wearer. For a frontal view put the camera on +Z. Start with a 0.39 m horizontal field at the target. For the wired model, exclude `Cable_Coil` from auto-framing and hide that subtree to match the primary model. Keep `Tether`, `Bridge.Plug` and `Bridge.Flex` visible.

In Blender 4.3 the same axes are +Z up, −Y forward and +X wearer left. Convert a Blender vector (x, y, z) to GLB (x, z, −y). In [PSVR2-v3.2.blend](PSVR2-v3.2.blend), enable both viewport and render visibility on the **Optional USB lead** collection to restore the cable. The source has packed maps, separate meshes and muted NLA tracks for a neutral opening pose. Enable only the track being tested. Enable all three Adjust_IPD tracks together.

## R3.2 assembly changes

- `ScopeSlide` → `Label.Left` → `Identity.Ink` uses only `TEXCOORD_0`. It shares the eye-bed origin, follows the scope and has no separate motion. Projection centre in GLB metres is (+0.0875, −0.0293, +0.0512). The 33.6 mm field follows clipped eye-bed triangles. A 0.045 mm rendering offset prevents coincident faces. The substrate remains `EyeBox.Bed` with `Chassis.Graphite`. Keep camera near/far planes close to the product for depth precision.
- Use [the offline editor](../Label/index.html) and [runtime API](../Label/README.md) for a live serial, QR and origin line. Set the base-colour texture to sRGB with straight alpha. Preserve UV orientation. The [default PNG](../Label/Label.png) is embedded in all three assets. Hiding this node restores the unprinted finish. Blender users can replace the PNG and run `blender -b Model/PSVR2-v3.2.blend --python-exit-code 1 -P Label/refresh.py` from the project root on a working copy. This overwrites the blend.
- `EarphoneAnchor` on wearer right has `Anchor.Wall` and `Anchor.Shadow`. The cylindrical opening receives the earphone fastener. `Jack_3mm5` on wearer left has `Jack.Bezel` and `Jack.Shadow`. The two former Port.Base meshes are retired. Both seats are cut into `Band.Inlay`. `Cable.StrainRelief` follows `Tether` in both versions.
- The [atlas](../Atlas/PSVR2-R03-2-Atlas.pdf) retains stable drawing numbers. Use node names across files, as unwired indices differ. `Crosswalk.csv` in the measurement archive maps the old wired IDs.

## Upper exhaust

All vent meshes are fixed children of `ScopeSlide`. The two outlets are `Vent.Duct_L` and `Vent.Duct_R`. Each has five dividers named `Vent.Rib_L1` through `Vent.Rib_L5` and `Vent.Rib_R1` through `Vent.Rib_R5`, numbered from the centre out. Sidewalls and curved edges use the `Vent.Cheek_`, `Vent.Return_` and `Vent.Trim_` prefixes. `Vent.Throat` and `Vent.Wordmark` form the central portion.

For highlighting, select the meshes by name. Their materials are shared across the headset. In Blender, the Studio collection includes six detail cameras. The main camera remains active.

## Mechanisms

Coordinates below are **local to each parent**, in metres, rounded. All control pivots have identity rest rotation and unit scale. Preserve rest transforms when writing a single channel. Each button pivot is on its cap, each dial pivot on its axle, each lens pivot at its optical centre in the bezel plane. Translations are relative to rest.

| Node · parent | Rest pivot (x, y, z) | Clip | Motion in GLB axes |
|---|---|---|---|
| `ScopeSlide` · PSVR2 | 0, .022, .074 | Extend_Scope | +14 mm on Z |
| `BandSlide` · PSVR2 | 0, −.030, −.128 | Extend_Band | +9 mm along (0, −.423, −.906) |
| `Button_Scope` · ScopeSlide | −.078464, −.006954, .010329 | Press_Scope | 1.00 mm along (.435, −.897, .079) |
| `Button_Power` · ScopeSlide | 0, −.099520, .028498 | Press_Power | .50 mm along (0, 1, .024) |
| `Button_Function` · ScopeSlide | −.031497, −.099959, .023688 | Press_Function | .55 mm along (.069, .997, .016) |
| `Button_Release` · BandSlide | 0, −.003694, −.007921 | Press_Release | 1.05 mm along (0, .423, .906) |
| `Dial_Tension` · BandSlide | 0, 0, 0 | Tighten | −60° about (0, −.423, −.906), clockwise from behind |
| `Dial_IPD` · ScopeSlide | .081144, −.021966, .007514 | Adjust_IPD | −66° to +77° about X |
| `Lens_L`, `Lens_R` · ScopeSlide | ±.0325, −.049, −.004 | Adjust_IPD | Opposed translation on X, 59–72 mm centre spacing |

At 30 fps every clip starts at frame 1 (0.0333 s). Press clips reach full depression at frame 5, hold through 9 and return at 14. Both extensions end at frame 31, Tighten at 25 and Adjust_IPD at 61. Some loaders rebase the first key to zero. Sample between the actual first and last key times, with looping disabled. The IPD clip starts narrow. The unanimated rest pose is **65 mm**.

For direct control, set `Lens_L.position.x = d / 2000` and `Lens_R.position.x = -d / 2000`, where `d` is IPD in mm. Preserve y and z. Alternatively sample Adjust_IPD with fraction `(d - 59) / 13` clamped to [0, 1]. Avoid concurrent clip and direct writes to the same transform. Hold the scope or release button while sliding its assembly. Fit locks and the tension dial are separately addressable.

The translations, depths and angles are authored estimates. The reported IPD span is a working range. Wheel sign, gearing, travel stops, button strokes and timing have no factory calibration here.

## Signals and picking

- `StatusLED` → `Diffuser` uses **Status.Emitter** only. Supply linear RGB. For white use (1,1,1), for standby red use (1,0,0), and for dark set emission to zero. Set emissive strength to suit exposure. Its authored white strength is 2.4 via KHR_materials_emissive_strength. Keep the original base colour, normals and roughness. The patch is part of the continuous visor surface. Leave the mesh visible even when dark. Keep its sRGB emission mask on `TEXCOORD_1` and the linear normal texture on `TEXCOORD_0`. Multiply the mask by the colour of the light. No bloom pass is required. In Three.js, for example, use `material.emissive.setRGB(1, 0, 0)` and `material.emissiveIntensity = 5` for vivid red, then set the intensity to 0 for off. Intensity is exposure-dependent.
- Use `Control.Power`, `Control.Function`, `Control.Scope`, `Control.Release`, `Control.Tension` and `Control.IPD` for independent feedback. Clone materials per headset instance if your loader shares them.
- Pick descendants of `Camera_Upper_L`, `Camera_Upper_R`, `Camera_Lower_L` or `Camera_Lower_R`. Their origins lie at the shell apertures. Use an outline or clone the selected glass material before tinting. The four assemblies share optical finishes.
- `Halo` holds the fixed brow and rails. `WearSensor` and `Microphone` belong to ScopeSlide. `EarpieceHolder_L`, `EarpieceHolder_R`, `Jack_3mm5`, `EarphoneAnchor` and `Tether` belong to BandSlide. The optional earbuds are absent so the sockets remain visible.

The asset is a visual assembly. Rail ends overlap the receiving liner inside the rear housing. In the wired version the cable moves rigidly with the rear assembly. It has no gravity or collision simulation. See [references and validation](PSVR2-v3.2-references.md).

For re-export from Blender, verify the unanimated local transforms of all four buttons against their first press keys. Blender’s NLA exporter can carry a parent slide offset into a child’s default translation. The supplied GLBs were checked against this condition.
