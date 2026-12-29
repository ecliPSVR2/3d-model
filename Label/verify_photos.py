"""Check the two original local JPEGs listed in README.md without logging identifiers.
Run python verify_photos.py tweakers.jpg gigazine.jpg
Requires numpy, scipy, opencv-python-headless and zxing-cpp. No network access.
"""

import re, sys
import cv2, numpy as np, zxingcpp
from scipy.ndimage import map_coordinates


def fit(name, box):
    adjust = np.array(box, dtype=float)
    orig = cv2.imread(name, 0).astype(float)

    def sample(b):
        H = cv2.getPerspectiveTransform(
            np.float32([[0, 0], [21, 0], [21, 21], [0, 21]]),
            b.reshape(4, 2).astype("f"),
        )
        coords = H @ np.vstack(
            ((np.indices((21, 21))[::-1].reshape((2, -1)) + 0.5), np.ones(441))
        )
        return map_coordinates(orig, (coords[:2] / coords[2])[::-1], order=1).reshape(
            21, 21
        )

    for delta in [0, -0.25, -0.5, 0.25, -0.75, -1.0, -0.35]:
        a = sample(adjust + np.array([[0, 0], [0, 0], [delta, delta], [0, 0]]))
        for sig in [0, 0.9, 1.3, 1.9, 3, 6, 12]:
            v = (a - cv2.GaussianBlur(a, (9, 9), sig)) if sig else a
            for lo in range(-27, 28):
                bits = v > np.mean(v) + lo
                # no known module repair
                rr = zxingcpp.read_barcode(
                    cv2.resize(
                        np.pad(
                            255 - 255 * bits.astype("uint8"), 4, constant_values=255
                        ),
                        (145, 145),
                        interpolation=0,
                    ),
                    formats=zxingcpp.BarcodeFormat.QRCode,
                    is_pure=True,
                )
                if rr:
                    if rr.ec_level == "M" and re.fullmatch(r"[A-Z0-9]{17}", rr.text):
                        print(
                            "QR v1 M, 17 characters. Class pattern",
                            "".join("0" if c.isdigit() else "A" for c in rr.text),
                        )
                        return
    raise ValueError("Check original JPEG, resolution and file order")


if __name__ == "__main__":
    fit(
        sys.argv[1],
        [
            (476.1307, 932.5565),
            (504.2076, 917.6168),
            (513.1198, 959.6705),
            (484.5909, 975.0230),
        ],
    )
    fit(
        sys.argv[2],
        [
            (16.2435, 356.3807),
            (40.4841, 350.8929),
            (40.6257, 386.2664),
            (16.3598, 391.9751),
        ],
    )
