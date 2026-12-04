# Md. Fuad Hossain Saad — Portfolio

Static site (HTML + CSS + JS, no build step needed to run). Animations: GSAP + ScrollTrigger, smooth scroll: Lenis (CDN).

## Run locally
    python -m http.server 5500
then open http://localhost:5500

## Edit
- **Home**: `index.html` (it also holds the shared header, menu and footer)
- **About / Work / Resume / Contact / 404**: edit the matching file in `_src/` (e.g. `_src/cv.body.html`),
  then run `python _src/build.py` — it rebuilds those pages with the shared header, menu, drawer and footer from `index.html`.
- **Projects** (title, description, highlights, stack, live link, mockup colour): `assets/js/projects.js` —
  one place feeds the hover previews, tiles, work grid and the project drawer. Deep links work: `work.html#erp`.
- **Resume PDFs**: *Download CV · ATS PDF* serves `assets/Md_Fuad_Hossain_Saad_CV.pdf`, a detailed one-column
  CV built from `_src/cv-ats.html` (plain text, standard headings, no photo/icons/tables — reads cleanly in
  applicant-tracking systems). *Designed PDF* serves `assets/Md_Fuad_Hossain_Saad_CV_Designed.pdf` (the web layout).
  After editing `_src/cv-ats.html` or `_src/cv.body.html`: run `python _src/build.py`, start
  `python -m http.server 5500`, then `python _src/make_pdf.py` — it rebuilds both A4 PDFs (links stay clickable).
- Styles: `assets/css/style.css` · Interactions: `assets/js/main.js` · Images: `assets/img/`
- After changing CSS/JS, bump the `?v=` number on the three asset links at the top/bottom of `index.html`
  and run `python _src/build.py`, so visitors' browsers fetch the new files instead of a cached copy.

## Deploy (Vercel)
Upload the folder (or push to GitHub and import in Vercel). No framework / build command needed.
`_src/`, `1.png`, `2.jpg` are not used by the site and can be left out.

## Contact form → straight to your inbox
"Send it!" posts the message to FormSubmit (free, no account), which emails it to
contactwithfuad@gmail.com. One-time setup: after the site is live, send yourself a test message —
FormSubmit emails an **Activate form** link to that inbox; click it once. From then on every
message arrives directly (with the sender's email as Reply-To).
Optional: the activation email also gives a random alias; put `https://formsubmit.co/ajax/<alias>`
in `FORM_ENDPOINT` (top of the contact section in `assets/js/main.js`) to keep the address out of the code.
If sending ever fails, the form opens the visitor's email app instead. Inside the claude.ai preview
link the page can't reach other sites, so there the form copies the message for the visitor.

## Search (Google) setup
Every page has its own title, description, canonical URL and share card (`assets/img/og.jpg`);
the home page carries Person + WebSite structured data with name variants (Fuad Hossain Saad,
Fuad Hossain, Md. Fuad Hossain Saad). Page titles/descriptions for subpages live in `_src/build.py`.
To get indexed quickly: add the site in Google Search Console, verify it (paste the
`google-site-verification` meta tag in `index.html` where the comment marks it, then run `python _src/build.py`),
submit `https://md-fuad-hossain-saad.vercel.app/sitemap.xml`, and use *URL Inspection → Request indexing*.
Link the site from LinkedIn, GitHub, ResearchGate and Instagram profiles.

## Project screenshots
Real homepage screenshots live in `assets/img/work/`. A project shows its screenshot when it has
`img:` in `assets/js/projects.js`; projects without one use the CSS mockup.

## claude.ai link copy
`python _src/build_artifact.py` makes `_dist/` (an upload copy for the claude.ai artifact link).
Not needed for Vercel.
