"""Refresh the packed label and native notes from disk. Run on a working copy of v3.2."""

from pathlib import Path

import bpy

root = Path(__file__).resolve().parents[1]
blend = root / "Model" / "PSVR2-v3.2.blend"
assert Path(bpy.data.filepath).resolve() == blend.resolve()
old = bpy.data.images["Label.png"]
img = bpy.data.images.load(
    str(root / "Label" / "Label.png"), check_existing=False
)
assert tuple(img.size) == (2048, 2048)
img.pack()
old.user_remap(img)
bpy.data.images.remove(old)
img.name = "Label.png"
img.filepath = "//../Label/Label.png"
for text in bpy.data.texts:
    if text.name.startswith("PSVR2-v3.2"):
        text.clear()
        text.write((root / "Model" / text.name).read_text())
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(blend), compress=True)
