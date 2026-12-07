"""Procedurally generates the velvet / satin / paper textures used by the invitation.
Run: python3 scripts/make_textures.py  (outputs to src/assets/textures)"""
import numpy as np
from PIL import Image, ImageFilter
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "textures")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(23122026)


def smooth_noise(h, w, scale, octaves=4):
    acc = np.zeros((h, w))
    amp, total = 1.0, 0.0
    for o in range(octaves):
        s = max(2, int(scale / (2 ** o)))
        small = rng.random((h // s + 2, w // s + 2))
        img = Image.fromarray((small * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        acc += np.asarray(img, dtype=float) / 255 * amp
        total += amp
        amp *= 0.5
    return acc / total


def save(arr, name, q=82):
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    img.save(os.path.join(OUT, name), quality=q, method=6)


# 1. Velvet curtain (vertical folds)
def curtain(w=900, h=1600):
    x = np.linspace(0, 1, w)
    folds = np.zeros(w)
    pos, k = 0.0, 0
    # irregular fold widths
    while pos < 1.05:
        width = rng.uniform(0.06, 0.12)
        seg = (x >= pos) & (x < pos + width)
        t = (x[seg] - pos) / width
        folds[seg] = np.sin(t * np.pi) ** rng.uniform(0.7, 1.6) * rng.uniform(0.75, 1.0)
        pos += width
        k += 1
    folds = np.convolve(folds, np.ones(9) / 9, mode="same")
    shade = np.tile(folds, (h, 1))
    # slight sway along height
    sway = smooth_noise(h, w, 400, 2)
    shade = shade * (0.82 + 0.3 * sway)
    vert = np.linspace(1.0, 0.7, h)[:, None]
    shade *= vert
    grain = rng.normal(0, 1, (h, w)) * 0.035
    v = np.clip(shade + grain, 0, 1.25)
    r = 20 + 210 * v ** 1.15
    g = 2 + 22 * v ** 2.2
    b = 8 + 26 * v ** 1.8
    save(np.dstack([r, g, b]), "curtain.webp")


# 2. Satin silk with long flowing folds (letter background)
def satin(w=1000, h=1600):
    yy, xx = np.mgrid[0:h, 0:w] / max(w, h)
    warp1 = smooth_noise(h, w, 900, 2)
    warp2 = smooth_noise(h, w, 600, 2)
    u = xx * 0.8 + yy * 0.6 + warp1 * 0.55
    v2 = -xx * 0.5 + yy * 0.9 + warp2 * 0.4
    f = 0.65 * np.sin(u * np.pi * 2 * 2.2) + 0.35 * np.sin(v2 * np.pi * 2 * 1.3 + 1.7)
    f = (f - f.min()) / (f.max() - f.min())
    spec = np.clip((f - 0.72) / 0.28, 0, 1) ** 2.2
    v = 0.08 + 0.62 * f ** 1.6 + 0.55 * spec
    grain = rng.normal(0, 1, (h, w)) * 0.01
    v = np.clip(v + grain, 0, 1.4)
    r = 18 + 175 * v
    g = 1 + 12 * v + 30 * spec
    b = 6 + 18 * v + 22 * spec
    img = Image.fromarray(np.clip(np.dstack([r, g, b]), 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    img.save(os.path.join(OUT, "satin.webp"), quality=80, method=6)


# 3. Ivory paper (subtle fibres)
def paper(w=700, h=1000):
    n = smooth_noise(h, w, 80, 5)
    fib = rng.normal(0, 1, (h, w))
    fib = np.asarray(Image.fromarray(((fib + 3) * 40).clip(0, 255).astype(np.uint8))
                     .filter(ImageFilter.GaussianBlur(0.6)), dtype=float) / 255
    v = 0.9 + 0.06 * n + 0.04 * fib
    yy, xx = np.mgrid[0:h, 0:w]
    vig = 1 - 0.07 * (((xx / w - 0.5) ** 2 + (yy / h - 0.5) ** 2) * 3)
    v *= vig
    r = 252 * v
    g = 244 * v
    b = 226 * v
    save(np.dstack([r, g, b]), "paper.webp", 84)


# 4. Fine velvet grain tile (overlay for burgundy sections), seamless via wrap blur
def velvet_tile(s=512):
    n = rng.normal(0, 1, (s, s))
    big = np.tile(n, (3, 3))
    img = Image.fromarray(((big + 3) * 40).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))
    a = np.asarray(img, dtype=float)[s:2 * s, s:2 * s] / 255
    a = (a - a.mean()) / a.std()
    v = 0.5 + 0.12 * a
    r = 70 + 70 * v
    g = 4 + 10 * v
    b = 14 + 16 * v
    save(np.dstack([r, g, b]), "velvet.webp", 78)


curtain()
satin()
paper()
velvet_tile()
print("textures written to", os.path.abspath(OUT))
