"""Assemble the site's pages from index.html's shared header, menu, drawer and footer.
Run:  python _src/build.py   (from the project root)

Builds about/work/cv/contact/404 from _src/*.body.html, and one case-study page per
project in work/<id>.html from the data in assets/js/projects.js (needs Node.js)."""
import html as H, json, re, pathlib, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
idx = (root / "index.html").read_text(encoding="utf8")
head = idx.split("<body", 1)[0]
# the hero photo preload and the ProfilePage schema belong to the home page only
head = re.sub(r'\s*<link rel="preload"[^>]*data-home-only[^>]*>', "", head)
head = re.sub(r'\s*<script type="application/ld\+json" data-home-only>.*?</script>', "", head, flags=re.S)
chrome = re.search(r"<!--#include shared-chrome-->.*?<!--/include shared-chrome-->", idx, re.S).group(0)
footer = re.search(r"<!--#include footer-->.*?<!--/include footer-->", idx, re.S).group(0)
slim = re.search(r'<div class="footer__bottom">.*?</button>\s*</div>', footer, re.S).group(0)
scripts = idx[idx.index("  <script src=\"assets/vendor/gsap"):]

SITE = "https://md-fuad-hossain-saad.vercel.app/"
slim_footer = f'<footer class="footer footer--slim">\n    {slim}\n  </footer>'
# label, <title>, meta description, footer — every page gets its own title, description and canonical URL
pages = {
  "about":   ("About", "About Fuad Hossain Saad (FHS) — Software Developer & AI/ML Researcher",
              "About Fuad Hossain Saad (FHS, Md. Fuad Hossain Saad): CSE graduate of Daffodil International University and software developer at Mariners Group, Dhaka. Services, experience, skills and research.", footer),
  "work":    ("Work", "Work by Fuad Hossain Saad — ERP, CRM, Websites & Mobile Apps",
              "Projects by Fuad Hossain Saad: BridgeOne ERP, CRM and POS, business websites, Flutter and React Native apps on Google Play, and academic AI projects.", footer),
  "cv":      ("Resume", "Fuad Hossain Saad (FHS) — Resume / CV",
              "Resume of Md. Fuad Hossain Saad, software developer and AI/ML researcher in Dhaka, Bangladesh: experience, education, skills, publications and projects.", footer),
  "contact": ("Contact", "Contact Fuad Hossain Saad — Hire a Software Developer in Dhaka",
              "Get in touch with Fuad Hossain Saad for ERP, CRM, web or mobile app projects. Email contactwithfuad@gmail.com or send a message.", slim_footer),
  "404":     ("404", "Page not found — Fuad Hossain Saad",
              "This page doesn’t exist. Go back to Fuad Hossain Saad’s portfolio.", slim_footer),
}

def set_meta(h, path, title, desc, image=None, noindex=False):
    url = SITE + path
    esc = lambda s: s.replace("&", "&amp;").replace('"', "&quot;")
    t, d = esc(title), esc(desc)
    h = re.sub(r"<title>.*?</title>", f"<title>{t}</title>", h)
    for pat in (r'(<meta name="description" content=")[^"]*', r'(<meta property="og:description" content=")[^"]*', r'(<meta name="twitter:description" content=")[^"]*'):
        h = re.sub(pat, lambda m: m.group(1) + d, h)
    for pat in (r'(<meta property="og:title" content=")[^"]*', r'(<meta name="twitter:title" content=")[^"]*'):
        h = re.sub(pat, lambda m: m.group(1) + t, h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + url, h)
    h = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + url, h)
    if image:
        for pat in (r'(<meta property="og:image" content=")[^"]*', r'(<meta name="twitter:image" content=")[^"]*'):
            h = re.sub(pat, lambda m: m.group(1) + image, h)
    h = h.replace('<meta property="og:type" content="profile" />', '<meta property="og:type" content="website" />')
    if noindex:   # keep the page out of search results
        h = h.replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"')
        h = re.sub(r'\s*<link rel="canonical"[^>]*>', "", h)
    return h

def rooted(html):
    """Root-absolute links, for pages served from a sub-folder or any URL depth."""
    for attr in ('href="', 'src="'):
        html = html.replace(attr + "assets/", attr + "/assets/")
        for pg in ("index", "work", "about", "cv", "contact"):
            html = html.replace(f'{attr}{pg}.html', f'{attr}/{pg}.html')
    return html

for name, (label, title, desc, foot) in pages.items():
    body = (root / "_src" / f"{name}.body.html").read_text(encoding="utf8")
    h = set_meta(head, f"{name}.html", title, desc, noindex=(name == "404"))
    html = f'{h}<body data-page="{label}">\n\n  {chrome}\n\n{body}\n  {foot}\n\n{scripts}'
    if name == "404":
        html = rooted(html)
    (root / f"{name}.html").write_text(html, encoding="utf8")
    print("built", name)

# ---------- one case-study page per project ----------
js = "global.window={};global.document={body:null};require(process.argv[1]);process.stdout.write(JSON.stringify(window.PROJECTS))"
P = json.loads(subprocess.run(["node", "-e", js, str(root / "assets" / "js" / "projects.js")],
                              capture_output=True, text=True, encoding="utf8", check=True).stdout)
order = list(P)
e = lambda s: H.escape(str(s), quote=True)
(root / "work").mkdir(exist_ok=True)

