"""Make an upload copy in _dist/ for publishing as a claude.ai artifact.
The artifact host wraps index.html in its own <html>/<head>/<body>, so the
skeleton tags are removed and the body attributes are set by a tiny script."""
import pathlib, re, shutil
root = pathlib.Path(__file__).resolve().parent.parent
dist = root / "_dist"
if dist.exists():
    shutil.rmtree(dist)
shutil.copytree(root / "assets", dist / "assets")
for name in ["about", "work", "cv", "contact"]:
    html = (root / f"{name}.html").read_text(encoding="utf8")
    html = re.sub(r"<body([^>]*)>", r'<body\1 data-env="artifact">', html, count=1)
    (dist / f"{name}.html").write_text(html, encoding="utf8")
idx = (root / "index.html").read_text(encoding="utf8")
m = re.search(r"<body([^>]*)>", idx)
attrs = dict(re.findall(r'([\w-]+)="([^"]*)"', m.group(1)))
head = idx[idx.index("<head>") + 6: idx.index("</head>")]
head = re.sub(r"<title>.*?</title>", "<title>Fuad Hossain Saad</title>", head)
body = idx[m.end(): idx.rindex("</body>")]
boot = ("<script>document.body.className=%r;document.body.dataset.page=%r;document.body.dataset.env='artifact';</script>"
        % (attrs.get("class", ""), attrs.get("data-page", "Home")))
(dist / "index.html").write_text(head.strip() + "\n" + boot + "\n" + body.strip() + "\n", encoding="utf8")
print("artifact copy ready in", dist)
