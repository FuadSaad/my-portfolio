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

SITE = "https://md-fuad-hossain-saad.vercel.app/"
slim_footer = f'<footer class="footer footer--slim">\n    {slim}\n  </footer>'
# label, <title>, meta description, footer — every page gets its own title, description and canonical URL
pages = {
  "about":   ("About", "About Fuad Hossain Saad — Software Developer & AI/ML Researcher",
              "About Fuad Hossain Saad (Md. Fuad Hossain Saad): CSE graduate of Daffodil International University and software developer at Mariners Group, Dhaka. Services, experience, skills and research.", footer),
  "work":    ("Work", "Work by Fuad Hossain Saad — ERP, CRM, Websites & Mobile Apps",
              "Projects by Fuad Hossain Saad: BridgeOne ERP, CRM and POS, business websites, Flutter and React Native apps on Google Play, and academic AI projects.", footer),
  "cv":      ("Resume", "Fuad Hossain Saad — Resume / CV",
              "Resume of Md. Fuad Hossain Saad, software developer and AI/ML researcher in Dhaka, Bangladesh: experience, education, skills, publications and projects.", footer),
  "contact": ("Contact", "Contact Fuad Hossain Saad — Hire a Software Developer in Dhaka",
              "Get in touch with Fuad Hossain Saad for ERP, CRM, web or mobile app projects. Email contactwithfuad@gmail.com or send a message.", slim_footer),
  "404":     ("404", "Page not found — Fuad Hossain Saad",
              "This page doesn’t exist. Go back to Fuad Hossain Saad’s portfolio.", slim_footer),
}

def set_meta(h, name, title, desc):
    url = SITE + f"{name}.html"
    esc = lambda s: s.replace("&", "&amp;").replace('"', "&quot;")
    t, d = esc(title), esc(desc)
    h = re.sub(r"<title>.*?</title>", f"<title>{t}</title>", h)
    h = re.sub(r'(<meta name="description" content=")[^"]*', rf"\g<1>{d}", h)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*', rf"\g<1>{d}", h)
    h = re.sub(r'(<meta name="twitter:description" content=")[^"]*', rf"\g<1>{d}", h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', rf"\g<1>{t}", h)
    h = re.sub(r'(<meta name="twitter:title" content=")[^"]*', rf"\g<1>{t}", h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', rf"\g<1>{url}", h)
    h = re.sub(r'(<link rel="canonical" href=")[^"]*', rf"\g<1>{url}", h)
    h = h.replace('<meta property="og:type" content="profile" />', '<meta property="og:type" content="website" />')
    if name == "404":   # keep the error page out of search results
        h = h.replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"')
        h = re.sub(r'\s*<link rel="canonical"[^>]*>', "", h)
    return h

for name, (label, title, desc, foot) in pages.items():
    body = (root / "_src" / f"{name}.body.html").read_text(encoding="utf8")
    h = set_meta(head, name, title, desc)
    html = f'{h}<body data-page="{label}">\n\n  {chrome}\n\n{body}\n  {foot}\n\n{scripts}'
    if name == "404":  # served at any URL depth, so use root-absolute paths
        for attr in ('href="', 'src="'):
            html = html.replace(attr + "assets/", attr + "/assets/")
            for pg in ("index", "work", "about", "cv", "contact"):
                html = html.replace(f'{attr}{pg}.html', f'{attr}/{pg}.html')
    (root / f"{name}.html").write_text(html, encoding="utf8")
    print("built", name)