for i, pid in enumerate(order):
    p = P[pid]
    nxt = P[order[(i + 1) % len(order)]]; nid = order[(i + 1) % len(order)]
    facts = [("Role", p.get("role")), ("Organisation", p.get("org")), ("Platform", p.get("platform")), ("Status", p.get("status"))]
    facts_html = "".join(f"<li><small>{k}</small><b>{e(v)}</b></li>" for k, v in facts if v)
    link = ""
    if p.get("link"):
        label = p.get("linkText") or "Visit live site"
        link = f'<a href="{e(p["link"])}" target="_blank" rel="noopener" class="pill-btn pill-btn--solid magnetic"><span class="magnetic-inner">{e(label)} ↗</span><span class="pill-btn__fill"></span></a>'
    points = "".join(f'<li><span class="dp__n">{n:02d}</span><span>{e(t)}</span></li>' for n, t in enumerate(p.get("points") or [], 1))
    feats = "".join(f"<li><i>✓</i><span>{e(t)}</span></li>" for t in p.get("features") or [])
    stack = "".join(f"<span>{e(t)}</span>" for t in p.get("stack") or [])
    gallery = "".join(f'<figure><img src="/{e(src)}" alt="{e(cap)}" loading="lazy" /><figcaption>{e(cap)}</figcaption></figure>' for src, cap in p.get("gallery") or [])
    overview = f'<section class="case__sec"><p class="eyebrow">Overview</p><p class="case__lead">{e(p["overview"])}</p></section>' if p.get("overview") else ""
    body = f'''  <main class="case" style="--c:{e(p.get("color", "#1C1D20"))}">
    <section class="case__hero">
      <div class="container">
        <a href="/work.html" class="case__back">← All work</a>
        <p class="case__tags"><span>{e(p.get("type", ""))}</span><span>{e(p.get("org", ""))}</span></p>
        <h1 class="case__title split-reveal">{e(p["title"])}</h1>
        <p class="case__summary reveal">{e(p.get("summary", ""))}</p>
        <div class="case__cta reveal">{link}<a href="/contact.html?project={e(p["title"])}" class="pill-btn magnetic"><span class="magnetic-inner">Start a similar project</span><span class="pill-btn__fill"></span></a></div>
      </div>
      <div class="case__stage"><div class="case__media" data-mock="{e(pid)}"></div></div>
    </section>

    <section class="container case__body">
      <ul class="case__facts reveal">{facts_html}</ul>
      {overview}
      <section class="case__sec"><p class="eyebrow">What I did</p><ol class="drawer__points case__points">{points}</ol></section>
      {f'<section class="case__sec"><p class="eyebrow">Key features</p><ul class="drawer__features">{feats}</ul></section>' if feats else ''}
      <section class="case__sec"><p class="eyebrow">Built with</p><div class="drawer__stack case__stack">{stack}</div></section>
      {f'<section class="case__sec"><p class="eyebrow">Screens</p><div class="drawer__gallery case__gallery">{gallery}</div></section>' if gallery else ''}
    </section>

    <a href="/work/{e(nid)}.html" class="case__next" style="--c:{e(nxt.get("color", "#1C1D20"))}">
      <div class="container">
        <span class="eyebrow">Next project</span>
        <strong>{e(nxt["title"])}</strong>
        <span class="case__next-arrow" aria-hidden="true">→</span>
      </div>
    </a>
  </main>'''
    title = f'{p["title"]} — {p.get("type", "Project")} project by Fuad Hossain Saad'
    desc = f'{p.get("summary", "")} Case study by Fuad Hossain Saad.'
    image = SITE + p["img"].replace("webp", "jpg") if p.get("img") and (root / p["img"].replace("webp", "jpg")).exists() else None
    h = set_meta(head, f"work/{pid}.html", title, desc, image)
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "CreativeWork", "@id": f"{SITE}work/{pid}.html#project", "name": p["title"], "description": p.get("summary", ""),
         "url": f"{SITE}work/{pid}.html", "image": image or f"{SITE}assets/img/og.jpg",
         "creator": {"@id": f"{SITE}#person"}, "author": {"@id": f"{SITE}#person"}, "keywords": ", ".join(p.get("stack") or [])},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Fuad Hossain Saad", "item": SITE},
            {"@type": "ListItem", "position": 2, "name": "Work", "item": f"{SITE}work.html"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": f"{SITE}work/{pid}.html"}]}]}
    h = h.replace("</head>", '  <script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>\n</head>", 1)
    page = rooted(f'{h}<body data-page="Work" class="is-case">\n\n  {chrome}\n\n{body}\n  {footer}\n\n{scripts}')
    page = page.replace('href="/work/', 'href="/work/')  # already rooted
    (root / "work" / f"{pid}.html").write_text(page, encoding="utf8")
print("built", len(order), "project pages in work/")

# ---------- sitemap.xml (main pages + every project page) ----------
import datetime
today = datetime.date.today().isoformat()
urls = [("", "monthly", "1.0"), ("about.html", "monthly", "0.9"), ("work.html", "monthly", "0.8"),
        ("cv.html", "monthly", "0.8"), ("contact.html", "yearly", "0.6")]
urls += [(f"work/{pid}.html", "monthly", "0.7") for pid in order]
rows = "\n".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod><changefreq>{f}</changefreq><priority>{pr}</priority></url>" for u, f, pr in urls)
(root / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{rows}\n</urlset>\n', encoding="utf8")
print("built sitemap.xml with", len(urls), "urls")
