/* =========================================================
   Project data + CSS mockup renderer (used by main.js)
   Edit a project here and it updates everywhere:
   hover previews, tiles, work grid and the detail drawer.
   ========================================================= */
window.PROJECTS = {
  erp: {
    img: "assets/img/work/erp-app.webp", domain: "erp.brg1.io", fit: "left top",
    gallery: [["assets/img/work/erp-app.webp", "Dashboard: approvals, alerts and modules"], ["assets/img/work/erp.webp", "Executive overview across branches"]],
    title: "BridgeOne ERP", org: "Mariners Group", type: "Enterprise", cat: "enterprise",
    color: "#2B3A55", kind: "dash", label: "Inventory",
    role: "Junior Software Developer", services: "Inventory, Accounts, Production & more",
    stack: ["ERP", "Web", "Business workflows"],
    link: "https://erp.brg1.io",
    summary: "An enterprise resource planning platform that runs Mariners Group's day-to-day operations. I built every part of it except the Sales, Purchase, HRM and RTM modules: the dashboard, Inventory, Accounts, Production, Asset Management, Configuration, the multilayer approval engine, BRG Connect and My Workspace.",
    points: ["Built the dashboard, Inventory, Accounts and Production modules", "Built Asset Management, Configuration and My Workspace", "Built the multilayer approval engine and BRG Connect", "Troubleshooting and system stabilisation"],
  },
  crm: {
    img: "assets/img/work/crm-app.webp", domain: "crm.brg1.io", fit: "left top",
    gallery: [["assets/img/work/crm-app.webp", "Dashboard: lead funnel and acquisition channels"], ["assets/img/work/crm.webp", "Pipeline board and weekly follow-ups"]],
    title: "BridgeOne CRM", org: "Mariners Group", type: "Enterprise", cat: "enterprise",
    color: "#7A4E2D", kind: "crm", label: "Leads",
    role: "Junior Software Developer", services: "Lead management & Workflows",
    stack: ["CRM", "Web", "Workflows"],
    link: "https://crm.brg1.io",
    summary: "A customer relationship platform for tracking leads through the sales pipeline. I enhance lead-management features and business workflows and resolve issues to keep the system stable.",
    points: ["Lead-management feature enhancements", "Workflow updates for business teams", "Issue resolution and stabilisation"],
  },
  pos: {
    img: "assets/img/work/pos.webp", domain: "BridgeOne POS",
    title: "BridgeOne POS", org: "Mariners Group", type: "Enterprise", cat: "enterprise",
    color: "#1F6F4A", kind: "pos", label: "Checkout",
    role: "Junior Software Developer", services: "Retail & Business management",
    stack: ["POS", "Retail", "Digitisation"],
    summary: "A point-of-sale system for retail transactions and business management. I take part in POS development and the digitisation of retail and business operations.",
    points: ["Retail transaction workflows", "Business management features", "Digitising day-to-day store operations"],
  },
  "biniyog-app": {
    img: "assets/img/work/biniyog-app.webp",
    title: "Biniyog Club App", org: "Google Play", type: "Mobile", cat: "mobile",
    color: "#5B3FA0", kind: "phone", label: "Biniyog",
    role: "Mobile Developer", services: "Flutter & Dart",
    stack: ["Flutter", "Dart", "Google Play"],
    link: "https://play.google.com/store/search?q=Biniyog%20Club&c=apps", linkText: "Find on Google Play",
    summary: "A Flutter/Dart mobile application that I developed and published on Google Play.",
    points: ["Built end-to-end in Flutter and Dart", "Published on Google Play"],
  },
  ondeen: {
    img: "assets/img/work/ondeen.webp",
    title: "Ondeen User", org: "Google Play", type: "Mobile", cat: "mobile",
    color: "#B8433A", kind: "phone", label: "Ondeen",
    role: "Mobile Developer", services: "React Native",
    stack: ["React Native", "JavaScript", "Google Play"],
    link: "https://play.google.com/store/search?q=Ondeen%20User&c=apps", linkText: "Find on Google Play",
    summary: "A client mobile application that I developed with React Native and published on Google Play.",
    points: ["Cross-platform app with React Native", "Published on Google Play"],
  },
  bridgeone: {
    img: "assets/img/work/bridgeone.webp", domain: "brg1.io", link: "https://brg1.io",
    title: "BridgeOne", org: "Corporate", type: "Web", cat: "web", color: "#1C1D20", kind: "site", label: "BridgeOne",
    role: "Web Developer", services: "Web Development", stack: ["Corporate website"],
    summary: "Corporate website for BridgeOne — the ERP, CRM and custom software suite — presenting the products, solutions and demo booking.",
    points: ["Requirements and implementation with the team", "Ongoing maintenance"],
  },
  mariners: {
    img: "assets/img/work/mariners.webp", domain: "marinersgroup.com.bd", link: "https://marinersgroup.com.bd",
    title: "Mariners Group", org: "Corporate", type: "Web", cat: "web", color: "#34506B", kind: "site", label: "Mariners",
    role: "Web Developer", services: "Web Development", stack: ["Corporate website"],
    summary: "Corporate website for Mariners Group, presenting its business verticals, companies, media centre and careers.",
    points: ["Requirements and implementation with the team", "Ongoing maintenance"],
  },
  marineshadi: {
    img: "assets/img/work/marineshadi.webp", domain: "marineshadi.com", link: "https://marineshadi.com",
    title: "MarineShadi", org: "Matrimony platform", type: "Web", cat: "web", color: "#9C5B6E", kind: "site", label: "MarineShadi",
    role: "Web Developer", services: "Web Development", stack: ["Web platform"],
    summary: "An Islamic matrimonial platform for finding a life partner with privacy — biodata search by age, district and education.",
    points: ["Platform development", "Maintenance and support"],
  },
  "biniyog-web": {
    img: "assets/img/work/biniyog.webp", domain: "biniyogclub.com", link: "https://biniyogclub.com",
    title: "Biniyog Club", org: "Investment platform", type: "Web", cat: "web", color: "#3F7D5C", kind: "site", label: "Biniyog",
    role: "Web Developer", services: "Web Development", stack: ["Web platform"],
    summary: "A direct investment platform that lets people invest in vetted Bangladeshi businesses, alongside its published mobile app.",
    points: ["Platform development", "Works together with the mobile app"],
  },
  mohs: {
    img: "assets/img/work/mohs.webp", domain: "mohsgroupbd.com", link: "https://mohsgroupbd.com",
    title: "MOHS Group BD", org: "Business group", type: "Web", cat: "web", color: "#2B3A55", kind: "site", label: "MOHS Group",
    role: "Web Developer", services: "Web Development", stack: ["Corporate website"],
    summary: "Website for MOHS Group BD, a real-estate venture presenting properties, projects, maps and site-visit booking.",
    points: ["Website development", "Maintenance and support"],
  },
  sukherhat: {
    img: "assets/img/work/sukherhat.webp", domain: "sukherhat.com", link: "https://sukherhat.com",
    title: "Sukherhat", org: "E-commerce", type: "Web", cat: "web", color: "#B7862C", kind: "site", label: "Sukherhat",
    role: "Web Developer", services: "Web Development", stack: ["E-commerce"],
    summary: "An online grocery and snacks store with product categories, cart, order tracking and cash-on-delivery checkout.",
    points: ["Website development", "Maintenance and support"],
  },
  pantoa: {
    img: "assets/img/work/pantoa.webp", domain: "pantoabd.com", link: "https://pantoabd.com",
    title: "Pantoa BD", org: "Business", type: "Web", cat: "web", color: "#4E6A86", kind: "site", label: "Pantoa BD",
    role: "Web Developer", services: "Web Development", stack: ["Business website"],
    summary: "Website for Pantoa, a sweets and bakery brand, with an online shop, menu and franchise pages.",
    points: ["Website development", "Maintenance and support"],
  },
  "healthscope-bd": {
    img: "assets/img/work/healthscope-bd.webp",
    title: "HealthScope BD", org: "Academic", type: "Mobile", cat: "academic", color: "#1F6F4A", kind: "phone", label: "HealthScope",
    role: "Developer", services: "Flutter, Firebase & AI", stack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "AI"],
    summary: "An AI-powered epidemic tracker and health companion built with Flutter and Dart.",
    points: ["Symptom prediction", "Firebase Authentication and Cloud Firestore", "Disease reporting with real-time statistics"],
  },
  eyhouse: {
    img: "assets/img/work/eyhouse.webp",
    title: "EyHouse", org: "Academic", type: "Mobile", cat: "academic", color: "#6B5AA6", kind: "phone", label: "EyHouse",
    role: "Developer", services: "Flutter, Firebase & Maps", stack: ["Flutter", "Firebase", "Maps"],
    summary: "A Flutter property discovery platform backed by Firebase services.",
    points: ["Search and filtering", "In-app messaging", "Interactive maps"],
  },
  "healthscope-web": {
    img: "assets/img/work/healthscope-web.webp", domain: "localhost/healthscope",
    title: "HealthScope Web", org: "Academic", type: "Web", cat: "academic", color: "#2E7D74", kind: "site", label: "HealthScope",
    role: "Developer", services: "PHP, MySQL & JavaScript", stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "XAMPP"],
    summary: "A health and symptom-checking website.",
    points: ["Authentication and user profiles", "Health reporting"],
  },
  "diu-bus": {
    img: "assets/img/work/diu-bus.webp",
    title: "DIU Bus E-Ticketing", org: "Academic", type: "IoT", cat: "academic", color: "#B8433A", kind: "map", label: "DIU Bus",
    role: "UI Designer & Developer", services: "UI Design & IoT GPS", stack: ["UI Design", "IoT", "GPS"],
    summary: "An e-ticketing system for university buses with live tracking.",
    points: ["Designed the ticketing interface", "IoT-based GPS tracking prototype", "Real-time bus location monitoring"],
  },
};

