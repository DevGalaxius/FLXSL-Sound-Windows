from PIL import Image, ImageDraw, ImageFont
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "res")
S = 512
img = Image.new("RGBA", (S, S), (0, 0, 0, 255))
d = ImageDraw.Draw(img)

# corner dots
for (x, y) in [(34, 34), (S - 34, 34), (34, S - 34), (S - 34, S - 34)]:
    r = 4
    color = (255, 43, 43, 255) if (x, y) == (S - 34, S - 34) else (244, 242, 238, 235)
    d.ellipse([x - r, y - r, x + r, y + r], fill=color)

# thin frame
d.rectangle([62, 62, S - 62, S - 62], outline=(244, 242, 238, 46), width=2)

# F mark, drawn as polygon so it needs no font
left, top, w = 176, 136, 52
bars = [
    (left, top, left + w, top + 58),                       # top bar
    (left, top, left + 148, top + 58),
    (left, top + 92, left + 128, top + 150),
    (left, top + 150, left + w, top + 150),
    (left, top + 150, left + w, top + 300),
]
# simple glyph: vertical stem + two arms
d.rectangle([left, top, left + w, top + 300], fill=(244, 242, 238, 255))
d.rectangle([left + w, top, left + 168, top + 52], fill=(244, 242, 238, 255))
d.rectangle([left + w, top + 108, left + 150, top + 160], fill=(244, 242, 238, 255))

# accent underline
d.rectangle([left, top + 322, left + 120, top + 330], fill=(255, 43, 43, 255))

sizes = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}
for folder, px in sizes.items():
    path = os.path.join(OUT, folder)
    os.makedirs(path, exist_ok=True)
    img.resize((px, px), Image.LANCZOS).save(os.path.join(path, "ic_launcher.png"))

img.save(os.path.join(os.path.dirname(__file__), "..", "icon-512.png"))
print("icons ok")
