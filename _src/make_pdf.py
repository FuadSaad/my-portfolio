"""Make the two resume PDFs (A4, clickable links):

  assets/Md_Fuad_Hossain_Saad_CV.pdf           ATS-friendly, detailed, one column  <- from _src/cv-ats.html
  assets/Md_Fuad_Hossain_Saad_CV_Designed.pdf  the designed version on the website  <- from cv.html

Run from the project root. The designed version needs the local server:
    python -m http.server 5500          (in another terminal)
    python _src/make_pdf.py
"""
import os, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = next((p for p in [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
] if os.path.exists(p)), None)
if not CHROME:
    sys.exit("Chrome/Edge not found")

JOBS = [
    ("file:///" + os.path.join(ROOT, "_src", "cv-ats.html").replace("\\", "/"), "Md_Fuad_Hossain_Saad_CV.pdf"),
    ("http://localhost:5500/cv.html", "Md_Fuad_Hossain_Saad_CV_Designed.pdf"),
]
profile = tempfile.mkdtemp(prefix="cv-pdf-")   # fresh profile each run, so no cached page or CSS is reused
for url, name in JOBS:
    out = os.path.join(ROOT, "assets", name)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={profile}", "--no-pdf-header-footer",
                    "--virtual-time-budget=8000", "--run-all-compositor-stages-before-draw",
                    f"--print-to-pdf={out}", url], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
    print("PDF ->", os.path.relpath(out, ROOT), os.path.getsize(out) // 1024, "KB")
