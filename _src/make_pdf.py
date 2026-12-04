"""Make assets/Md_Fuad_Hossain_Saad_CV.pdf from cv.html (A4, using the page's print styles).

Run from the project root while a local server is running:
    python -m http.server 5500          (in another terminal)
    python _src/make_pdf.py
The links in the PDF stay clickable.
"""
import os, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "Md_Fuad_Hossain_Saad_CV.pdf")
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:5500/cv.html"
CHROME = next((p for p in [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
] if os.path.exists(p)), None)
if not CHROME:
    sys.exit("Chrome/Edge not found")

profile = os.path.join(tempfile.gettempdir(), "render-chrome-profile")
subprocess.run([CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={profile}", "--no-pdf-header-footer",
                "--virtual-time-budget=8000", "--run-all-compositor-stages-before-draw",
                f"--print-to-pdf={OUT}", URL], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
print("PDF ->", os.path.relpath(OUT, ROOT), os.path.getsize(OUT) // 1024, "KB")
