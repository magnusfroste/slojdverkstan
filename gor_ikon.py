#!/usr/bin/env python3
"""gor_ikon.py – ikoner och og-bild för Slöjdverkstan.
Motivet är en hammare mot en bräda, ur spelet – ingen bokstav."""
import os
from PIL import Image, ImageDraw, ImageFont

TRA = (138, 90, 43, 255)
MORK = (93, 58, 26, 255)
CREME = (253, 248, 236, 255)
GULD = (232, 181, 58, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=TRA)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=TRA)
    k = S * safe
    m = (S - k) / 2
    # hammarskaft, diagonalt
    d.line([(m + k * 0.30, m + k * 0.80), (m + k * 0.64, m + k * 0.40)],
           fill=CREME, width=int(k * 0.12))
    # hammarhuvud
    d.rounded_rectangle([m + k * 0.50, m + k * 0.20, m + k * 0.86, m + k * 0.40],
                        radius=int(k * 0.05), fill=CREME)
    # spikhuvud vid skaftets ände
    d.ellipse([m + k * 0.22, m + k * 0.72, m + k * 0.34, m + k * 0.80], fill=GULD)
    # brädkant nederst
    d.rectangle([m + k * 0.14, m + k * 0.84, m + k * 0.88, m + k * 0.90], fill=MORK)
    return im.resize((size, size), Image.LANCZOS)


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (247, 242, 230))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 14], fill=TRA)
    big = icon(260)
    im.paste(big, (110, 185), big)
    try:
        fb = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 84)
        fs = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 40)
    except OSError:
        fb = fs = ImageFont.load_default()
    d.text((440, 235), "Slöjdverkstan", font=fb, fill=MORK)
    d.text((444, 345), "Verktyg, material och håller", font=fs, fill=(74, 68, 60))
    d.text((444, 400), "Slöjd åk 4–6 · 15 uppgifter", font=fs, fill=(107, 100, 85))
    im.save(os.path.join(UT, "og.png"))


def main():
    icon(512).save(os.path.join(UT, "icon-512.png"))
    icon(192).save(os.path.join(UT, "icon-192.png"))
    icon(512, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True, safe=0.88).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    og()
    print("ikoner och og.png skrivna")


if __name__ == "__main__":
    main()
