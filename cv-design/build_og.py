#!/usr/bin/env python3
"""Open Graph preview card for /design/ — design/img/og-design.jpg (1200x630)."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "design", "img")
W, H = 1200, 630
BG, INK, BRAND = (251, 250, 247), (14, 14, 18), (98, 104, 250)

def font(sz, bold=True):
    for p in ["/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
              "/System/Library/Fonts/Helvetica.ttc"]:
        if os.path.exists(p):
            try: return ImageFont.truetype(p, sz)
            except Exception: pass
    return ImageFont.load_default()

c = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(c)

# brand band on the right holding tilted artwork
tiles = [("retail-01", 1.0), ("desain101-01", .8), ("editorial-02", .5625), ("festive-05", 1.0)]
x = 655
for i, (base, ratio) in enumerate(tiles):
    im = Image.open(os.path.join(IMG, base + "-540.webp")).convert("RGB")
    th = 300 if i % 2 == 0 else 350
    tw = int(th * ratio)
    im = im.resize((tw, th), Image.LANCZOS)
    card = Image.new("RGB", (tw + 8, th + 8), (255, 255, 255))
    card.paste(im, (4, 4))
    card = card.rotate(-5 + i * 3.4, expand=True, resample=Image.BICUBIC, fillcolor=BG)
    c.paste(card, (x, 90 + (40 if i % 2 else 0)))
    x += tw - 36

# text block
d.rectangle([0, 0, 14, H], fill=BRAND)
d.text((72, 118), "AWARD-WINNING", font=font(23), fill=BRAND)
d.text((72, 168), "Juannico", font=font(76), fill=INK)
d.text((72, 252), "Al Qodir", font=font(76), fill=INK)
d.text((72, 372), "Graphic Designer", font=font(33), fill=INK)
d.text((72, 414), "Social Media Designer", font=font(33), fill=BRAND)
d.text((72, 486), "Instagram posts  ·  Stories  ·  Carousels", font=font(22, False), fill=(107, 108, 119))
d.text((72, 520), "jecejuan.github.io/design", font=font(22), fill=(107, 108, 119))

c.save(os.path.join(IMG, "og-design.jpg"), quality=88, optimize=True)
print("og-design.jpg", c.size)
