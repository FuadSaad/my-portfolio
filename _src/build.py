"""Assemble the site's pages from index.html's shared header, menu, drawer and footer.
Run:  python _src/build.py   (from the project root)

Builds about/work/cv/contact/404 from _src/*.body.html, and one rich case-study page per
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
              "Projects by Fuad Hossain Saad: BridgeOne ERP, CRM and POS, 9 business websites including SAKAN Wood, MarinoZZ, MOHS Venice City and SukherHat, mobile apps and AI projects.", footer),
  "cv":      ("Resume", "Fuad Hossain Saad (FHS) — Resume / CV",
              "Resume of Md. Fuad Hossain Saad, software developer and AI/ML researcher in Dhaka, Bangladesh: experience, education, skills, publications and projects.", footer),
  "contact": ("Contact", "Contact Fuad Hossain Saad — Hire a Software Developer in Dhaka",
              "Get in touch with Fuad Hossain Saad for ERP, CRM, web or mobile app projects. Email contactwithfuad@gmail.com or send a message.", slim_footer),
  "404":     ("404", "Page not found — Fuad Hossain Saad",
              "This page doesn’t exist. Go back to Fuad Hossain Saad’s portfolio.", slim_footer),
}

TECH_COLORS = {
    "next.js": "#111111", "react": "#0EA5E9", "vite": "#646CFF", "tailwind css": "#06B6D4",
    "typescript": "#3178C6", "drizzle orm": "#84CC16", "gemini ai": "#4285F4", "cheerio": "#E88C1F",
    "node.js": "#3C873A", "postgresql": "#336791", "prisma": "#2D3748", "wordpress": "#21759B",
    "elementor": "#92003B", "vercel": "#111111", "e-commerce": "#0F7A53", "fintech": "#127A54",
    "flutter": "#02569B", "dart": "#0175C2", "react native": "#61DAFB", "javascript": "#E5A910",
    "php": "#777BB4", "python": "#3776AB", "firebase": "#E6A800", "firebase auth": "#E6A800",
    "cloud firestore": "#FFA000", "mysql": "#00758F", "html": "#E34F26", "css": "#1572B6",
    "xampp": "#FB7A24", "ai": "#7C3AED", "maps": "#34A853", "interactive maps": "#2563EB",
    "3d city": "#7C3AED", "google play": "#01875F", "gps": "#EA4335", "iot": "#0EA5E9",
    "ui design": "#F24E1E", "rest apis": "#0D9488", "bilingual (en/bn)": "#D97706",
    "erp": "#2B3A55", "crm": "#7A4E2D", "pos": "#1F6F4A", "erp integration": "#2563EB",
    "logo & brand design": "#007664", "instruction": "#0F766E", "ai video production": "#7C3AED",
    "claude ai workflows": "#D97706", "poster design": "#EC4899", "business development": "#2563EB",
    "full it support": "#0F766E",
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

def prefix_assets(html, prefix="/"):
    """Prefix relative asset paths: '../' for pages inside work/ (works on Vercel clean URLs AND local file://),
    '/' for 404.html (served at arbitrary depth)."""
    for attr in ('href="', 'src="'):
        html = html.replace(attr + "assets/", attr + prefix + "assets/")
    return html

(root / "work").mkdir(exist_ok=True)
if (root / "work.html").exists():
    (root / "work.html").unlink()   # served at /work via work/index.html to avoid colliding with work/

for name, (label, title, desc, foot) in pages.items():
    body = (root / "_src" / f"{name}.body.html").read_text(encoding="utf8")
    clean_path = "" if name == "index" else name
    h = set_meta(head, clean_path, title, desc, noindex=(name == "404"))
    html = f'{h}<body data-page="{label}">\n\n  {chrome}\n\n{body}\n  {foot}\n\n{scripts}'
    if name == "404":
        html = prefix_assets(html, "/")
    elif name == "work":
        html = prefix_assets(html, "../")
    dest = (root / "work" / "index.html") if name == "work" else (root / f"{name}.html")
    dest.write_text(html, encoding="utf8")
    print("built", dest.relative_to(root))

# ---------- one rich case-study page per project ----------
js = "global.window={};global.document={body:null};require(process.argv[1]);process.stdout.write(JSON.stringify(window.PROJECTS))"
P = json.loads(subprocess.run(["node", "-e", js, str(root / "assets" / "js" / "projects.js")],
                              capture_output=True, text=True, encoding="utf8", check=True).stdout)
order = list(P)
e = lambda s: H.escape(str(s), quote=True)
(root / "work").mkdir(exist_ok=True)

def render_hero_mock(p):
    img = p.get("img")
    color = e(p.get("color", "#1C1D20"))
    if not img:
        return ""
    sm = img.replace("img/work/", "img/sm/")
    tall = p.get("kind") in ("phone", "map")
    w_sm, w_lg = (400, 780) if tall else (720, 1440)
    w_attr, h_attr = (780, 1646) if tall else (1440, 900)
    fit = f' style="object-position:{e(p["fit"])}"' if p.get("fit") else ""
    srcset = f'../{e(sm)} {w_sm}w, ../{e(img)} {w_lg}w'
    if tall:
        return f'<div class="mock mock--phone mock--phone-shot" style="--c:{color}"><span class="mk-notch"></span><img src="../{e(img)}" srcset="{srcset}" sizes="(max-width: 700px) 62vw, 300px" alt="{e(p["title"])} app screen" width="{w_attr}" height="{h_attr}" fetchpriority="high" decoding="async" /></div>'
    return f'<div class="mock mock--shot" style="--c:{color}"><div class="mk-bar"><i></i><i></i><i></i><span class="mk-url">{e(p.get("domain", ""))}</span></div><img src="../{e(img)}" srcset="{srcset}" sizes="(max-width: 700px) 94vw, 1100px" alt="{e(p["title"])} homepage screenshot" width="{w_attr}" height="{h_attr}" fetchpriority="high" decoding="async"{fit} /></div>'

for i, pid in enumerate(order):
    p = P[pid]
    prv = P[order[(i - 1) % len(order)]]; prev_id = order[(i - 1) % len(order)]
    nxt = P[order[(i + 1) % len(order)]]; nid = order[(i + 1) % len(order)]

    facts = [("Role", p.get("role")), ("Organisation", p.get("org")), ("Platform", p.get("platform")), ("Status", p.get("status"))]
    facts_items = [f"<li><small>{k}</small><b>{e(v)}</b></li>" for k, v in facts if v]
    if p.get("link"):
        link_display = p.get("domain") or p.get("linkText") or p["link"].replace("https://", "").replace("http://", "")
        facts_items.append(f'<li><small>Live URL</small><b><a href="{e(p["link"])}" target="_blank" rel="noopener">{e(link_display)} ↗</a></b></li>')
    facts_html = "".join(facts_items)

    hl_html = ""
    if p.get("highlights"):
        hl_items = "".join(
            f'<li class="reveal"><strong>{e(val)}</strong><span>{e(lbl)}</span></li>'
            for val, lbl in p["highlights"]
        )
        hl_html = f'<section class="case__sec"><p class="eyebrow">At a glance</p><ul class="case__highlights">{hl_items}</ul></section>'

    link = ""
    if p.get("link"):
        label = p.get("linkText") or "Visit live site"
        link = f'<a href="{e(p["link"])}" target="_blank" rel="noopener" class="pill-btn pill-btn--solid magnetic"><span class="magnetic-inner">{e(label)} ↗</span><span class="pill-btn__fill"></span></a>'

    points = "".join(f'<li><span class="dp__n">{n:02d}</span><span>{e(t)}</span></li>' for n, t in enumerate(p.get("points") or [], 1))
    feats = "".join(f"<li><i>✓</i><span>{e(t)}</span></li>" for t in p.get("features") or [])
    stack = "".join(
        f'<span style="--d:{TECH_COLORS.get(str(t).lower(), p.get("color", "#455CE9"))}"><i></i>{e(t)}</span>'
        for t in p.get("stack") or []
    )
    overview = f'<section class="case__sec"><p class="eyebrow">About the project</p><p class="case__lead">{e(p["overview"])}</p></section>' if p.get("overview") else ""

    # Rich Page-by-Page Showcase (web pages or mobile app screens) + native <dialog> lightbox
    pages_html = ""
    lightbox_html = ""
    page_list = p.get("pages") or []
    is_phone = p.get("kind") in ("phone", "map")
    unit_sing, unit_plur = ("Screen", "Screens") if is_phone else ("Page", "Pages")
    if page_list:
        cards = []
        lb_data = []
        for idx_pg, pg in enumerate(page_list):
            num = f"{idx_pg + 1:02d}"
            pg_src = "../" + pg["img"].lstrip("/")
            pg_route = pg.get("route") or p.get("domain") or p["title"]
            pg_url = pg.get("url") or ""
            pg_title = pg.get("title") or f"{unit_sing} {num}"
            pg_desc = pg.get("desc") or ""
            live_btn = f'<a href="{e(pg_url)}" target="_blank" rel="noopener" class="pg-card__ext" aria-label="Open {e(pg_title)} live">Live ↗</a>' if pg_url else ""
            if is_phone:
                cards.append(f'''<article class="pg-card pg-card--phone reveal">
            <button type="button" class="pg-card__shot pg-card__shot--phone" data-lb-idx="{idx_pg}" aria-label="Expand {e(pg_title)} screenshot">
              <span class="pg-phone-frame">
                <img src="{e(pg_src)}" alt="{e(p["title"])} — {e(pg_title)}" width="640" height="1386" loading="lazy" decoding="async" />
              </span>
              <span class="pg-card__zoom" aria-hidden="true">Inspect full view ↗</span>
            </button>
            <div class="pg-card__body">
              <span class="pg-card__num">{num}</span>
              <div>
                <p class="pg-card__kicker">{e(pg_route)}</p>
                <h3>{e(pg_title)}</h3>
                <p>{e(pg_desc)}</p>
              </div>
            </div>
          </article>''')
            else:
                cards.append(f'''<article class="pg-card reveal">
            <div class="pg-card__bar">
              <span class="pg-card__dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="pg-card__url">{e(pg_route)}</span>
              {live_btn}
            </div>
            <button type="button" class="pg-card__shot" data-lb-idx="{idx_pg}" aria-label="Expand {e(pg_title)} screenshot">
              <img src="{e(pg_src)}" alt="{e(p["title"])} — {e(pg_title)}" width="1440" height="900" loading="lazy" decoding="async" />
              <span class="pg-card__zoom" aria-hidden="true">Inspect full view ↗</span>
            </button>
            <div class="pg-card__body">
              <span class="pg-card__num">{num}</span>
              <div>
                <h3>{e(pg_title)}</h3>
                <p>{e(pg_desc)}</p>
              </div>
            </div>
          </article>''')
            lb_data.append({"src": pg_src, "route": pg_route, "url": pg_url, "title": pg_title, "desc": pg_desc})
        count_label = f"{len(page_list):02d} {unit_plur if len(page_list) != 1 else unit_sing}"
        eyebrow_txt = f"App screen walkthrough · {count_label}" if is_phone else f"Page-by-page walkthrough · {count_label}"
        grid_cls = "case__pages case__pages--phone" if is_phone else "case__pages"
        pages_html = f'''<section class="case__sec case__pages-sec" id="pages">
        <div class="case__pages-head">
          <div>
            <p class="eyebrow">{eyebrow_txt}</p>
            <h2 class="case__subhead">Inside {e(p["title"])}</h2>
          </div>
          <p class="case__pages-hint">Click any screen to inspect full resolution</p>
        </div>
        <div class="{grid_cls}">{"".join(cards)}</div>
      </section>'''
        lb_json = json.dumps(lb_data, ensure_ascii=False).replace("</", "<\\/")
        lightbox_html = f'''
  <dialog class="lightbox" id="case-lightbox" closedby="any" aria-label="{e(p["title"])} screenshot viewer">
    <div class="lightbox__head">
      <div class="lightbox__meta">
        <span class="lightbox__count">01 / {len(page_list):02d}</span>
        <span class="lightbox__route"></span>
      </div>
      <div class="lightbox__tools">
        <a class="lightbox__live" target="_blank" rel="noopener" hidden>Open live page ↗</a>
        <form method="dialog"><button type="submit" class="lightbox__close" aria-label="Close preview" autofocus>✕</button></form>
      </div>
    </div>
    <div class="lightbox__stage">
      <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-step="-1" aria-label="Previous page">←</button>
      <figure class="lightbox__figure">
        <img class="lightbox__img" alt="" />
      </figure>
      <button type="button" class="lightbox__nav lightbox__nav--next" data-lb-step="1" aria-label="Next page">→</button>
    </div>
    <div class="lightbox__foot">
      <h1 class="lightbox__title"></h1>
      <p class="lightbox__desc"></p>
    </div>
    <script type="application/json" id="case-lightbox-data">{lb_json}</script>
  </dialog>'''
    elif p.get("gallery"):
        gallery = "".join(f'<figure><img src="../{e(src)}" alt="{e(cap)}" loading="lazy" decoding="async" /><figcaption>{e(cap)}</figcaption></figure>' for src, cap in p.get("gallery") or [])
        pages_html = f'<section class="case__sec"><p class="eyebrow">Screens</p><div class="drawer__gallery case__gallery">{gallery}</div></section>'

    hero_mock = render_hero_mock(p)
    body = f'''  <main class="case" style="--c:{e(p.get("color", "#1C1D20"))}">
    <section class="case__hero">
      <div class="container">
        <a href="/work" class="case__back">← All work</a>
        <p class="case__tags"><span>{e(p.get("type", ""))}</span><span>{e(p.get("org", ""))}</span>{f'<span>{e(p["domain"])}</span>' if p.get("domain") else ""}</p>
        <h1 class="case__title split-reveal">{e(p["title"])}</h1>
        <p class="case__summary reveal">{e(p.get("summary", ""))}</p>
        <div class="case__cta reveal">{link}<a href="/contact?project={e(p["title"])}" class="pill-btn magnetic"><span class="magnetic-inner">Start a similar project</span><span class="pill-btn__fill"></span></a>{f'<a href="#pages" class="pill-btn magnetic"><span class="magnetic-inner">Explore {len(page_list)} {unit_plur.lower()} ↓</span><span class="pill-btn__fill"></span></a>' if len(page_list) >= 2 else ""}</div>
      </div>
      <div class="case__stage"><div class="case__media" data-mock="{e(pid)}">{hero_mock}</div></div>
    </section>

    <section class="container case__body">
      <ul class="case__facts reveal">{facts_html}</ul>
      {hl_html}
      {overview}
      {pages_html}
      {f'<section class="case__sec"><p class="eyebrow">Key features &amp; capabilities</p><ul class="drawer__features">{feats}</ul></section>' if feats else ''}
      <section class="case__sec"><p class="eyebrow">What I did</p><ol class="drawer__points case__points">{points}</ol></section>
      <section class="case__sec"><p class="eyebrow">Built with</p><div class="drawer__stack case__stack">{stack}</div></section>
      <div class="case__sibling-bar reveal">
        <a href="/work/{e(prev_id)}" class="case__prev">← Previous: <strong>{e(prv["title"])}</strong></a>
        <a href="/work" class="u-line">View all {len(order)} projects</a>
      </div>
    </section>

    <a href="/work/{e(nid)}" class="case__next" style="--c:{e(nxt.get("color", "#1C1D20"))}">
      <div class="container">
        <span class="eyebrow">Next project</span>
        <strong>{e(nxt["title"])}</strong>
        <span class="case__next-arrow" aria-hidden="true">→</span>
      </div>
    </a>{lightbox_html}
  </main>'''

    title = f'{p["title"]} — {p.get("type", "Project")} case study by Fuad Hossain Saad'
    desc = f'{p.get("summary", "")} Case study by Fuad Hossain Saad.'
    image = SITE + p["img"].replace("webp", "jpg") if p.get("img") and (root / p["img"].replace("webp", "jpg")).exists() else None
    h = set_meta(head, f"work/{pid}", title, desc, image)
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "CreativeWork", "@id": f"{SITE}work/{pid}#project", "name": p["title"], "description": p.get("summary", ""),
         "url": f"{SITE}work/{pid}", "image": image or f"{SITE}assets/img/og.jpg",
         "creator": {"@id": f"{SITE}#person"}, "author": {"@id": f"{SITE}#person"}, "keywords": ", ".join(p.get("stack") or [])},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Fuad Hossain Saad", "item": SITE},
            {"@type": "ListItem", "position": 2, "name": "Work", "item": f"{SITE}work"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": f"{SITE}work/{pid}"}]}]}
    h = h.replace("</head>", '  <script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>\n</head>", 1)
    page = prefix_assets(f'{h}<body data-page="Work" class="is-case">\n\n  {chrome}\n\n{body}\n  {footer}\n\n{scripts}', "../")
    (root / "work" / f"{pid}.html").write_text(page, encoding="utf8")
print("built", len(order), "project pages in work/")

# ---------- sitemap.xml (main pages + every project page) ----------
import datetime
today = datetime.date.today().isoformat()
urls = [("", "monthly", "1.0"), ("about", "monthly", "0.9"), ("work", "monthly", "0.8"),
        ("cv", "monthly", "0.8"), ("contact", "yearly", "0.6")]
urls += [(f"work/{pid}", "monthly", "0.7") for pid in order]
rows = "\n".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod><changefreq>{f}</changefreq><priority>{pr}</priority></url>" for u, f, pr in urls)
(root / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{rows}\n</urlset>\n', encoding="utf8")
print("built sitemap.xml with", len(urls), "urls")
