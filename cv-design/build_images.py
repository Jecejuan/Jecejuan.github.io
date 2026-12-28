#!/usr/bin/env python3
"""Make optimised WebP copies of selected PORTO VISTA artwork for /design/.
Originals are never touched. Run from the repo root:  python3 cv-design/build_images.py
"""
import os, json, subprocess, sys
from PIL import Image

SRC = os.path.expanduser("~/Documents/JECE STD/PORTO VISTA")
P101 = os.path.expanduser("~/Documents/JECE STD/PERSONAL PROJECT/jecejuan")
# Own-brand concept projects (LUMEA, DONATIN). Move this folder somewhere
# permanent and update the path here if Downloads gets cleared.
BRANDS = os.path.expanduser("~/Downloads/DUMMY")
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "design", "img")

FOLDER = {
    "SQ": os.path.join(SRC, "Instagram Post 1080x1080 px"),
    "VT": os.path.join(SRC, "Instagram Post Vertical 1080x1350 px"),
    "ST": os.path.join(SRC, "Instagram Story 1080x1920 px"),
}

def src_path(ref):
    code, n = ref.split("-")
    if code == "P101":
        return os.path.join(P101, f"OKTOBER {n}.png")
    if code == "BR":
        return os.path.join(BRANDS, f"file{n}.png")
    return os.path.join(FOLDER[code], f"File {n}.jpeg")

# slug -> list of source refs, in display order
SELECTION = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "selection.json")))

def webp(src, dst, width, q):
    im = Image.open(src).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    tmp = dst + ".png"
    im.save(tmp)
    subprocess.run(["cwebp", "-quiet", "-q", str(q), tmp, "-o", dst], check=True)
    os.remove(tmp)
    return im.size

def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = {}
    for slug, refs in SELECTION.items():
        items = []
        for i, ref in enumerate(refs, 1):
            sp = src_path(ref)
            if not os.path.exists(sp):
                print("MISSING", sp); sys.exit(1)
            base = f"{slug}-{i:02d}"
            w, h = webp(sp, os.path.join(OUT, base + "-1080.webp"), 1080, 82)
            webp(sp, os.path.join(OUT, base + "-540.webp"), 540, 78)
            items.append({"base": base, "w": w, "h": h})
            print(base, f"{w}x{h}")
        manifest[slug] = items
    json.dump(manifest, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "image-manifest.json"), "w"), indent=1)
    print("done:", sum(len(v) for v in manifest.values()), "artworks")

if __name__ == "__main__":
    main()
