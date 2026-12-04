"""Render the HTML screens in this folder to WebP images in assets/img/work/.

Usage:  python _src/renders/render.py            (all screens)
        python _src/renders/render.py ondeen     (one screen)
Needs Google Chrome (or Edge) and Pillow.
"""
import os, subprocess, sys, tempfile
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "assets", "img", "work")

# name: (css width, css height, device scale)
SCREENS = {
    "biniyog-app": (390, 823, 2),
    "ondeen": (390, 823, 2),
    "healthscope-bd": (390, 823, 2),
    "eyhouse": (390, 823, 2),
    "diu-bus": (390, 823, 2),
    "pos": (1600, 1000, 1.25),
    "healthscope-web": (1600, 1000, 1.25),
    # hover previews for the "Selected research" rows on the home page
    "research-late": (640, 520, 2),
    "research-ecom": (640, 520, 2),
    "research-neurogat": (640, 520, 2),
}

CHROME = next((p for p in [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
] if os.path.exists(p)), None)


def render(name, w, h, scale):
    src = os.path.join(HERE, name + ".html")
    png = os.path.join(tempfile.gettempdir(), f"render-{name}.png")
    profile = os.path.join(tempfile.gettempdir(), "render-chrome-profile")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={profile}",
                    f"--window-size={w},{h}", f"--force-device-scale-factor={scale}", "--virtual-time-budget=6000",
                    f"--screenshot={png}", "file:///" + src.replace("\\", "/")], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
    img = Image.open(png).convert("RGB").crop((0, 0, round(w * scale), round(h * scale)))
    dest = os.path.join(OUT, name + ".webp")
    img.save(dest, "WEBP", quality=86, method=6)
    print(f"{name}: {img.size[0]}x{img.size[1]} -> {os.path.relpath(dest)}")


if __name__ == "__main__":
    if not CHROME:
        sys.exit("Chrome/Edge not found")
    names = sys.argv[1:] or list(SCREENS)
    for n in names:
        render(n, *SCREENS[n])
