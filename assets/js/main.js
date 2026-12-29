/* =========================================================
   Md. Fuad Hossain Saad — Portfolio interactions
   GSAP + ScrollTrigger + Lenis (all loaded from CDN)
   ========================================================= */
(() => {
  const root = document.documentElement;
  const body = document.body;
  const hasGSAP = typeof window.gsap !== "undefined";
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) {} },
  };

  const P = window.PROJECTS || {};
  const mock = (id, sizes) => (window.mockHTML ? window.mockHTML(id, sizes) : "");
  let lenis = null;
  const cameViaTransition = root.classList.contains("pt-enter");
  store.del("pt");

  /* ---------- Local time (Dhaka) ---------- */
  const timeEls = $$(".local-time");
  const tick = () => {
    const t = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date());
    timeEls.forEach((el) => (el.textContent = `${t} GMT+6`));
  };
  if (timeEls.length) { tick(); setInterval(tick, 15000); }

  /* ---------- Active nav ---------- */
  const page = body.dataset.page;
  $$(`[data-nav="${page}"]`).forEach((a) => a.classList.add("is-active"));

  /* ---------- Menu ---------- */
  const menuBtn = $(".menu-btn");
  const setMenu = (open) => {
    body.classList.toggle("menu-open", open);
    menuBtn && menuBtn.setAttribute("aria-expanded", String(open));
    $(".side-menu")?.setAttribute("aria-hidden", String(!open));
    if (open && hasGSAP && menuBtn) gsap.to(menuBtn, { scale: 1, duration: .3 });
    if (!open) updateMenuBtn();
  };
  menuBtn?.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
  $(".header__menu")?.addEventListener("click", () => setMenu(true));
  $(".menu-overlay")?.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  function updateMenuBtn() {
    if (!menuBtn) return;
    const show = window.scrollY > 120 || body.classList.contains("menu-open");
    if (hasGSAP) gsap.to(menuBtn, { scale: show ? 1 : 0, duration: .45, ease: show ? "back.out(1.6)" : "power3.in", overwrite: true });
    else menuBtn.style.transform = `scale(${show ? 1 : 0})`;
  }
  window.addEventListener("scroll", updateMenuBtn, { passive: true });

  /* ---------- Phone tab bar: tucks away while scrolling down, returns on scroll up ---------- */
  const tabbar = $(".tabbar");
  if (tabbar) {
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY, nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 80;
      if (Math.abs(y - lastY) < 6) return;
      tabbar.classList.toggle("is-hidden", y > lastY && y > 200 && !nearEnd);
      lastY = y;
    }, { passive: true });
  }

  /* ---------- Toast ---------- */
  const toastEl = $(".toast");
  let toastTimer;
  const toast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
  };

  /* ---------- Contact form ----------
     Messages go straight to the inbox through FormSubmit (free, no account):
     https://formsubmit.co — the very first message sends an "Activate form" email to
     contactwithfuad@gmail.com; click it once and every message after that arrives directly.
     After activating, FormSubmit also gives a random alias you can use here instead of the
     address, e.g. "https://formsubmit.co/ajax/abc123…", so the email isn't in the page code.
     If sending fails, the form falls back to opening the visitor's email app.            */
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/contactwithfuad@gmail.com";
  const FORM_KEY = "";

  const form = $("#contact-form");
  if (form) {
    const note = $(".form__note", form);
    const done = $(".form-done");
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    const check = (field, final) => {
      const el = $("input, textarea", field);
      if (!el || !el.required) return true;
      const v = el.value.trim();
      const ok = el.type === "email" ? emailOk(v) : v.length > 1;
      field.classList.toggle("is-valid", ok);
      field.classList.toggle("is-invalid", final && !ok);
      return ok;
    };
    $$(".field", form).forEach((f) => {
      const el = $("input, textarea", f);
      if (!el) return;
      el.addEventListener("input", () => { check(f, f.classList.contains("is-invalid")); });
      el.addEventListener("blur", () => el.value && check(f, true));
    });
    // choice chips
    $$(".choice", form).forEach((group) => {
      const multi = group.hasAttribute("data-multi");
      $$(".choice__chip", group).forEach((chip) => {
        chip.setAttribute("aria-pressed", "false");
        chip.addEventListener("click", () => {
          const on = chip.getAttribute("aria-pressed") !== "true";
          if (!multi) $$(".choice__chip", group).forEach((c) => c.setAttribute("aria-pressed", "false"));
          chip.setAttribute("aria-pressed", String(on));
        });
      });
    });
    const chosen = (name) => $$(`.choice[data-name="${name}"] [aria-pressed="true"]`, form).map((c) => c.textContent.trim());
    // character counter
    const msg = form.elements.message;
    const count = $(".field__count span", form);
    const updateCount = () => count && (count.textContent = msg.value.length);
    msg.addEventListener("input", updateCount);
    // pre-fill from "Start a similar project" (contact.html?project=...)
    const qp = new URLSearchParams(location.search);
    if (qp.get("project")) {
      msg.value = `Hi Fuad, I’d like to build something similar to ${qp.get("project")}. `;
      updateCount();
      const p = Object.values(P).find((x) => x.title === qp.get("project"));
      const map = { enterprise: "ERP / CRM / POS", mobile: "Mobile app", web: "Web development", creative: "AI video production" };
      const chip = p && $$('.choice[data-name="services"] .choice__chip', form).find((c) => c.textContent.trim() === map[p.cat]);
      chip && chip.setAttribute("aria-pressed", "true");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      note.classList.remove("is-error");
      const bad = $$(".field", form).filter((f) => !check(f, true));
      if (bad.length) {
        note.textContent = "Please fill in your name, a valid email and a message.";
        note.classList.add("is-error");
        bad.forEach((f) => { f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); });
        $("input, textarea", bad[0]).focus();
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      const services = chosen("services"), timeline = chosen("timeline");
      const lines = [d.message.trim(), "", "—", `Name: ${d.name}`, `Email: ${d.email}`];
      if (d.org) lines.push(`Organization: ${d.org}`);
      if (services.length) lines.push(`Services: ${services.join(", ")}`);
      if (timeline.length) lines.push(`Timeline: ${timeline[0]}`);
      const subject = `Project inquiry from ${d.name}`;
      const btn = $(".cta-circle", form);
      let sentDirect = false;
      // inside a claude.ai artifact the page can't reach other sites, and mail links may do nothing
      const inArtifact = body.dataset.env === "artifact";
      if (d._honey) return;   // hidden field only bots fill in

      if (FORM_ENDPOINT && !inArtifact) {
        btn.disabled = true; $(".send-label", btn).textContent = "Sending…";
        try {
          const payload = {
            name: d.name, email: d.email, organization: d.org || "—", services: services.join(", ") || "—",
            timeline: timeline[0] || "—", message: d.message.trim(),
            _subject: subject, _template: "table", _captcha: "false",
          };
          if (FORM_KEY) payload.access_key = FORM_KEY;
          const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
          const json = await res.json().catch(() => ({}));
          // FormSubmit answers 200 with success "true"/"false"; other services just use the status code
          sentDirect = res.ok && String(json.success ?? "true") !== "false";
        } catch (err) { sentDirect = false; }
        btn.disabled = false; $(".send-label", btn).textContent = "Send it!";
      }
      let copied = false;
      if (!sentDirect && inArtifact) {
        try { await navigator.clipboard.writeText(`To: contactwithfuad@gmail.com\nSubject: ${subject}\n\n${lines.join("\n")}`); copied = true; } catch (err) { copied = false; }
      } else if (!sentDirect) {
        window.location.href = `mailto:contactwithfuad@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      }
      // success view
      $(".form-done__name", done).textContent = `, ${d.name.trim().split(/\s+/)[0]}`;
      $(".form-done__text", done).textContent = sentDirect
        ? "Your message is on its way. I’ll get back to you by email as soon as I can."
        : inArtifact
          ? (copied ? "Your message is copied. Paste it into a new email to contactwithfuad@gmail.com and press send." : "Please email your message to contactwithfuad@gmail.com.")
          : "Your email app should now be open with the message ready. Just press send. If it didn’t open, write to contactwithfuad@gmail.com.";
      form.hidden = true; done.hidden = false;
      done.scrollIntoView({ behavior: "smooth", block: "center" });
      window.ScrollTrigger && ScrollTrigger.refresh();
    });
    $("[data-reset]", done)?.addEventListener("click", () => {
      form.reset(); updateCount();
      $$(".field", form).forEach((f) => f.classList.remove("is-valid", "is-invalid"));
      $$(".choice__chip", form).forEach((c) => c.setAttribute("aria-pressed", "false"));
      note.textContent = ""; done.hidden = true; form.hidden = false;
      window.ScrollTrigger && ScrollTrigger.refresh();
    });
  }

  /* ---------- Copy buttons ---------- */
  $$("[data-copy]").forEach((b) => b.addEventListener("click", () => {
    navigator.clipboard?.writeText(b.dataset.copy).then(() => {
      b.classList.add("is-done"); toast("Copied to clipboard ✓");
      setTimeout(() => b.classList.remove("is-done"), 1800);
    }, () => toast(b.dataset.copy));
  }));

  /* ---------- Big live clock (contact) ---------- */
  const clock = $(".local-clock"), ampm = $(".local-ampm");
  if (clock) {
    const run = () => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).formatToParts(new Date());
      const g = (t) => parts.find((x) => x.type === t)?.value || "";
      clock.textContent = `${g("hour")}:${g("minute")}:${g("second")}`;
      ampm.textContent = g("dayPeriod");
    };
    run(); setInterval(run, 1000);
  }

  /* ---------- Project cards: media for grid view and phones ---------- */
  $$(".work__item[data-id]").forEach((li) => {
    const p = P[li.dataset.id] || {};
    $("a", li).insertAdjacentHTML("afterbegin", `<div class="card-media" style="--c:${p.color}">${mock(li.dataset.id, "(max-width: 700px) 92vw, 46vw")}<span class="card-tag">${p.type || ""}</span><span class="card-glare"></span><span class="card-cta">View project <b>↗</b></span></div>`);
  });

  /* ---------- Work page: filters + list/grid ---------- */
  const fullList = $(".work__list--full");
  if (fullList) {
    // filters animate FLIP-style: leavers shrink away, stayers glide to their new spot, newcomers pop in
    const items = $$(".work__item", fullList);
    const match = (li, f) => f === "all" || li.dataset.cat === f;
    // the first visible project becomes the wide feature card
    const markFeature = () => {
      const firstVisible = items.find((li) => !li.classList.contains("is-hidden"));
      items.forEach((li) => li.classList.toggle("is-feature", li === firstVisible));
    };
    // dark pill glides behind the active filter
    const pill = $(".filters__pill");
    const movePill = () => {
      const a = $(".filter.is-active");
      if (!pill || !a) return;
      pill.style.width = a.offsetWidth + "px";
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    markFeature(); movePill();
    window.addEventListener("resize", movePill);
    document.fonts?.ready.then(movePill);
    $$(".filter").forEach((btn) => btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active")) return;
      $$(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
      movePill();
      const f = btn.dataset.filter;
      const apply = () => { items.forEach((li) => li.classList.toggle("is-hidden", !match(li, f))); markFeature(); };
      if (!hasGSAP || reduceMotion) { apply(); hasGSAP && ScrollTrigger.refresh(); return; }
      const visible = items.filter((li) => !li.classList.contains("is-hidden"));
      const leaving = visible.filter((li) => !match(li, f));
      const staying = visible.filter((li) => match(li, f));
      const entering = items.filter((li) => li.classList.contains("is-hidden") && match(li, f));
      const first = new Map(staying.map((li) => [li, li.getBoundingClientRect()]));
      const swap = () => {
        apply();
        gsap.set(leaving, { clearProps: "opacity,scale" });
        staying.forEach((li) => {
          const a = first.get(li), b = li.getBoundingClientRect();
          gsap.fromTo(li, { x: a.left - b.left, y: a.top - b.top }, { x: 0, y: 0, duration: .7, ease: "power3.out" });
        });
        entering.forEach((li) => (li.dataset.shown = "1"));
        gsap.fromTo(entering, { opacity: 0, scale: .9, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: .7, ease: "power3.out", stagger: .05, delay: .08, clearProps: "scale" });
        ScrollTrigger.refresh();
      };
      leaving.length ? gsap.to(leaving, { opacity: 0, scale: .9, duration: .28, ease: "power2.in", stagger: .02, onComplete: swap }) : swap();
    }));

    // grid cards tilt toward the mouse with a soft glare
    if (finePointer) {
      $$(".card-media", fullList).forEach((m) => {
        m.addEventListener("mousemove", (e) => {
          if (!fullList.classList.contains("is-grid")) return;
          const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          m.style.setProperty("--ry", ((x - .5) * 10).toFixed(2) + "deg");
          m.style.setProperty("--rx", ((.5 - y) * 8).toFixed(2) + "deg");
          m.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
          m.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
        });
        m.addEventListener("mouseleave", () => { m.style.setProperty("--rx", "0deg"); m.style.setProperty("--ry", "0deg"); });
      });
    }
    $$(".view-btn").forEach((btn) => btn.addEventListener("click", () => {
      $$(".view-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      const grid = btn.dataset.view === "grid";
      fullList.classList.toggle("is-grid", grid);
      $(".work__cols")?.classList.toggle("is-hidden", grid);
      hasGSAP && ScrollTrigger.refresh();
    }));
  }

  /* ---------- Case-study pages: draw the project's mockup only if not pre-rendered ---------- */
  $$("[data-mock]").forEach((el) => { if (!el.children.length) el.innerHTML = mock(el.dataset.mock, "(max-width: 700px) 94vw, 1100px", true); });

  /* ---------- Case-study native <dialog> lightbox ---------- */
  const lb = $("#case-lightbox");
  const lbDataEl = $("#case-lightbox-data");
  if (lb && lbDataEl) {
    let items = [];
    try { items = JSON.parse(lbDataEl.textContent || "[]"); } catch (e) {}
    let lbIdx = 0;
    const pad2 = (n) => String(n).padStart(2, "0");
    const renderLb = (i) => {
      if (!items.length) return;
      lbIdx = (i + items.length) % items.length;
      const it = items[lbIdx];
      $(".lightbox__img", lb).src = it.src;
      $(".lightbox__img", lb).alt = it.title || "";
      $(".lightbox__count", lb).textContent = `${pad2(lbIdx + 1)} / ${pad2(items.length)}`;
      $(".lightbox__route", lb).textContent = it.route || "";
      $(".lightbox__title", lb).textContent = it.title || "";
      $(".lightbox__desc", lb).textContent = it.desc || "";
      const live = $(".lightbox__live", lb);
      live.hidden = !it.url;
      if (it.url) live.href = it.url;
    };
    $$("[data-lb-idx]").forEach((btn) => btn.addEventListener("click", () => {
      renderLb(+btn.dataset.lbIdx || 0);
      lb.showModal();
    }));
    $$("[data-lb-step]", lb).forEach((btn) => btn.addEventListener("click", () => renderLb(lbIdx + (+btn.dataset.lbStep || 1))));
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") renderLb(lbIdx + 1);
      else if (e.key === "ArrowLeft") renderLb(lbIdx - 1);
    });
    // Progressive-enhancement fallback for browsers lacking <dialog closedby="any"> (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = lb.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      lb.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
      lb.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e)) lb.close(); });
    }
  }

  /* ---------- Tiles: draw the project mockups ---------- */
  $$(".tile[data-tile], .tile[data-project]").forEach((t) => {
    const html = mock(t.dataset.tile || t.dataset.project, "(max-width: 700px) 60vw, 28vw");   // slide rows show small
    if (html) $(".tile__fallback", t)?.replaceWith(document.createRange().createContextualFragment(html));
  });

  /* ---------- Email links also copy the address ---------- */
  $$('a[href^="mailto:contactwithfuad@gmail.com"]').forEach((a) => a.addEventListener("click", () => {
    if (a.getAttribute("href").includes("?")) return;
    navigator.clipboard?.writeText("contactwithfuad@gmail.com").then(() => toast("Email copied to clipboard ✓"), () => {});
  }));

  /* ---------- Resume: save as PDF ---------- */
  $$("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));

  /* ---------- Project drawer ---------- */
  const TECH_COLORS = {
    "next.js": "#111111", react: "#0EA5E9", vite: "#646CFF", "tailwind css": "#06B6D4", "node.js": "#3C873A",
    postgresql: "#336791", prisma: "#2D3748", wordpress: "#21759B", elementor: "#92003B", vercel: "#111111",
    "e-commerce": "#0F7A53", fintech: "#127A54", erp: "#2B3A55", crm: "#7A4E2D", pos: "#1F6F4A",
    flutter: "#02569B", dart: "#0175C2", "react native": "#61DAFB", javascript: "#E5A910", php: "#777BB4", python: "#3776AB",
    firebase: "#FFCA28", "firebase auth": "#FFCA28", "cloud firestore": "#FFA000", mysql: "#00758F", html: "#E34F26", css: "#1572B6", xampp: "#FB7A24",
    ai: "#7C3AED", maps: "#34A853", "interactive maps": "#2563EB", "3d city": "#7C3AED", "google play": "#01875F", gps: "#EA4335", iot: "#0EA5E9", "ui design": "#F24E1E",
    "rest apis": "#0D9488", "bilingual (en/bn)": "#D97706",
  };
  const techColor = (t) => TECH_COLORS[t.toLowerCase()] || "var(--accent-2)";
  const drawer = $(".drawer");
  if (drawer) {
    const panel = $(".drawer__panel", drawer), bar = $(".drawer__progress i", drawer), media = $(".drawer__media", drawer);
    panel.addEventListener("scroll", () => {
      const max = panel.scrollHeight - panel.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? panel.scrollTop / max : 0})`;
      media.style.setProperty("--sy", Math.min(panel.scrollTop, 600) + "px");
    }, { passive: true });
    if (finePointer) {
      media.addEventListener("mousemove", (e) => {
        const r = media.getBoundingClientRect();
        media.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3));
        media.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3));
      });
      media.addEventListener("mouseleave", () => { media.style.setProperty("--mx", 0); media.style.setProperty("--my", 0); });
    }
  }
  const order = Object.keys(P);
  let current = null, lastFocus = null;
  function openProject(id, push = true) {
    const p = P[id];
    if (!drawer || !p) return;
    current = id;
    lastFocus = document.activeElement;
    const idx = order.indexOf(id);
    const pad = (n) => String(n).padStart(2, "0");
    drawer.style.setProperty("--c", p.color);
    $(".drawer__stage", drawer).innerHTML = mock(id);
    $(".drawer__ghost", drawer).textContent = p.title;
    $(".drawer__index", drawer).textContent = `${pad(idx + 1)} / ${pad(order.length)}`;
    $(".drawer__type", drawer).textContent = p.type;
    $(".drawer__org", drawer).textContent = p.org;
    $(".drawer__title", drawer).textContent = p.title;
    $(".drawer__summary", drawer).textContent = p.summary;
    $$("[data-f]", drawer).forEach((el) => (el.textContent = p[el.dataset.f] || "—"));
    $(".drawer__points", drawer).innerHTML = (p.points || []).map((t, i) => `<li><span class="dp__n">${pad(i + 1)}</span><span>${t}</span></li>`).join("");
    // at-a-glance facts, a longer overview and the product's key features (each hidden when the project has none)
    const facts = [["Platform", p.platform], ["Status", p.status], ["Type", p.type]].filter(([, v]) => v);
    if (p.link) facts.push(["Link", `<a href="${p.link}" target="_blank" rel="noopener">${p.linkText || p.domain || p.link.replace(/^https?:\/\//, "")} ↗</a>`]);
    $(".drawer__facts", drawer).innerHTML = facts.map(([k, v]) => `<li><small>${k}</small><b>${v}</b></li>`).join("");
    $(".drawer__overview-wrap", drawer).hidden = !p.overview;
    $(".drawer__overview", drawer).textContent = p.overview || "";
    $(".drawer__features-wrap", drawer).hidden = !(p.features && p.features.length);
    $(".drawer__features", drawer).innerHTML = (p.features || []).map((t) => `<li><i>✓</i><span>${t}</span></li>`).join("");
    $(".drawer__stack", drawer).innerHTML = (p.stack || []).map((t) => `<span style="--d:${techColor(t)}"><i></i>${t}</span>`).join("");
    const gw = $(".drawer__gallery-wrap", drawer);
    gw.hidden = !(p.gallery && p.gallery.length);
    $(".drawer__gallery", drawer).innerHTML = (p.gallery || []).map(([src, cap]) => `<figure><img src="${window.ASSET_BASE || ""}${src}" alt="${cap}" loading="lazy" /><figcaption>${cap}</figcaption></figure>`).join("");
    const caseLink = $(".drawer__case", drawer);
    if (caseLink) caseLink.href = `/work/${id}`;
    [-1, 1].forEach((s) => {
      const nid = order[(idx + s + order.length) % order.length], np = P[nid];
      const btn = $(`.dn[data-step="${s}"]`, drawer);
      $("b", btn).textContent = np.title;
      const th = $(".dn__thumb", btn);
      th.style.setProperty("--c", np.color);
      th.innerHTML = np.img ? `<img src="${(window.ASSET_BASE || "") + np.img.replace("img/work/", "img/sm/")}" alt="" loading="lazy" />` : "";
    });
    // replay the entrance animation for every project shown
    drawer.classList.remove("anim"); void drawer.offsetWidth; drawer.classList.add("anim");
    const cta = $('.drawer__actions a[href^="/contact"], .drawer__actions a[href^="contact"]', drawer);
    if (cta) cta.href = `/contact?project=${encodeURIComponent(p.title)}`;
    const link = $(".drawer__link", drawer);
    link.hidden = !p.link;
    if (p.link) { link.href = p.link; $(".magnetic-inner", link).textContent = (p.linkText || "Visit live site") + " ↗"; }
    $(".drawer__panel", drawer).scrollTop = 0;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    body.classList.add("drawer-open");
    lenis && lenis.stop();
    if (push) history.replaceState(null, "", `#${id}`);
    setTimeout(() => $(".drawer__close", drawer)?.focus({ preventScroll: true }), 50);
  }
  function closeProject() {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    body.classList.remove("drawer-open");
    lenis && lenis.start();
    history.replaceState(null, "", location.pathname + location.search);
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-project]");
    if (t) { e.preventDefault(); openProject(t.dataset.project); return; }
    if (e.target.closest("[data-close]")) closeProject();
    const step = e.target.closest("[data-step]");
    if (step && current) openProject(order[(order.indexOf(current) + +step.dataset.step + order.length) % order.length]);
  });
  document.addEventListener("keydown", (e) => {
    if (!drawer?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeProject();
    if (e.key === "ArrowRight") $('[data-step="1"]', drawer).click();
    if (e.key === "ArrowLeft") $('[data-step="-1"]', drawer).click();
  });
  const hashId = decodeURIComponent(location.hash.slice(1));

  /* ---------- Without GSAP: show everything and stop here ---------- */
  if (!hasGSAP) {
    if (P[hashId]) openProject(hashId, false);
    root.classList.remove("pt-enter");
    $(".loader")?.remove();
    body.classList.remove("is-loading");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  if (typeof window.Lenis !== "undefined" && !reduceMotion) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const unlock = () => { body.classList.remove("is-loading"); lenis && lenis.start(); };

  /* ---------- Page transitions ---------- */
  const transition = $(".transition");
  const normPath = (u) => {
    const p = u.split(/[?#]/)[0].replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "");
    return p || "/";
  };
  const caseId = (href) => (normPath(href).match(/^\/work\/([\w-]+)$/) || [])[1];
  const pageName = (href) => {
    const id = caseId(href);
    if (id && P[id]) return P[id].title;
    return { "/": "Home", "/work": "Work", "/about": "About", "/contact": "Contact", "/cv": "Resume" }[normPath(href)] || "Home";
  };

  const resolveNavHref = (href) => {
    if (location.protocol !== "file:") return href;
    const [rawPath, qs = ""] = href.split("?");
    const inWork = location.pathname.replace(/\\/g, "/").includes("/work/");
    const pre = inWork ? "../" : "";
    let file;
    if (rawPath === "/") file = `${pre}index.html`;
    else if (rawPath === "/work") file = inWork ? "index.html" : "work/index.html";
    else if (rawPath.startsWith("/work/")) file = (inWork ? rawPath.slice(6) : rawPath.slice(1)) + ".html";
    else file = `${pre}${rawPath.slice(1)}.html`;
    return qs ? `${file}?${qs}` : file;
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (!/^\/(work(\/[\w-]+)?|about|cv|contact)?(\.html)?(\?[^#]*)?$/.test(href)) return;   // only our own pages
    e.preventDefault();
    if (location.protocol !== "file:" && normPath(href) === normPath(location.pathname) && !href.includes("?") && !body.classList.contains("menu-open")) { lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0); return; }
    $(".transition__text").textContent = pageName(href);
    const cid = caseId(href), tc = cid && P[cid] ? P[cid].color : "";
    tc ? root.style.setProperty("--tc", tc) : root.style.removeProperty("--tc");
    store.set("pt", "1");
    tc ? store.set("ptc", tc) : store.del("ptc");
    const h = window.innerHeight;
    const dest = resolveNavHref(href);
    gsap.timeline({ onComplete: () => (window.location.href = dest) })
      .set(transition, { y: h * 1.25 })
      .set(".transition__curve--top", { height: "18vh" })
      .set(".transition__word", { opacity: 0, y: 30 })
      .to(transition, { y: 0, duration: .8, ease: "power3.inOut" })
      .to(".transition__curve--top", { height: 0, duration: .8, ease: "power3.inOut" }, "<")
      .to(".transition__word", { opacity: 1, y: 0, duration: .4 }, "-=.35");
  });

  // pages restored from the back/forward cache must not keep the overlay up
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) { gsap.set(transition, { y: window.innerHeight * 1.25 }); store.del("pt"); }
  });

  /* ---------- Hero: split the role into letters, photo follows the mouse ---------- */
  const roleP = $(".hero__role p");
  if (roleP && !reduceMotion) {
    roleP.innerHTML = roleP.innerHTML.split(/(<br\s*\/?>)/i).map((part) => /^<br/i.test(part) ? part
      : part.replace(/&amp;/g, "&").split("").map((c) => c === " " ? " " : `<span class="ch">${c === "&" ? "&amp;" : c}</span>`).join("")).join("");
  }
  const hero = $(".hero");
  if (hero && finePointer && !reduceMotion) {
    const wrap = $(".hero__img-wrap");
    gsap.set(wrap, { xPercent: -50, x: 0 });
    hero.addEventListener("mousemove", (e) => {
      const mx = e.clientX / window.innerWidth - .5, my = e.clientY / window.innerHeight - .5;
      gsap.to(wrap, { x: mx * 26, scale: 1 + Math.abs(mx) * .015, transformOrigin: "50% 100%", duration: 1.2, ease: "power3.out" });
      gsap.to(".hero__role", { x: mx * -18, duration: 1.2, ease: "power3.out" });   // y belongs to the scroll parallax
    });
    hero.addEventListener("mouseleave", () => {
      gsap.to(wrap, { x: 0, scale: 1, duration: 1.2, ease: "power3.out" });
      gsap.to(".hero__role", { x: 0, duration: 1.2, ease: "power3.out" });
    });
  }

  /* ---------- Intro: loader (home) or transition-out ---------- */
  const loader = $(".loader");
  if (cameViaTransition) {
    $(".transition__text").textContent = body.classList.contains("is-case") ? ($(".case__title")?.textContent || page) : page;
    loader?.remove();
    gsap.timeline({ delay: .35, onStart: unlock, onComplete: () => { root.style.removeProperty("--tc"); store.del("ptc"); } })
      .set(transition, { y: 0 })
      .add(() => root.classList.remove("pt-enter"))
      .to(transition, { y: () => -window.innerHeight * 1.25, duration: .9, ease: "power3.inOut" })
      .to(".transition__curve--bottom", { height: 0, duration: .9, ease: "power3.inOut" }, "<")
      .add(pageIntro, "-=.5");
  } else if (loader) {
    const words = ["Hello", "হ্যালো", "Bonjour", "Ciao", "Olá", "やあ", "Hallå", "Guten tag", "Salam"];
    const text = $(".loader__text");
    const tl = gsap.timeline();
    tl.from(".loader__word", { opacity: 0, y: 20, duration: .5 });
    words.forEach((w, i) => tl.call(() => (text.textContent = w), null, i === 0 ? ">" : ">+=" + (i === 1 ? .55 : .14)));
    tl.to(loader, { yPercent: -100, duration: .9, ease: "power3.inOut", delay: .25, onStart: unlock })
      .to(".loader__curve", { height: 0, duration: .9, ease: "power3.inOut" }, "<")
      .add(pageIntro, "-=.45")
      .add(() => loader.remove());
  } else {
    unlock();
    pageIntro();
  }

  function pageIntro() {
    if ($(".hero")) {
      gsap.from(".hero__img", { opacity: 0, duration: 1.2, ease: "power2.out" });
      gsap.from(".marquee__text", { yPercent: 60, opacity: 0, duration: 1.2, ease: "power3.out" });
      gsap.from([".hero__location-text", ".hero__globe", ".hero__arrow", ".header"], { y: 30, opacity: 0, duration: 1, ease: "power3.out", stagger: .06, delay: .1 });
      // role types itself in letter by letter
      gsap.from($$(".hero__role .ch"), { yPercent: 80, rotateX: -90, opacity: 0, duration: .7, ease: "back.out(2)", stagger: .025, delay: .35 });
      gsap.from(".hero__scroll", { y: 20, opacity: 0, duration: .8, ease: "power3.out", delay: 1.1 });
    } else {
      gsap.from(".header", { y: 20, opacity: 0, duration: .8, ease: "power3.out" });
    }
  }

  /* ---------- Off-screen sections rest: their looping animations pause ---------- */
  const inView = (el, margin = "150px") => {
    const st = { on: true };
    if (el && "IntersectionObserver" in window) new IntersectionObserver(([e]) => { st.on = e.isIntersecting; el.classList.toggle("is-off", !e.isIntersecting); }, { rootMargin: margin }).observe(el);
    return st;
  };
  $$("main > section, .footer, .work-head").forEach((el) => inView(el));

  /* ---------- Hero marquee: direction follows scroll ---------- */
  const track = $(".marquee__track");
  if (track && !reduceMotion) {
    // one copy (1/3 of the track) every 22s; direction flips with scroll direction
    const speed = (100 / 3) / (22 * 60);
    const state = { dir: 1 };
    let xp = 0;
    const heroOn = inView($(".hero") || track);
    gsap.ticker.add((time, delta, frame) => {
      if (!heroOn.on) return;
      xp -= speed * state.dir * gsap.ticker.deltaRatio(60);
      if (xp <= -100 / 3) xp += 100 / 3;
      if (xp > 0) xp -= 100 / 3;
      gsap.set(track, { xPercent: xp });
    });
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => gsap.to(state, { dir: self.direction, duration: .5, overwrite: true }),
    });
    gsap.to(".hero__marquee, .hero__location, .hero__role", { y: -60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  /* ---------- Word-by-word heading reveals ---------- */
  $$(".split-reveal").forEach((el) => {
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const s = document.createElement("span"); s.textContent = part;
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    walk(el);
    gsap.from($$(".w > span", el), {
      yPercent: 110, duration: .9, ease: "power3.out", stagger: .018,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  /* ---------- Intro: words fill in as you scroll, inline pills pop ---------- */
  $$(".scrub-words").forEach((el) => {
    Array.from(el.childNodes).forEach((n) => {
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
        const s = document.createElement("span"); s.className = "sw"; s.textContent = part; frag.appendChild(s);
      });
      n.replaceWith(frag);
    });
    if (reduceMotion) { gsap.set($$(".sw", el), { opacity: 1 }); return; }
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 42%", scrub: .6 } });
    tl.to($$(".sw", el), { opacity: 1, stagger: .1, duration: .4, ease: "none" }, 0);
    $$(".inl", el).forEach((pill) => {
      const idx = Array.from(el.children).indexOf(pill);
      tl.fromTo(pill, { scale: 0, rotate: -12 }, { scale: 1, rotate: 0, duration: .5, ease: "back.out(2.2)" }, Math.max(0, idx * .1 - .2));
    });
  });

  /* ---------- About timeline: the line draws itself, each step lights up as it passes ---------- */
  $$(".t-list").forEach((list) => {
    const line = document.createElement("span"); line.className = "t-line"; list.prepend(line);
    if (reduceMotion) { gsap.set(line, { scaleY: 1 }); $$("li", list).forEach((li) => li.classList.add("is-on")); return; }
    gsap.to(line, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 55%", scrub: .5 } });
    $$("li", list).forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 62%", toggleClass: { targets: li, className: "is-on" }, end: "max" }));
  });

  /* ---------- Work page: cards rise in as they scroll into view ---------- */
  if ($(".work--page") && !reduceMotion) {
    const cards = $$(".work--page .work__item");
    gsap.set(cards, { opacity: 0, y: 70 });
    ScrollTrigger.batch(cards, {
      start: "top 92%", once: true,
      onEnter: (els) => {
        const fresh = els.filter((el) => !el.dataset.shown);
        fresh.forEach((el) => (el.dataset.shown = "1"));
        gsap.to(fresh, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: .1, overwrite: "auto" });
      },
    });
  }

  /* ---------- Bento stats: cards rise in, screenshots drift ---------- */
  if ($(".bento") && !reduceMotion) {
    gsap.from(".bento__card", { y: 80, opacity: 0, scale: .96, duration: 1.1, ease: "power3.out", stagger: .1,
      scrollTrigger: { trigger: ".bento", start: "top 85%" } });
    gsap.fromTo(".bento__fan", { yPercent: 18 }, { yPercent: -4, ease: "none", scrollTrigger: { trigger: ".bento", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(".bento__phones", { yPercent: 14 }, { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".bento", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(".bento__sites", { xPercent: 12 }, { xPercent: -2, ease: "none", scrollTrigger: { trigger: ".bento", start: "top bottom", end: "bottom top", scrub: true } });
  }

  /* ---------- Tech rows drift with scroll on top of their loop ---------- */
  // the two ribbons fly in from opposite sides, tilt into an X, then keep drifting apart
  if ($(".ribbons") && !reduceMotion) {
    const rb = { trigger: ".ribbons", start: "top bottom", end: "center 55%", scrub: 1 };
    // GSAP takes over the CSS rotate/translate, so the final tilt is set here (phones tilt a little more)
    const deg = window.matchMedia("(max-width: 600px)").matches ? 7 : 4.5;
    gsap.fromTo(".ribbon--a", { xPercent: -70, rotation: 0, opacity: 0 }, { xPercent: 0, rotation: deg, opacity: 1, ease: "power2.out", scrollTrigger: rb });
    gsap.fromTo(".ribbon--b", { xPercent: 70, rotation: 0, opacity: 0 }, { xPercent: 0, rotation: -deg, opacity: 1, ease: "power2.out", scrollTrigger: { ...rb } });
    const after = { trigger: ".ribbons", start: "center 55%", end: "bottom top", scrub: true };
    gsap.fromTo(".ribbon--a .ribbon__inner", { x: 0 }, { x: -120, ease: "none", scrollTrigger: after });
    gsap.fromTo(".ribbon--b .ribbon__inner", { x: 0 }, { x: 120, ease: "none", scrollTrigger: { ...after } });
  }

  /* ---------- Fade-up reveals ---------- */
  ScrollTrigger.batch(".reveal", {
    start: "top 92%",
    onEnter: (els) => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power3.out", stagger: .07, overwrite: true }),
  });
  gsap.set(".reveal", { opacity: 0 });
  ScrollTrigger.addEventListener("refresh", () => {
    $$(".reveal").forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) gsap.to(el, { opacity: 1, y: 0, duration: .6 }); });
  });

  /* ---------- Count-up numbers ---------- */
  $$("[data-count]").forEach((el) => {
    const end = +el.dataset.count, o = { v: 0 };
    el.textContent = "0";
    gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => (el.textContent = Math.round(o.v)) });
  });

  /* ---------- Sliding tile rows ---------- */
  // both rows loop forever in opposite directions so every project passes by;
  // scrolling speeds them up, hovering slows them a little so a tile is easy to click
  if ($(".slides")) {
    const flow = { boost: 0 };
    ScrollTrigger.create({ trigger: ".slides", start: "top bottom", end: "bottom top",
      onUpdate: (self) => { flow.boost = Math.min(8, Math.abs(self.getVelocity()) / 350); } });
    $$(".slides__row").forEach((row, r) => {
      const tiles = $$(".tile", row);
      tiles.forEach((t) => { const c = t.cloneNode(true); c.setAttribute("aria-hidden", "true"); c.tabIndex = -1; row.appendChild(c); });
      if (reduceMotion) return;
      const dir = r % 2 ? 1 : -1;
      const state = { hover: 1 };
      let period = 0, x = 0;
      const measure = () => { period = row.children[tiles.length].offsetLeft - row.children[0].offsetLeft; };
      measure();
      x = dir > 0 ? -period * .5 : 0;
      window.addEventListener("resize", measure);
      // the rows span the whole width, so the mouse is often over one: only ease off a little
      row.addEventListener("mouseenter", () => gsap.to(state, { hover: .45, duration: .6, ease: "power2.out" }));
      row.addEventListener("mouseleave", () => gsap.to(state, { hover: 1, duration: .8, ease: "power2.out" }));
      const rowOn = inView(row, "100px");
      gsap.ticker.add((time, dt) => {
        if (!rowOn.on) return;
        const base = window.innerWidth < 700 ? 38 : 70;          // px per second
        x += dir * base * (1 + flow.boost) * state.hover * (dt / 1000);
        if (x <= -period) x += period;
        if (x > 0) x -= period;
        gsap.set(row, { x });
      });
    });
    gsap.ticker.add(() => { flow.boost *= .94; });
  }

  /* ---------- Featured showcase: screens rise in 3D, chips pop, stage tilts ---------- */
  if ($(".showcase__stage") && !reduceMotion) {
    const stage = $(".showcase__stage");
    gsap.fromTo(".sc-screen--erp", { rotateX: 34, y: 160, scale: .86, opacity: .35 },
      { rotateX: 0, y: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top 90%", end: "center 60%", scrub: 1 } });
    gsap.fromTo(".sc-screen--crm", { rotateY: -24, x: 220, y: 140, opacity: 0 },
      { rotateY: 0, x: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top 75%", end: "center 55%", scrub: 1 } });
    gsap.from(".sc-chip", { scale: 0, opacity: 0, duration: .8, ease: "back.out(1.8)", stagger: .14,
      scrollTrigger: { trigger: stage, start: "top 40%", toggleActions: "play none none reverse" } });
    if (finePointer) {
      const tilt = $(".showcase__tilt");
      stage.addEventListener("mousemove", (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(tilt, { rotateY: x * 7, rotateX: -y * 6, duration: .9, ease: "power3.out" });
      });
      stage.addEventListener("mouseleave", () => gsap.to(tilt, { rotateY: 0, rotateX: 0, duration: 1.2, ease: "elastic.out(1, .5)" }));
    }
  }

  /* ---------- SaaS product tour: pinned, scroll-scrubbed walkthrough ---------- */
  const tour = $(".tour");
  if (tour && !reduceMotion) {
    // regions are fractions of the screenshot (x0, y0, x1, y1); z = zoom, c = zoom centre, cur = cursor target
    const S = [
      { app: 0, z: 1,    c: [.5, .5],      ring: [.184, .222, .985, .392], cur: [.72, .30] },
      { app: 0, z: 1.9,  c: [.4225, .498], ring: [.184, .42, .661, .576],  cur: [.627, .457] },
      { app: 0, z: 1.35, c: [.585, .722],  ring: [.184, .642, .985, .802], cur: [.563, .681] },
      { app: 1, z: 1,    c: [.5, .5],      ring: [.187, .136, .99, .356],  cur: [.716, .241] },
      { app: 1, z: 1.9,  c: [.385, .573],  ring: [.187, .378, .584, .769], cur: [.474, .543] },
      { app: 1, z: 1.9,  c: [.792, .573],  ring: [.594, .378, .99, .769],  cur: [.679, .578] },
    ];
    const N = S.length, pad = .006;
    const pct = (v) => (v * 100).toFixed(3) + "%";
    const frame = (s) => {
      const tx = gsap.utils.clamp(1 - s.z, 0, .5 - s.c[0] * s.z);
      const ty = gsap.utils.clamp(1 - s.z, 0, .5 - s.c[1] * s.z);
      const [x0, y0, x1, y1] = s.ring;
      return {
        canvas: { scale: s.z, xPercent: tx * 100, yPercent: ty * 100 },
        ring: { left: pct(x0 * s.z + tx - pad), top: pct(y0 * s.z + ty - pad), width: pct((x1 - x0) * s.z + pad * 2), height: pct((y1 - y0) * s.z + pad * 2) },
        cur: { left: pct(s.cur[0] * s.z + tx), top: pct(s.cur[1] * s.z + ty) },
      };
    };
    const canvas = $(".tour__canvas", tour), ring = $(".tour__ring", tour), cursor = $(".tour__cursor", tour);
    const ripple = $(".tour__ripple", tour), arrow = $(".tour__cursor svg", tour);
    const caps = $$(".tour__cap", tour), cards = $$(".tc", tour), tabs = $$(".tour__tabs li", tour);
    const fills = $$(".tour__tabs b", tour), num = $(".tour__num", tour);

    const f0 = frame(S[0]);
    gsap.set(canvas, f0.canvas);
    gsap.set(ring, { ...f0.ring, opacity: 0 });
    gsap.set(cursor, { left: "58%", top: "96%", opacity: 0 });
    gsap.set(caps.slice(1), { autoAlpha: 0, y: 26 });
    gsap.set(cards, { autoAlpha: 0, y: 40, scale: .92 });
    gsap.set(fills, { scaleX: 0 });

    // small animations inside each floating card
    const inner = [
      (tl, t) => tl.fromTo($(".tc-spark__line", cards[0]), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .45, ease: "none" }, t)
                   .fromTo($(".tc-spark__area", cards[0]), { opacity: 0 }, { opacity: 1, duration: .3 }, t + .15)
                   .fromTo($$(".tc__tags span", cards[0]), { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: .05, duration: .2 }, t + .2),
      (tl, t) => tl.fromTo($(".tc-chain__line b", cards[1]), { scaleY: 0 }, { scaleY: 1, duration: .4, ease: "none" }, t)
                   .fromTo($$(".tc-chain li i", cards[1]), { scale: 0 }, { scale: 1, stagger: .16, duration: .14, ease: "back.out(3)" }, t)
                   .fromTo($$(".tc-chain li em", cards[1]), { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: .16, duration: .14 }, t + .04)
                   .fromTo($(".tc-toast", cards[1]), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .15 }, t + .32),
      (tl, t) => tl.fromTo($$(".tc-mods span", cards[2]), { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, stagger: .045, duration: .16, ease: "back.out(2.5)" }, t),
      (tl, t) => tl.fromTo($$(".tc-note", cards[3]), { x: 50, opacity: 0 }, { x: 0, opacity: 1, stagger: .14, duration: .22, ease: "power3.out" }, t - .2),
      (tl, t) => tl.fromTo($$(".tc-funnel b", cards[4]), { scaleX: 0 }, { scaleX: 1, stagger: .08, duration: .3, ease: "power2.out" }, t),
      (tl, t) => tl.fromTo($$(".tc-donut circle:not(.tc-donut__track)", cards[5]), { strokeDasharray: "0 100" },
                     { strokeDasharray: (i, el) => getComputedStyle(el).getPropertyValue("--d").trim() + " 100", stagger: .1, duration: .22, ease: "none" }, t)
                   .fromTo($$(".tc-donut li", cards[5]), { opacity: 0, x: 10 }, { opacity: 1, x: 0, stagger: .06, duration: .15 }, t + .1),
    ];

    // plays on its own like a video and loops; 1 unit = 1s. Each step's animations finish by ~1.3s,
    // then it holds for 0.5s before the next step starts.
    const HOLD = .5, U = 1.3 + HOLD, END = N * U;
    const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power2.inOut" } });
    S.forEach((s, i) => {
      const f = frame(s), t = i * U;
      tl.fromTo(fills[i], { scaleX: 0 }, { scaleX: 1, duration: U, ease: "none" }, t);
      if (i > 0) {
        tl.to(caps[i - 1], { autoAlpha: 0, y: -26, duration: .22 }, t)
          .to(cards[i - 1], { autoAlpha: 0, y: -30, scale: .94, duration: .22 }, t)
          .to(caps[i], { autoAlpha: 1, y: 0, duration: .3 }, t + .18)
          .to(canvas, { ...f.canvas, duration: .55 }, t + .05)
          .to(ring, { ...f.ring, opacity: 0, duration: .3 }, t + .05)
          .to(ring, { opacity: 1, duration: .2 }, t + .45);
        if (s.app !== S[i - 1].app) {
          tl.to(".tour__shot--crm", { opacity: s.app, duration: .35 }, t + .05)
            .to(".tour__pill", { xPercent: s.app * 100, duration: .35, ease: "power3.inOut" }, t + .05)
            .to(".tour__url-a", { opacity: 1 - s.app, duration: .25 }, t + .1)
            .to(".tour__url-b", { opacity: s.app, duration: .25 }, t + .1);
        }
      } else {
        tl.to(ring, { opacity: 1, duration: .25 }, t + .1);
      }
      const ct = i === 0 ? t + .05 : t + .38;
      tl.to(cursor, { ...f.cur, opacity: 1, duration: .28, ease: "power3.inOut" }, ct)
        .to(arrow, { scale: .8, duration: .06, yoyo: true, repeat: 1, transformOrigin: "0 0" }, ct + .28)
        .fromTo(ripple, { scale: 0, opacity: .9 }, { scale: 1.4, opacity: 0, duration: .25, ease: "power1.out" }, ct + .28)
        .to(cards[i], { autoAlpha: 1, y: 0, scale: 1, duration: .28, ease: "back.out(1.6)" }, ct + .3);
      inner[i](tl, ct + .36);
    });
    // closing segment: glide back to the first frame so the loop restarts seamlessly
    tl.to(caps[N - 1], { autoAlpha: 0, y: -26, duration: .22 }, END)
      .to(cards[N - 1], { autoAlpha: 0, y: -30, scale: .94, duration: .22 }, END)
      .to(caps[0], { autoAlpha: 1, y: 0, duration: .3 }, END + .18)
      .to(canvas, { ...f0.canvas, duration: .55 }, END + .05)
      .to(ring, { ...f0.ring, opacity: 0, duration: .3 }, END + .05)
      .to(cursor, { left: "58%", top: "96%", opacity: 0, duration: .35 }, END + .05)
      .to(".tour__shot--crm", { opacity: 0, duration: .35 }, END + .05)
      .to(".tour__pill", { xPercent: 0, duration: .35, ease: "power3.inOut" }, END + .05)
      .to(".tour__url-a", { opacity: 1, duration: .25 }, END + .1)
      .to(".tour__url-b", { opacity: 0, duration: .25 }, END + .1)
      .to({}, { duration: .2 }, END + .6);

    const setStep = (k) => {
      if (tour._k === k) return;
      tour._k = k;
      tabs.forEach((li, j) => li.classList.toggle("is-active", j === k));
      num.textContent = String(k + 1).padStart(2, "0");
    };
    tl.eventCallback("onUpdate", () => {
      const t = tl.time();
      setStep(t >= END + .1 ? 0 : gsap.utils.clamp(0, N - 1, Math.floor((t - .15) / U)));
    });

    // play only while the tour is on screen; the button pauses/resumes like a video
    const playBtn = $(".tour__play", tour);
    let inView = false, userPaused = false;
    const sync = () => {
      (inView && !userPaused) ? tl.play() : tl.pause();
      playBtn?.classList.toggle("is-paused", userPaused);
      playBtn?.setAttribute("aria-label", userPaused ? "Play tour" : "Pause tour");
    };
    ScrollTrigger.create({ trigger: tour, start: "top 75%", end: "bottom 25%", onToggle: (self) => { inView = self.isActive; sync(); } });
    playBtn?.addEventListener("click", () => { userPaused = !userPaused; sync(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? tl.pause() : sync()));
    tabs.forEach((li, i) => $("button", li).addEventListener("click", () => {
      tl.time(i * U + .7);   // jump into that step just as its card appears
      userPaused = false; sync();
    }));

    // the window rises into place as the section scrolls in
    gsap.fromTo(".tour__window", { y: 140, rotateX: 22, scale: .9, opacity: .3 },
      { y: 0, rotateX: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: tour, start: "top 95%", end: "top top", scrub: 1 } });
    gsap.fromTo(".tour__head", { y: 60, opacity: 0 },
      { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: tour, start: "top 80%", end: "top 20%", scrub: 1 } });
  } else if (tour) {
    $$(".tour__tabs li", tour)[0]?.classList.add("is-active");
  }

  /* ---------- Journey: pinned horizontal scroll on desktop ---------- */
  const journey = $(".journey");
  if (journey) {
    const track = $(".journey__track", journey), stops = $$(".journey__stop", journey);
    const light = (x) => stops.forEach(st => st.classList.toggle("is-on", st.offsetLeft + 8 <= x));
    gsap.matchMedia().add("(min-width: 901px) and (pointer: fine)", () => {
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tw = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: journey, start: "top top", end: () => "+=" + dist(), pin: ".journey__pin", scrub: .6, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (st) => light(st.progress * dist() + window.innerWidth * .55),
        },
      });
      gsap.fromTo(".journey__line span", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: journey, start: "top top", end: () => "+=" + dist(), scrub: .6 } });
      return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); stops.forEach(st => st.classList.remove("is-on")); };
    });
    gsap.from(stops, { y: 40, opacity: 0, duration: .8, stagger: .06, ease: "power3.out", scrollTrigger: { trigger: journey, start: "top 70%" } });
  }

  /* ---------- Text scramble on hover (nav, menu, footer links) ---------- */
  if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!<>-_/[]{}=+*^?#";
    const scramble = (el) => {
      if (el._scr) return;
      const final = el.dataset.text || (el.dataset.text = el.textContent);
      el.style.minWidth = el.getBoundingClientRect().width + "px";
      let frame = 0; const total = final.length * 2 + 6;
      el._scr = setInterval(() => {
        frame++;
        el.textContent = [...final].map((ch, i) => ch === " " ? " " : (frame >= i * 2 + 6 ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
        if (frame >= total) { clearInterval(el._scr); el._scr = null; el.textContent = final; el.style.minWidth = ""; }
      }, 28);
    };
    // the side-menu links hold a dot + a bare text node: wrap the text so it can be scrambled
    $$(".side-menu__nav a").forEach(a => {
      const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
      if (tn) { const sp = document.createElement("span"); sp.className = "scr"; sp.textContent = tn.textContent.trim(); a.replaceChild(sp, tn); }
    });
    const targets = [[".nav-link", ".magnetic-inner"], [".side-menu__nav a", ".scr"], [".u-line", null], [".case__back", null]];
    targets.forEach(([sel, inner]) => $$(sel).forEach(a => {
      const el = inner ? $(inner, a) : a;
      if (el && !el.children.length) a.addEventListener("mouseenter", () => scramble(el));
    }));
  }

  /* ---------- Footer: title glow follows the cursor, back to top ---------- */
  $$(".footer").forEach(f => {
    const t = $(".footer__title", f);
    if (t && matchMedia("(pointer: fine)").matches) f.addEventListener("pointermove", e => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      t.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
    $(".footer__totop", f)?.addEventListener("click", () => lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }));
  });

  /* ---------- Rounded curve into the footer + footer parallax ---------- */
  const footer = $(".footer:not(.footer--slim)");
  if ($(".curve") && footer) {
    gsap.fromTo(".curve", { height: "12vh" }, { height: 0, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "top 30%", scrub: true } });
    gsap.from(".footer > .container", { y: -180, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true } });
  }

  /* ---------- Image parallax ---------- */
  $$(".parallax-img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- Project hover preview ---------- */
  const list = $("[data-preview]");
  const preview = $(".preview");
  const pCursor = $(".preview-cursor");
  if (list && preview && finePointer) {
    const items = $$(".work__item", list);
    const slider = $(".preview__slider", preview);
    slider.innerHTML = items.map((li) => `<div class="preview__slide" style="--c:${(P[li.dataset.id] || {}).color}">${mock(li.dataset.id, "420px")}</div>`).join("");   // hover preview card
    gsap.set([preview, pCursor], { xPercent: -50, yPercent: -50, scale: 0, visibility: "visible" });
    const px = gsap.quickTo(preview, "x", { duration: .8, ease: "power3" });
    const py = gsap.quickTo(preview, "y", { duration: .8, ease: "power3" });
    const cx = gsap.quickTo(pCursor, "x", { duration: .45, ease: "power3" });
    const cy = gsap.quickTo(pCursor, "y", { duration: .45, ease: "power3" });
    let active = false;
    const show = (on) => {
      if (on === active) return;
      active = on;
      gsap.to([preview, pCursor], { scale: on ? 1 : 0, duration: .4, ease: on ? "power3.out" : "power3.in", overwrite: "auto" });
      body.classList.toggle("preview-on", on);
    };
    let mx = -1, my = -1;
    window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; px(mx); py(my); cx(mx); cy(my); });
    items.forEach((li, i) => li.addEventListener("mouseenter", () => {
      if (list.classList.contains("is-grid")) return;
      slider.style.transform = `translateY(${-i * 100}%)`;
      show(true);
    }));
    list.addEventListener("mouseleave", () => show(false));
    // while scrolling the list moves under a still cursor: re-check what is under it
    const recheck = () => {
      if (mx < 0) return;
      const el = document.elementFromPoint(mx, my);
      const li = el && el.closest(".work__item");
      if (li && list.contains(li) && !list.classList.contains("is-grid")) li.dispatchEvent(new Event("mouseenter"));
      else show(false);
    };
    window.addEventListener("scroll", recheck, { passive: true });
    new MutationObserver(() => list.classList.contains("is-grid") && show(false)).observe(list, { attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- Research rows: preview card follows the cursor and tilts with its speed ---------- */
  const pp = $(".paper-preview");
  const ppList = $(".papers__list");
  if (pp && ppList && finePointer) {
    const track = $(".paper-preview__track", pp);
    gsap.set(pp, { xPercent: -50, yPercent: -50, scale: 0, visibility: "visible" });
    const qx = gsap.quickTo(pp, "x", { duration: .7, ease: "power3" });
    const qy = gsap.quickTo(pp, "y", { duration: .7, ease: "power3" });
    let on = false, lastX = 0;
    const show = (v) => {
      if (v === on) return;
      on = v;
      gsap.to(pp, { scale: v ? 1 : 0, duration: .45, ease: v ? "back.out(1.6)" : "power3.in", overwrite: "auto" });
      body.classList.toggle("preview-on", v);
    };
    ppList.addEventListener("mousemove", (e) => {
      qx(e.clientX); qy(e.clientY);
      gsap.to(pp, { rotation: gsap.utils.clamp(-8, 8, (e.clientX - lastX) * .5), duration: .6, ease: "power3.out", overwrite: "auto" });
      lastX = e.clientX;
    });
    $$(".paper-row[data-shot]", ppList).forEach((row) => row.addEventListener("mouseenter", (e) => {
      if (!on) { gsap.set(pp, { x: e.clientX, y: e.clientY }); lastX = e.clientX; }
      track.style.transform = `translateY(${-row.dataset.shot * 100}%)`;
      show(true);
    }));
    ppList.addEventListener("mouseleave", () => show(false));
    window.addEventListener("scroll", () => on && !ppList.matches(":hover") && show(false), { passive: true });
  }

  /* ---------- Custom cursor ---------- */
  if (finePointer && !reduceMotion) {
    const cur = document.createElement("div");
    cur.className = "cursor";
    body.appendChild(cur);
    const qx = gsap.quickTo(cur, "x", { duration: .25, ease: "power3" });
    const qy = gsap.quickTo(cur, "y", { duration: .25, ease: "power3" });
    window.addEventListener("mousemove", (e) => { qx(e.clientX); qy(e.clientY); cur.classList.add("is-on"); });
    document.addEventListener("mouseleave", () => cur.classList.remove("is-on"));
    const hoverSel = "a, button, [data-project], input, textarea, .chips span";
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest(hoverSel);
      cur.classList.toggle("is-hover", !!t);
      cur.classList.toggle("is-text", !!(t && t.matches("input, textarea")));
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer) {
    $$(".magnetic").forEach((el) => {
      const inner = $(".magnetic-inner", el);
      const strength = el.classList.contains("nav-link") ? .5 : .35;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        gsap.to(el, { x: x * strength, y: y * strength, duration: .6, ease: "power3.out" });
        inner && inner !== el && gsap.to(inner, { x: x * strength * .5, y: y * strength * .5, duration: .6, ease: "power3.out" });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, .3)" });
        inner && inner !== el && gsap.to(inner, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, .3)" });
      });
    });
  }

  updateMenuBtn();
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (P[hashId]) setTimeout(() => openProject(hashId, false), cameViaTransition ? 1300 : ($(".loader") ? 3200 : 300));
})();
