"""Assemble about/work/contact pages from index.html's shared header + footer.
Run:  python _src/build.py   (from the project root)"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
idx = (root / "index.html").read_text(encoding="utf8")
head = idx.split("<body", 1)[0]
chrome = re.search(r"<!--#include shared-chrome-->.*?<!--/include shared-chrome-->", idx, re.S).group(0)
footer = re.search(r"<!--#include footer-->.*?<!--/include footer-->", idx, re.S).group(0)
slim = re.search(r'<div class="footer__bottom">.*?</div>\s*</div>\s*</div>', footer, re.S).group(0)
scripts = idx[idx.index("  <script src=\"https://cdnjs"):]

pages = {
  "about":   ("About",   "About • Md. Fuad Hossain Saad", footer),
  "work":    ("Work",    "Work • Md. Fuad Hossain Saad", footer),
  "cv":      ("Resume",  "Resume • Md. Fuad Hossain Saad", footer),
  "404":     ("404",     "Not found • Md. Fuad Hossain Saad", f'<footer class="footer footer--slim">\n    {slim}\n  </footer>'),
  "contact": ("Contact", "Contact • Md. Fuad Hossain Saad", f'<footer class="footer footer--slim">\n    {slim}\n  </footer>'),
}
for name, (label, title, foot) in pages.items():
    body = (root / "_src" / f"{name}.body.html").read_text(encoding="utf8")
    h = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", head)
    html = f'{h}<body data-page="{label}">\n\n  {chrome}\n\n{body}\n  {foot}\n\n{scripts}'
    if name == "404":  # served at any URL depth, so use root-absolute paths
        for attr in ('href="', 'src="'):
            html = html.replace(attr + "assets/", attr + "/assets/")
            for pg in ("index", "work", "about", "cv", "contact"):
                html = html.replace(f'{attr}{pg}.html', f'{attr}/{pg}.html')
    (root / f"{name}.html").write_text(html, encoding="utf8")
    print("built", name)
