"""Make light copies of the project screenshots for places that show them small
(Home bento cards, slide rows, inline pills, research previews).
Run:  python _src/make_small.py   (needs Pillow)  -> assets/img/sm/<name>.webp
Phone screenshots (tall) become 400 px wide, everything else 720 px wide."""
import pathlib
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
src, out = root / "assets" / "img" / "work", root / "assets" / "img" / "sm"
out.mkdir(exist_ok=True)
for f in sorted(src.glob("*.webp")):
    im = Image.open(f)
    w, h = im.size
    target = 400 if h > w else 720
    if w > target:
        im = im.resize((target, round(h * target / w)), Image.LANCZOS)
    dst = out / f.name
    im.save(dst, "WEBP", quality=80, method=6)
    print(f"{f.name:24} {f.stat().st_size // 1024:4} KB -> {dst.stat().st_size // 1024:3} KB")