/* ---------- CSS mockups ---------- */
window.mockHTML = function (id) {
  const p = window.PROJECTS[id] || {};
  const label = p.label || p.title || "";
  const r = (n, s = "<i></i>") => s.repeat(n);
  const bar = `<div class="mk-bar"><i></i><i></i><i></i><span class="mk-url"></span></div>`;
  const style = `style="--c:${p.color || "#1C1D20"}"`;

  if (p.img && (p.kind === "phone" || p.kind === "map")) {
    return `<div class="mock mock--phone mock--phone-shot" ${style}><span class="mk-notch"></span><img src="${p.img}" alt="${p.title} app screen" loading="lazy" decoding="async" /></div>`;
  }
  if (p.img) {
    return `<div class="mock mock--shot" ${style}><div class="mk-bar"><i></i><i></i><i></i><span class="mk-url">${p.domain || ""}</span></div><img src="${p.img}" alt="${p.title} screenshot" loading="lazy" decoding="async"${p.fit ? ` style="object-position:${p.fit}"` : ""} /></div>`;
  }
  if (p.kind === "phone" || p.kind === "map") {
    const inner = p.kind === "map"
      ? `<div class="mk-map"><svg viewBox="0 0 100 120" preserveAspectRatio="none"><path d="M12 110 C 20 80, 60 90, 55 60 S 85 30, 88 8"/></svg><b></b></div><div class="mk-row"><b></b><i></i></div>`
      : `<div class="mk-card"><i></i><i></i></div><div class="mk-row"><b></b><i></i></div><div class="mk-row"><b></b><i></i></div><div class="mk-row"><b></b><i></i></div>`;
    return `<div class="mock mock--phone" ${style}><span class="mk-notch"></span><div class="mk-screen"><p class="mk-app">${label}</p>${inner}<div class="mk-tab">${r(4)}</div></div></div>`;
  }
  if (p.kind === "pos") {
    return `<div class="mock" ${style}>${bar}<div class="mk-body"><div class="mk-pos"><p class="mk-title">${label}<span></span></p><div class="mk-grid">${r(6)}</div></div><div class="mk-cart"><p>Order</p>${r(5)}<b></b></div></div></div>`;
  }
  if (p.kind === "site") {
    return `<div class="mock" ${style}>${bar}<div class="mk-site"><div class="mk-nav"><b>${label}</b>${r(3)}<span></span></div><div class="mk-hero"><div><h4>${label}</h4><p><i></i><i></i></p><em></em></div><div class="mk-img"></div></div><div class="mk-cards">${r(3)}</div></div></div>`;
  }
  const side = `<aside class="mk-side"><b></b>${r(5)}</aside>`;
  if (p.kind === "crm") {
    return `<div class="mock" ${style}>${bar}<div class="mk-body">${side}<div class="mk-main"><p class="mk-title">${label}<span></span></p><div class="mk-kanban"><div class="mk-col">${r(3)}</div><div class="mk-col">${r(2)}</div><div class="mk-col">${r(3)}</div></div></div></div></div>`;
  }
  const bars = [45, 70, 55, 85, 60, 95, 75, 50].map((h) => `<i style="--h:${h}%"></i>`).join("");
  return `<div class="mock" ${style}>${bar}<div class="mk-body">${side}<div class="mk-main"><p class="mk-title">${label}<span></span></p><div class="mk-kpis">${r(3, "<span></span>")}</div><div class="mk-chart">${bars}</div></div></div></div>`;
};
