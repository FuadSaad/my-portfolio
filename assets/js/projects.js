/* =========================================================
   Project data + CSS mockup renderer (used by main.js & _src/build.py)
   Edit a project here and it updates everywhere:
   hover previews, tiles, work grid, detail drawer and work/<id>.html pages.
   ========================================================= */
window.PROJECTS = {
  erp: {
    img: "assets/img/work/erp-app.webp", domain: "erp.brg1.io", fit: "left top",
    gallery: [
      ["assets/img/work/erp-app.webp", "Dashboard: live KPIs, approvals, alerts and modules"],
      ["assets/img/work/erp.webp", "Executive overview across branches"],
      ["assets/img/work/pages/erp/inventory.webp", "Inventory & Stock Overview across warehouses"],
      ["assets/img/work/pages/erp/approvals.webp", "Multilayer Approval Chain & Production Queue"],
    ],
    pages: [
      {
        img: "assets/img/work/erp-app.webp",
        route: "erp.brg1.io/dashboard",
        title: "Unified ERP Dashboard & Approval Alerts",
        desc: "Real-time operational overview showing inventory value, dispatched units, sales targets, pending multi-layer approvals, and one-click access to all enterprise modules.",
      },
      {
        img: "assets/img/work/pages/erp/inventory.webp",
        route: "erp.brg1.io/inventory",
        title: "Inventory & Multi-Warehouse Stock Overview",
        desc: "Live stock valuation (৳4.82 Cr across 1,248 SKUs), category-wise valuation charts, Dhaka HQ / Gazipur / Chattogram warehouse utilization meters, and real-time stock movement logs.",
      },
      {
        img: "assets/img/work/pages/erp/approvals.webp",
        route: "erp.brg1.io/approvals",
        title: "Multilayer Approval Engine & Production Queue",
        desc: "Automated 4-tier document routing (Sales Manager → Inventory Verification → Finance Controller → Managing Director) paired with pending voucher queues and live production batch tracking.",
      },
      {
        img: "assets/img/work/erp.webp",
        route: "erp.brg1.io/overview",
        title: "Executive Multi-Branch Overview",
        desc: "Consolidated cross-branch reporting for management covering finance, stock valuation, production throughput, and departmental performance in a single login.",
      },
    ],
    highlights: [
      ["9+", "Core Modules Built"],
      ["Multi-Layer", "Approval Engine"],
      ["1 Login", "Unified Database"],
      ["Live", "In Daily Production"],
    ],
    title: "BridgeOne ERP", org: "Mariners Group", type: "Enterprise", cat: "enterprise",
    color: "#2B3A55", kind: "dash", label: "Inventory",
    role: "Junior Software Developer", services: "Inventory, Accounts, Production & more",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "ERP", "Business workflows"],
    link: "https://erp.brg1.io",
    summary: "An enterprise resource planning platform that runs Mariners Group's day-to-day operations. I built every part of it except the Sales, Purchase, HRM and RTM modules: the dashboard, Inventory, Accounts, Production, Asset Management, Configuration, the multilayer approval engine, BRG Connect and My Workspace.",
    points: [
      "Built the live dashboard, Inventory, Accounts and Production modules end to end",
      "Built Asset Management, system Configuration and personal My Workspace",
      "Engineered the multilayer approval engine and BRG Connect internal hub",
      "Ongoing troubleshooting, performance tuning and production stabilisation",
    ],
  },
  crm: {
    img: "assets/img/work/crm-app.webp", domain: "crm.brg1.io", fit: "left top",
    gallery: [
      ["assets/img/work/crm-app.webp", "Dashboard: lead funnel and acquisition channels"],
      ["assets/img/work/pages/crm/kanban.webp", "Visual Sales Pipeline Kanban Board"],
      ["assets/img/work/pages/crm/analytics.webp", "Sales Performance & Channel Attribution"],
      ["assets/img/work/crm.webp", "Activity board and weekly follow-ups"],
    ],
    pages: [
      {
        img: "assets/img/work/crm-app.webp",
        route: "crm.brg1.io/dashboard",
        title: "CRM Command Center & Live Funnel",
        desc: "Tracks suspect pool, active leads, booked meetings, pipeline value, stage-by-stage conversion funnel (MQL → Demo → Opportunity → Client), and source channel attribution.",
      },
      {
        img: "assets/img/work/pages/crm/kanban.webp",
        route: "crm.brg1.io/pipeline",
        title: "Visual Deal Pipeline Kanban Board",
        desc: "Drag-and-drop deal stages across MQL / Suspect, Demo / Meeting, Proposal Sent, and Won Deals with Team View / My View toggles, BDT deal values, win probabilities, and owner assignments.",
      },
      {
        img: "assets/img/work/pages/crm/analytics.webp",
        route: "crm.brg1.io/analytics",
        title: "Channel Attribution & Team Performance",
        desc: "Quarterly conversion rate, average deal cycle, multi-stage funnel drop-off analysis, acquisition source donut breakdown, and individual sales rep follow-up leaderboards.",
      },
      {
        img: "assets/img/work/crm.webp",
        route: "crm.brg1.io/activities",
        title: "Daily Activity & Follow-Up Schedule",
        desc: "Team and personal views for business-development teams to manage daily calls, scheduled follow-ups, proposals, and deal progression.",
      },
    ],
    highlights: [
      ["4-Stage", "Conversion Funnel"],
      ["Team & My", "Dual Views"],
      ["Real-Time", "Channel Attribution"],
      ["Live", "In Daily Use"],
    ],
    title: "BridgeOne CRM", org: "Mariners Group", type: "Enterprise", cat: "enterprise",
    color: "#7A4E2D", kind: "crm", label: "Leads",
    role: "Junior Software Developer", services: "Lead management & Workflows",
    stack: ["Next.js", "Node.js", "PostgreSQL", "CRM", "Workflows"],
    link: "https://crm.brg1.io",
    summary: "A customer relationship platform for tracking leads through the sales pipeline. I enhance lead-management features and business workflows and resolve issues to keep the system stable.",
    points: [
      "Lead-management feature enhancements and stage tracking",
      "Workflow updates tailored for business-development teams",
      "Issue resolution, debugging and system stabilisation",
    ],
  },
  pos: {
    img: "assets/img/work/pos.webp", domain: "pos.brg1.io",
    pages: [
      {
        img: "assets/img/work/pages/pos/terminal.webp",
        route: "pos.brg1.io/terminal",
        title: "Retail Checkout & Billing Terminal",
        desc: "Touchscreen-ready checkout counter with barcode SKU search, category tabs, live stock counts, itemized cart with VAT & discounts, and instant Cash, bKash, Card, or Split payment.",
      },
      {
        img: "assets/img/work/pages/pos/analytics.webp",
        route: "pos.brg1.io/sales-dashboard",
        title: "Multi-Outlet Sales & Shift Settlement",
        desc: "Real-time daily revenue tracking across 8 outlets, hourly sales curve, Cash vs bKash/Card/Nagad payment mix, and automated cashier drawer reconciliation.",
      },
      {
        img: "assets/img/work/pages/pos/inventory.webp",
        route: "pos.brg1.io/stock-sync",
        title: "Store Inventory & Live ERP Stock Sync",
        desc: "Instant bidirectional stock synchronization with BridgeOne ERP, low-stock reorder alerts, one-click warehouse transfer requests, and barcode label printing.",
      },
      {
        img: "assets/img/work/pages/pos/checkout-legacy.webp",
        route: "pos.brg1.io/counter",
        title: "Quick-Tap Counter & Loyalty Mode",
        desc: "High-speed grocery & bakery counter view supporting walk-in loyalty phone lookup, instant quantity steppers, and rapid cash/bKash receipt printing.",
      },
    ],
    highlights: [
      ["8 Outlets", "Multi-Branch Sync"],
      ["Cash · bKash", "Card & Split Pay"],
      ["Live ERP", "Real-Time Stock Sync"],
      ["Internal", "Production Suite"],
    ],
    title: "BridgeOne POS", org: "Mariners Group", type: "Enterprise", cat: "enterprise",
    color: "#1F6F4A", kind: "pos", label: "Checkout",
    role: "Junior Software Developer", services: "Retail & Business management",
    stack: ["POS", "Next.js", "Node.js", "Retail", "Digitisation"],
    summary: "A point-of-sale system for retail transactions and business management. I take part in POS development and the digitisation of retail and business operations.",
    points: [
      "Retail checkout and billing transaction workflows",
      "Store inventory and business management features",
      "Digitising day-to-day branch and outlet operations",
    ],
  },
  "bridgeone-app": {
    img: "assets/img/work/bridgeone-app.webp",
    title: "BridgeOne RTM App", org: "Mariners Group", type: "Mobile", cat: "mobile",
    color: "#2563EB", kind: "phone", label: "BridgeOne RTM",
    role: "Mobile & Software Developer", services: "Field Sales (RTM) & HR Mobile App",
    stack: ["Flutter", "Dart", "OpenStreetMap", "GPS", "REST APIs", "ERP Integration"],
    summary: "Enterprise companion mobile app for Mariners Group's field sales representatives and employees — uniting Route to Market (Retail Orders, Collections, Deliveries, Outlet Setup, Distributor Stock) with full HR & GPS-verified Attendance backed by BridgeOne ERP.",
    highlights: [
      ["RTM + HR", "All-in-One Field App"],
      ["GPS + Map", "Verified Day-In Punch"],
      ["6 RTM", "Retail & Sales Flows"],
      ["10 HR", "Payroll & Leave Tools"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/bridgeone-app/home.webp",
        route: "Home · Quick Access",
        title: "Home Dashboard & Illustrated Field Header",
        desc: "Branded Mariners Group home screen featuring an illustrated local retail shop banner, customizable Quick Access shortcuts (Retail Order, Retail Collection, Attendance, Outlet Setup), All Menu modules, and a 5-tab bottom bar with central + Create button.",
      },
      {
        img: "assets/img/work/pages/bridgeone-app/rtm.webp",
        route: "Route to Market (RTM)",
        title: "Route to Market Field Sales Suite",
        desc: "Dedicated field-force workflow hub covering Retail Order, Retail Collection, Retail Delivery, Outlet Setup, RTM Sales Analytics, and live Distributor Stock visibility.",
      },
      {
        img: "assets/img/work/pages/bridgeone-app/hr.webp",
        route: "HR & Payroll Module",
        title: "Complete HR, Attendance & Leave Suite",
        desc: "Employee self-service hub with grid/list view switching for Payroll Dashboard, Attendance, Daily Attendance, Attendance Calendar, Remote Attendance, Leave Application, Movement Application, Employee Directory, Visit Tracker, and Notice Board.",
      },
      {
        img: "assets/img/work/pages/bridgeone-app/quick-create.webp",
        route: "Quick Create Sheet",
        title: "One-Tap Radial Action Menu",
        desc: "Floating frosted quick-action overlay triggered from the central + button, letting field reps instantly punch Day In, create a Retail Order, or register a new Outlet Setup from anywhere in the app.",
      },
      {
        img: "assets/img/work/pages/bridgeone-app/attendance.webp",
        route: "GPS Attendance · Map",
        title: "Device & GPS-Verified Attendance Punch",
        desc: "Live clock and date with Phone Registered and Location Registered security checks, embedded OpenStreetMap showing exact GPS accuracy (±21m) and lat/long coordinates, one-tap Day In button, and Today's Punches history.",
      },
      {
        img: "assets/img/work/pages/bridgeone-app/drawer.webp",
        route: "Profile & App Drawer",
        title: "Sales Rep Profile & Company Switcher",
        desc: "Slide-out drawer displaying sales rep identity (SR ID), Mariners Group company context, collapsible HR and Route to Market module trees, account security, notifications, and app version.",
      },
    ],
    points: [
      "Built the unified mobile interface connecting field Route-to-Market workflows with HR & Attendance",
      "Implemented device-bound and GPS-verified Day In / Day Out attendance with live OpenStreetMap preview",
      "Engineered quick-access retail ordering, collection, outlet onboarding and distributor stock modules",
      "Integrated live REST API sync with the BridgeOne ERP backend for Mariners Group teams",
    ],
  },
  confatlas: {
    img: "assets/img/work/confatlas.webp", domain: "confatlas.online", link: "https://www.confatlas.online",
    title: "ConfAtlas", org: "Own Product · Academic & AI Platform", type: "Web & AI", cat: "web",
    color: "#0F6B54", kind: "site", label: "ConfAtlas",
    role: "Creator & Full-Stack Developer", services: "Full-Stack SaaS, AI Pipeline & UI/UX",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Gemini AI", "Cheerio", "Vercel"],
    summary: "An academic and professional conference deadline directory for researchers in Bangladesh and worldwide — uniting verified CFP deadlines, IEEE/Scopus filtering, 3-way conference comparison, Google & Apple Calendar (.ics) sync, a personal paper submission tracker, a peer-feedback Research Paper Feed, and Gemini AI-assisted conference submission.",
    highlights: [
      ["130+", "Open Calls for Papers"],
      ["6-Hr Sync", "AI & Official Verification"],
      ["Compare 3", "Side-by-Side & Tracker"],
      ["Live .ics", "Google & Apple Calendar"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/confatlas/home.webp",
        route: "confatlas.online/",
        url: "https://www.confatlas.online/",
        title: "Homepage, Live Counts & Smart Search",
        desc: "Shows live counts of open calls for papers and deadlines closing within 14 days alongside Dhaka & Anywhere-on-Earth clocks, instant search by topic/acronym/city/organizer, and filters for discipline, country, format and IEEE/Scopus indexing sorted by nearest deadline.",
      },
      {
        img: "assets/img/work/pages/confatlas/bangladesh.webp",
        route: "confatlas.online/bangladesh",
        url: "https://www.confatlas.online/bangladesh",
        title: "Bangladesh Conferences & University Directory",
        desc: "Dedicated national directory tracking conferences across Dhaka, Chattogram and leading Bangladeshi universities & societies (BUET, DU, CUET, KUET, RUET, SUST, NSU, BAU, IEEE BD, icddr,b, BSMMU) with a live 6-hour auto-refreshing .ics calendar feed.",
      },
      {
        img: "assets/img/work/pages/confatlas/detail.webp",
        route: "confatlas.online/conferences/ieee-ceepe-2027-f0f2c2",
        url: "https://www.confatlas.online/conferences/ieee-ceepe-2027-f0f2c2",
        title: "Verified Conference Details & Calendar Export",
        desc: "Displays paper submission countdown, event dates, location, 'Checked' badge for official-website verification, direct link to the organizer's CFP notice, one-click Add to Google Calendar, side-by-side Compare (up to 3), and Tracker bookmarking.",
      },
      {
        img: "assets/img/work/pages/confatlas/calendar.webp",
        route: "confatlas.online/calendar",
        url: "https://www.confatlas.online/calendar",
        title: "Monthly Deadlines Calendar & Live .ics Subscription",
        desc: "Visual monthly calendar placing paper deadlines and conference dates side by side with field and Bangladesh-only filters, plus one-click copy/download of a live .ics feed that auto-refreshes every 6 hours in Google or Apple Calendar.",
      },
      {
        img: "assets/img/work/pages/confatlas/feed.webp",
        route: "confatlas.online/feed",
        url: "https://www.confatlas.online/feed",
        title: "Research Paper Community Feed",
        desc: "Text-only community feed where researchers publish paper titles and abstracts to receive peer ratings, likes, constructive comments and bell notifications — complete with post editing, sharing, deletion and flag-based content moderation.",
      },
      {
        img: "assets/img/work/pages/confatlas/submit.webp",
        route: "confatlas.online/submit",
        url: "https://www.confatlas.online/submit",
        title: "Submit a Conference with AI URL Auto-Fill",
        desc: "Paste any official call-for-papers webpage link and click 'Fill in the form' — the server scrapes the page with Cheerio and parses titles, cities and dates with Gemini AI so organizers and researchers can verify and submit for review in seconds.",
      },
    ],
    points: [
      "Architected and built ConfAtlas end-to-end with Next.js 16, React 19, TypeScript, Drizzle ORM and Neon PostgreSQL",
      "Built the automated 6-hour conference sync & AI discovery pipeline that verifies dates against official conference websites before publishing",
      "Implemented Gemini AI + Cheerio URL auto-fill on the Submit form, 3-conference comparison, live .ics calendar feeds and Google Calendar export",
      "Engineered free user accounts syncing bookmarked Tracker stages (Drafting, Submitted, Accepted + notes) and the peer-reviewed Research Paper Feed with notifications and moderation",
    ],
  },
  abe: {
    img: "assets/img/work/abe.webp", domain: "abebd.org", link: "https://www.abebd.org",
    title: "Academy of Business Excellence", org: "Executive Education · Instructor, Web & Brand", type: "Web & Brand", cat: "web",
    color: "#007664", kind: "site", label: "ABE",
    role: "Instructor, Web Developer & Brand Designer", services: "Teaching, Website & Logo Design",
    stack: ["Next.js", "React", "Tailwind CSS", "Logo & Brand Design", "Instruction", "Vercel"],
    summary: "Executive education platform, custom brand identity (logo & visual system) and faculty instruction at the Academy of Business Excellence (ABE) — featuring cohort-based diplomas, live Dhaka evening classes, a 30-second career programme finder, corporate training plans, and QR-verified credentials.",
    highlights: [
      ["Instructor", "Teaching Faculty at ABE"],
      ["Custom Logo", "Designed Brand Identity"],
      ["10+ Courses", "Live & Recorded Batches"],
      ["Corporate", "Custom Team Training"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/abe/home.webp",
        route: "abebd.org/",
        url: "https://www.abebd.org/",
        title: "Executive Academy Homepage",
        desc: "Authoritative emerald-and-gold hero ('Business Skills Built for Real Work.') highlighting evening cohorts for working professionals, live batch countdowns, faculty profiles, and consultation booking.",
      },
      {
        img: "assets/img/work/pages/abe/courses.webp",
        route: "abebd.org/courses",
        url: "https://www.abebd.org/courses",
        title: "Filterable Courses & Diplomas Catalogue",
        desc: "Multi-facet course explorer supporting category, fee type, live vs recorded format filtering, search, and side-by-side comparison across HRM, Financial Modelling, Power BI, Supply Chain, and Applied AI.",
      },
      {
        img: "assets/img/work/pages/abe/programmes.webp",
        route: "abebd.org/programmes",
        url: "https://www.abebd.org/programmes",
        title: "Programmes & 30-Second Career Finder",
        desc: "Interactive 3-question programme recommender and side-by-side comparison of Executive Diplomas, Professional Certificates, and Short Courses tailored to each learner's schedule.",
      },
      {
        img: "assets/img/work/pages/abe/corporate-training.webp",
        route: "abebd.org/corporate-training",
        url: "https://www.abebd.org/corporate-training",
        title: "Corporate Training & Team Upskilling",
        desc: "B2B corporate training portal outlining skills-gap diagnostics, flexible hybrid/on-site delivery, measurable competency reports, and custom training plan inquiries.",
      },
      {
        img: "assets/img/work/pages/abe/brand-identity.webp",
        route: "ABE Brand Identity & Logo System",
        title: "Custom Logo & Visual Identity (Designed by Me)",
        desc: "Original geometric lowercase 'abe' wordmark with an angled ascender on 'b' conveying upward executive growth — delivered in primary white-on-emerald (#007664), light-surface, and compact mark lockups.",
      },
    ],
    points: [
      "Serve as an Instructor at Academy of Business Excellence (ABE), teaching and mentoring learners in practical technology & AI workflows",
      "Designed the complete Academy of Business Excellence (ABE) logo system and emerald-teal brand identity",
      "Built the full Next.js academy website with live/recorded course filtering and programme comparison",
      "Implemented the interactive 30-Second Career Programme Finder and corporate training inquiry workflow",
    ],
  },
  "brg-creative": {
    img: "assets/img/work/brg-creative.webp", domain: "facebook.com/brgone", link: "https://www.facebook.com/brgone/", linkText: "View live samples on Facebook",
    title: "AI Videos, Posters & Group Strategy", org: "BridgeOne · Mariners · MOHS · MarinoZZ", type: "Brand & AI Media", cat: "creative",
    color: "#1D4ED8", kind: "site", label: "Creative & IT",
    role: "Creative Technologist, Strategist & IT Support", services: "AI Video, Poster Design, Business Dev & Full IT",
    stack: ["AI Video Production", "Claude AI Workflows", "Poster Design", "Logo & Brand Design", "Business Development", "Full IT Support"],
    summary: "End-to-end creative media, branding, business development ideation and IT support across Mariners Group, MOHS Group and MarinoZZ Group — including 21+ AI-assisted SaaS explainer reels (crafted with Claude & AI video tools) and bilingual marketing posters live on facebook.com/brgone.",
    highlights: [
      ["21+ Reels", "AI-Assisted SaaS Videos"],
      ["10K+", "BridgeOne FB Followers"],
      ["3 Groups", "Business Dev Ideation"],
      ["Full IT", "End-to-End Support"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/brg-creative/reels.webp",
        route: "facebook.com/brgone/reels",
        url: "https://www.facebook.com/brgone/reels/",
        title: "AI-Powered Motion Videos & Product Reels",
        desc: "21+ Bengali and English SaaS product reels for BridgeOne ERP (Kanban boards, unified accounting), HRM (ZKTeco biometric punch & payroll), CRM (+42% sales growth), POS and RTM App — scripted and produced using Claude AI & generative video workflows.",
      },
      {
        img: "assets/img/work/pages/brg-creative/posters.webp",
        route: "facebook.com/brgone/photos",
        url: "https://www.facebook.com/brgone/photos/",
        title: "Bilingual Marketing Posters & Brand Banners",
        desc: "High-conversion corporate SaaS posters, campaign banners and product visuals featuring clean laptop/mobile UI mockups for BridgeOne ERP, Smart CRM, Field Sales App and Custom Software services.",
      },
      {
        img: "assets/img/work/pages/abe/brand-identity.webp",
        route: "abebd.org · Brand Identity",
        url: "https://www.abebd.org/",
        title: "Brand & Logo Design — ABE Identity System",
        desc: "Original geometric brand identity and multi-variant logo lockups designed from scratch for the Academy of Business Excellence alongside its full web platform.",
      },
      {
        img: "assets/img/work/pages/brg-creative/strategy-it.webp",
        route: "Mariners · MOHS · MarinoZZ",
        title: "Business Development Strategy & Full IT Support",
        desc: "Product & digital growth ideation for Mariners Group, MOHS Group (Venice City & SAKAN Wood) and MarinoZZ Group — paired with full hands-on IT support, hosting/DNS, troubleshooting and team onboarding.",
      },
    ],
    points: [
      "Scripted and produced 21+ AI-assisted promotional reels and motion UI explainers with Claude & AI tools",
      "Designed bilingual marketing posters, campaign graphics and custom logos (including Academy of Business Excellence)",
      "Contributed business development ideas and digital product strategies for Mariners Group, MOHS Group and MarinoZZ Group",
      "Delivered full end-to-end IT support, software maintenance, hosting management and operational troubleshooting",
    ],
  },
  sakanwood: {
    img: "assets/img/work/sakanwood.webp", domain: "sakanwood.com", link: "https://www.sakanwood.com",
    title: "SAKAN Industries", org: "Solid Wood Furniture", type: "Web", cat: "web",
    color: "#5C3D2E", kind: "site", label: "SAKAN",
    role: "Web Developer", services: "E-commerce & Brand Showcase",
    stack: ["Next.js", "React", "Tailwind CSS", "E-commerce", "Vercel"],
    summary: "Handcrafted solid Mahogany and Chittagong Segun wood furniture showcase and e-commerce store for SAKAN Industries Limited, featuring 40 furniture designs with live wood-type pricing, Shop the Room interactive spaces, and a craftsmanship wood guide.",
    highlights: [
      ["40", "Solid Wood Designs"],
      ["2 Woods", "Mahogany & Segun Toggle"],
      ["6", "Furniture Categories"],
      ["100%", "Kiln-Seasoned Timber"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/sakanwood/home.webp",
        route: "sakanwood.com/",
        url: "https://www.sakanwood.com/",
        title: "Homepage & Global Wood Switcher",
        desc: "Editorial hero ('Crafted for life. Cherished for generations.') with a persistent header wood-type switcher that toggles live pricing and finishes between Mahogany and Segun across the entire store.",
      },
      {
        img: "assets/img/work/pages/sakanwood/collection.webp",
        route: "sakanwood.com/collection",
        url: "https://www.sakanwood.com/collection",
        title: "All 40 Solid Wood Designs Catalog",
        desc: "Filterable catalog covering Bedroom, Living & Decor, Dining & Kitchen, Office & Study, Kids & Utility, and Solid Doors — complete with instant search, wishlist, dimensions, and dual-wood pricing.",
      },
      {
        img: "assets/img/work/pages/sakanwood/room-view.webp",
        route: "sakanwood.com/room-view",
        url: "https://www.sakanwood.com/room-view",
        title: "Shop the Room — Curated Spaces",
        desc: "Interactive room-by-room showcase (Master Bedroom Suite, Grand Dining Ensemble, Executive Director Suite) where buyers inspect pieces directly inside styled interiors.",
      },
      {
        img: "assets/img/work/pages/sakanwood/wood-guide.webp",
        route: "sakanwood.com/wood-guide",
        url: "https://www.sakanwood.com/wood-guide",
        title: "Mahogany vs Segun Wood & Craft Guide",
        desc: "Educational buyer's guide comparing Mahogany and Segun grain and durability, solid wood vs veneer inspection tips, kiln-drying and mortise-and-tenon joinery steps, and wood care.",
      },
    ],
    points: [
      "Built the responsive editorial storefront with a global Mahogany / Segun pricing switcher",
      "Implemented the 40-model filterable catalog with room categories, search and saved wishlist",
      "Created the interactive Shop the Room experience and dedicated Wood Guide",
      "Optimised product imagery, SEO metadata and fast deployment on Vercel",
    ],
  },
  marinozz: {
    img: "assets/img/work/marinozz.webp", domain: "marinozzfood.com", link: "https://www.marinozzfood.com",
    title: "MarinoZZ Restaurant", org: "Multicuisine Dining", type: "Web", cat: "web",
    color: "#9B1C2E", kind: "site", label: "MarinoZZ",
    role: "Web Developer", services: "Restaurant Web Platform",
    stack: ["React", "Vite", "Tailwind CSS", "Interactive Calculator", "Vercel"],
    summary: "Multicuisine restaurant web platform for MarinoZZ across Mirpur 14, Badda, and Sirajganj — showcasing 142 dishes across six world cuisines, an interactive Feast Tray & bill estimator, a Zero-Hall-Charge party budget calculator, branch comparison, and online table booking.",
    highlights: [
      ["142", "Multicuisine Dishes"],
      ["6", "World Cuisines"],
      ["3", "Branches in BD"],
      ["৳0", "Party Hall Charge"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/marinozz/home.webp",
        route: "marinozzfood.com/",
        url: "https://www.marinozzfood.com/",
        title: "Homepage & Branch-Aware Hero",
        desc: "Atmospheric dining hero ('Six world cuisines, one unforgettable table') featuring quick cuisine jump links, a live branch switcher (Mirpur 14, Badda, Sirajganj), Feast Tray counter, and instant Reserve CTA.",
      },
      {
        img: "assets/img/work/pages/marinozz/menu.webp",
        route: "marinozzfood.com/menu",
        url: "https://www.marinozzfood.com/menu",
        title: "142-Dish Interactive Multicuisine Menu",
        desc: "Full searchable menu grouped across Thai & Asian, Continental, Pakistani & Indian, Seafood, Deshi Platters, and Cafe & Desserts, with spicy/new-arrival tags, printable PDF menu, and Feast Tray builder.",
      },
      {
        img: "assets/img/work/pages/marinozz/parties.webp",
        route: "marinozzfood.com/parties",
        url: "https://www.marinozzfood.com/parties",
        title: "Zero-Hall-Charge Parties & Budget Calculator",
        desc: "Interactive celebration planner where guests pick a branch, occasion type, and guest count to calculate an exact live event quote with complimentary hall, sound system, big-screen TV, and kids zone.",
      },
      {
        img: "assets/img/work/pages/marinozz/branches.webp",
        route: "marinozzfood.com/branches",
        url: "https://www.marinozzfood.com/branches",
        title: "Branches & Family Facilities Guide",
        desc: "Side-by-side comparison of Mirpur 14 (150+ guests), Badda (120+ guests), and Sirajganj (120+ guests) highlighting family-first amenities like prayer rooms, baby feeding rooms, library zone, and party lounges.",
      },
    ],
    points: [
      "Built the interactive 142-dish multicuisine menu with cuisine filters, search and Feast Tray estimator",
      "Engineered the live Zero-Hall-Charge celebration budget calculator with instant quote summaries",
      "Developed the multi-branch switcher, branch comparison guide and table reservation flows",
      "Crafted responsive dark-and-light dining UI deployed for fast mobile and desktop performance",
    ],
  },
  mohs: {
    img: "assets/img/work/mohs.webp", domain: "mohsrealestate.com", link: "https://www.mohsrealestate.com",
    title: "MOHS Venice City", org: "MOHS Group BD", type: "Web", cat: "web",
    color: "#1B3A5C", kind: "site", label: "MOHS Group",
    role: "Web Developer", services: "Real Estate Platform & Interactive Map",
    stack: ["Next.js", "Tailwind CSS", "Interactive Maps", "3D City", "Bilingual (EN/BN)", "Vercel"],
    summary: "Bilingual (English & Bangla) real-estate platform for MOHS Group's waterfront township — MOHS Venice City and MOHS Islamic City, 3 minutes from 300 Feet Expressway — featuring an interactive 240-plot masterplan map, 3D city explorer, flat floor plans, and site-visit booking.",
    highlights: [
      ["240+", "Waterfront Plots"],
      ["127", "Plots & 4 Towers"],
      ["EN / বাংলা", "Full Bilingual UI"],
      ["2D & 3D", "Masterplan Explorer"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/mohs/home.webp",
        route: "mohsrealestate.com/",
        url: "https://www.mohsrealestate.com/",
        title: "MOHS Venice City Waterfront Homepage",
        desc: "Panoramic township hero ('Waterfront living, 3 minutes from 300 Feet.') with key development metrics, Bangla/English toggle, legal-document transparency, and direct entry to the masterplan and 3D explorer.",
      },
      {
        img: "assets/img/work/pages/mohs/interactive-map.webp",
        route: "mohsrealestate.com/interactive-map",
        url: "https://www.mohsrealestate.com/interactive-map",
        title: "Interactive 240-Plot Masterplan Map",
        desc: "Clickable township masterplan supporting Venice City and Islamic City, allowing buyers to filter plots by katha size (4 to 46 katha), road width, lake proximity, and nearby mosque/school landmarks.",
      },
      {
        img: "assets/img/work/pages/mohs/plots.webp",
        route: "mohsrealestate.com/plots",
        url: "https://www.mohsrealestate.com/plots",
        title: "Plot Directory (4 to 46 Katha)",
        desc: "Structured residential and avenue plot inventory showing exact plot numbers, road widths, lakeside availability, and direct 0% developer installment details.",
      },
      {
        img: "assets/img/work/pages/mohs/flats.webp",
        route: "mohsrealestate.com/flats",
        url: "https://www.mohsrealestate.com/flats",
        title: "Flats in MOHS Islamic City",
        desc: "Apartment showcase for 2, 3, and 4-bedroom flats (1,250 to 2,500 sq ft) beside the lake and central mosque, with floor plans, building comparisons, and downloadable PDFs.",
      },
    ],
    points: [
      "Built the bilingual (English & Bangla) real-estate platform for MOHS Venice City and Islamic City",
      "Integrated the interactive 240-plot masterplan map with size, road and landmark filtering",
      "Implemented plot listings, flat floor-plan explorers, 3D city views and site-visit booking",
      "Ongoing maintenance, SEO sitemap generation and feature updates",
    ],
  },
  sukherhat: {
    img: "assets/img/work/sukherhat.webp", domain: "sukherhat.com", link: "https://sukherhat.com",
    title: "SukherHat", org: "Pure & Halal E-commerce", type: "Web", cat: "web",
    color: "#0F7A53", kind: "site", label: "SukherHat",
    role: "Web Developer", services: "E-commerce Platform",
    stack: ["Next.js", "React", "Tailwind CSS", "E-commerce", "Vercel"],
    summary: "100% Pure (Khati) & Halal online food store in Bangladesh for raw Sundarbans honey, wood-pressed Kachi Ghani mustard oil, Natore Patali Khejur Gur, Deshi cow ghee, Sunnah dates, and seasonal Qurbani Hat cattle — with open-parcel inspection and cash-on-delivery checkout.",
    highlights: [
      ["100%", "Pure & Halal Verified"],
      ["60–90 min", "Dhaka City Delivery"],
      ["Open-Parcel", "Check Before Pay"],
      ["Qurbani Hat", "Dedicated Cattle Store"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/sukherhat/home.webp",
        route: "sukherhat.com/",
        url: "https://sukherhat.com/",
        title: "Pure & Halal Storefront Homepage",
        desc: "Clean trust-first e-commerce homepage highlighting raw Sundarbans honey, wood-pressed mustard oil, Kalojira honey, Madina Ajwa dates, delivery guarantees, floating cart bar, and WhatsApp order support.",
      },
      {
        img: "assets/img/work/pages/sukherhat/shop.webp",
        route: "sukherhat.com/shop",
        url: "https://sukherhat.com/shop",
        title: "All Products & Category Catalog",
        desc: "Full e-commerce shop with sidebar category checkboxes, price range slider (Tk 0 – Tk 5,000), grid/list view toggles, wishlist, order tracking, and instant product search.",
      },
      {
        img: "assets/img/work/pages/sukherhat/pure-honey.webp",
        route: "sukherhat.com/pure-honey",
        url: "https://sukherhat.com/pure-honey",
        title: "Pure Honey Sourcing & Authenticity Page",
        desc: "Dedicated category landing page detailing Sundarbans mangrove, Kalojira flower, and mustard blossom honey harvests alongside the four-point zero-adulteration purity guarantee.",
      },
      {
        img: "assets/img/work/pages/sukherhat/qurbani-haat.webp",
        route: "sukherhat.com/qurbani-haat",
        url: "https://sukherhat.com/qurbani-haat",
        title: "Qurbani Hat — Online Halal Cattle Market",
        desc: "Seasonal Qurbani cattle storefront featuring transparent breed, live weight, and pricing guides with a 4-step online ordering flow and home delivery across Dhaka.",
      },
    ],
    points: [
      "Developed the full Next.js e-commerce storefront with category filtering, price sliders and search",
      "Built dedicated brand-trust pages for Pure Honey, Mustard Oil, Pure Gur, Purity & Halal and Qurbani Hat",
      "Implemented cart, wishlist, order tracking, WhatsApp quick-reserve and cash-on-delivery flows",
      "Ongoing maintenance, design refresh and performance optimisation",
    ],
  },
  bridgeone: {
    img: "assets/img/work/bridgeone.webp", domain: "brg1.io", link: "https://www.brg1.io",
    title: "BridgeOne", org: "Enterprise Software Suite", type: "Web", cat: "web",
    color: "#1C1D20", kind: "site", label: "BridgeOne",
    role: "Web Developer", services: "Corporate SaaS Website",
    stack: ["Next.js", "Tailwind CSS", "SaaS Website", "Vercel"],
    summary: "Corporate product website for BridgeOne — the connected enterprise software suite spanning BridgeOne ERP, CRM, HRM, Biniyog Club, and Marine Shadi — showcasing live UI previews, industry solutions, custom engineering services, and 1-on-1 demo booking.",
    highlights: [
      ["5+", "Live Software Platforms"],
      ["6", "Industry Verticals"],
      ["8", "Engineering Services"],
      ["1-on-1", "Interactive Demo Booking"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/bridgeone/home.webp",
        route: "brg1.io/",
        url: "https://www.brg1.io/",
        title: "Connected Platform Homepage",
        desc: "SaaS hero ('One platform. Limitless business possibilities.') featuring an interactive ERP dashboard preview, pain-point breakdown, and unified overview of the entire BridgeOne product ecosystem.",
      },
      {
        img: "assets/img/work/pages/bridgeone/erp.webp",
        route: "brg1.io/products/erp",
        url: "https://www.brg1.io/products/erp",
        title: "BridgeOne ERP Product Deep-Dive",
        desc: "Detailed product showcase illustrating finance & accounting, multi-warehouse inventory, procurement audit trails, asset management, and executive reporting with interactive UI cards.",
      },
      {
        img: "assets/img/work/pages/bridgeone/solutions.webp",
        route: "brg1.io/solutions",
        url: "https://www.brg1.io/solutions",
        title: "Solutions by Industry & Department",
        desc: "Tailored software blueprints for Manufacturing & Agro-Processing, Retail & Wholesale, Distribution, Multi-Branch Corporate Groups, Logistics & Maritime, and B2B Services.",
      },
      {
        img: "assets/img/work/pages/bridgeone/book-demo.webp",
        route: "brg1.io/book-demo",
        url: "https://www.brg1.io/book-demo",
        title: "Tailored 1-on-1 Demo Booking",
        desc: "Conversion-focused consultation and demo scheduling page allowing decision-makers to pick modules, describe workflows, and book a guided walkthrough.",
      },
    ],
    points: [
      "Built the product, solutions, services and technology pages with the Mariners Group team",
      "Created interactive product UI previews for BridgeOne ERP, CRM and HRM",
      "Implemented the 1-on-1 demo booking and lead capture workflow",
      "Ongoing maintenance, copy updates and SEO optimisation",
    ],
  },
  mariners: {
    img: "assets/img/work/mariners.webp", domain: "marinersgroup.com.bd", link: "https://marinersgroup.com.bd",
    title: "Mariners Group", org: "Corporate Conglomerate", type: "Web", cat: "web",
    color: "#224678", kind: "site", label: "Mariners",
    role: "Web Developer", services: "Corporate Group Website",
    stack: ["WordPress", "Elementor", "Custom CSS", "Corporate Website"],
    summary: "Corporate headquarters website for Mariners Group — a diversified Bangladeshi conglomerate established in 2020 spanning FMCG, Agro-Industry, EPZ & Factory operations, Cosmetics, Media & Press, and MG Ventures PLC.",
    highlights: [
      ["3+", "Core Business Verticals"],
      ["6+", "Sister Companies"],
      ["FMCG & Agro", "Manufacturing Footprint"],
      ["Direct", "Investor Portal Link"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/mariners/home.webp",
        route: "marinersgroup.com.bd/",
        url: "https://marinersgroup.com.bd/",
        title: "Corporate Conglomerate Homepage",
        desc: "Full-bleed manufacturing and people-focused hero showcase introducing Mariners Group's consumer products, business verticals, mega-menu navigation, and direct Biniyog Club investor link.",
      },
      {
        img: "assets/img/work/pages/mariners/about.webp",
        route: "marinersgroup.com.bd/about-mariners-group/",
        url: "https://marinersgroup.com.bd/about-mariners-group/",
        title: "About Mariners Group & Leadership",
        desc: "Corporate profile presenting the group's founding story since 2020, maritime heritage, mission, vision, values, and leadership messages from the Chairman and Managing Director.",
      },
      {
        img: "assets/img/work/pages/mariners/verticals.webp",
        route: "marinersgroup.com.bd/business-verticals/",
        url: "https://marinersgroup.com.bd/business-verticals/",
        title: "Diversified Business Verticals",
        desc: "Structured breakdown of Mariners Group's FMCG product lines (biscuits, snacks, mustard oil, noodles, rice), Agro-Industry farms, and EPZ & Factory manufacturing units.",
      },
      {
        img: "assets/img/work/pages/mariners/glance.webp",
        route: "marinersgroup.com.bd/group-at-a-glance/",
        url: "https://marinersgroup.com.bd/group-at-a-glance/",
        title: "Group at a Glance & Sister Companies",
        desc: "Executive summary of Mariners Bakers & Beverages, Merchant Feed Industries, Mariners Cosmetics & Toiletries, BlueWave Media & Press, and MG Ventures PLC.",
      },
    ],
    points: [
      "Collaborated on requirements, layout structure and content architecture for all group verticals",
      "Maintained product showcase pages across FMCG, Agro-Industry and sister companies",
      "Integrated media centre, careers, export inquiries and investor portal links",
      "Ongoing maintenance, uptime monitoring and content updates",
    ],
  },
  marineshadi: {
    img: "assets/img/work/marineshadi.webp", domain: "marineshadi.com", link: "https://www.marineshadi.com",
    title: "MarineShadi", org: "Islamic Matrimony Platform", type: "Web", cat: "web",
    color: "#9E2A4B", kind: "site", label: "MarineShadi",
    role: "Web Developer", services: "Matrimony Web Platform",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Web Platform", "Vercel"],
    summary: "Privacy-first Islamic matrimonial platform for practicing Muslims and families in Bangladesh, built around manual biodata verification, multi-criteria filtering (age, district, education, religious practice), guardian (Wali) introductions, and a Sunnah Nikah guide.",
    highlights: [
      ["100%", "Manually Verified Biodatas"],
      ["Privacy-First", "Confidential Contact Details"],
      ["Wali-Led", "Guardian Introductions"],
      ["EN / বাংলা", "Bilingual Experience"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/marineshadi/home.webp",
        route: "marineshadi.com/",
        url: "https://www.marineshadi.com/",
        title: "Homepage & Quick Biodata Search",
        desc: "Welcoming matrimony hero with an instant bride/groom search bar (by ID, profession, age, district, education), four core Shariah & privacy pillars, verified biodata previews, and success stories.",
      },
      {
        img: "assets/img/work/pages/marineshadi/profiles.webp",
        route: "marineshadi.com/profiles",
        url: "https://www.marineshadi.com/profiles",
        title: "Find Biodata — Multi-Filter Directory",
        desc: "Comprehensive searchable directory with sidebar filters for marital status, age and height sliders, division/district/upazila, education, profession, religious practice, and side-by-side profile comparison.",
      },
      {
        img: "assets/img/work/pages/marineshadi/wali-guide.webp",
        route: "marineshadi.com/wali-guide",
        url: "https://www.marineshadi.com/wali-guide",
        title: "Wali & Sunnah Nikah Guide",
        desc: "Dedicated family guidance resource covering honest intention, guardian (Wali) involvement, privacy-respecting verification, Istikhara, and a practical pre-Nikah checklist.",
      },
      {
        img: "assets/img/work/pages/marineshadi/membership.webp",
        route: "marineshadi.com/membership",
        url: "https://www.marineshadi.com/membership",
        title: "Membership & Proposal Access",
        desc: "Clear package overview explaining biodata access, connection proposals, family callback helpline, and promotional free-access tiers.",
      },
    ],
    points: [
      "Built the biodata search engine and multi-facet sidebar filtering (age, height, district, education)",
      "Developed privacy-preserving profile cards, comparison tools and bilingual navigation",
      "Created the Wali & Sunnah Nikah Guide, membership pages and helpline callback flows",
      "Ongoing platform maintenance, performance improvements and support",
    ],
  },
  "biniyog-web": {
    img: "assets/img/work/biniyog.webp", domain: "biniyogclub.com", link: "https://biniyogclub.com",
    title: "Biniyog Club", org: "Direct Investment Platform", type: "Web", cat: "web",
    color: "#127A54", kind: "site", label: "Biniyog",
    role: "Web Developer", services: "FinTech Investment Platform",
    stack: ["Next.js", "React", "Tailwind CSS", "FinTech", "REST APIs"],
    summary: "Direct commercial investment platform in Bangladesh connecting individual investors with vetted business groups (Mariners, MOHS, MarinoZZ, Vencom, Future Group) starting from ৳20,000 — backed by KYC onboarding, legal agreements, live funding progress, and milestone payouts alongside the mobile app.",
    highlights: [
      ["৳20,000", "Minimum Investment"],
      ["6", "Vetted Business Groups"],
      ["5 Tiers", "Investor to Directorship"],
      ["Web + App", "Synced Ecosystem"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/biniyog-web/home.webp",
        route: "biniyogclub.com/",
        url: "https://biniyogclub.com/",
        title: "Direct Investment Portal Homepage",
        desc: "Clear investor onboarding hero featuring live commercial project highlights (estimated returns, cycle duration, funding progress), partner business group showcase, and quick registration.",
      },
      {
        img: "assets/img/work/pages/biniyog-web/projects.webp",
        route: "biniyogclub.com/projects",
        url: "https://biniyogclub.com/projects",
        title: "Active Investment Opportunities",
        desc: "Filterable marketplace of vetted trade-finance, manufacturing, agro, logistics, and retail supply projects showing expected annualized return, cycle days, minimum entry, and live raised progress bars.",
      },
      {
        img: "assets/img/work/pages/biniyog-web/how-it-works.webp",
        route: "biniyogclub.com/how-it-works",
        url: "https://biniyogclub.com/how-it-works",
        title: "Institutional Co-Investment Framework",
        desc: "Transparent 4-step walkthrough explaining account KYC verification, opportunity due diligence, legal deed signing, fund flow security, and profit disbursement milestones.",
      },
      {
        img: "assets/img/work/pages/biniyog-web/groups.webp",
        route: "biniyogclub.com/groups",
        url: "https://biniyogclub.com/groups",
        title: "Business Groups & Participation Tiers",
        desc: "Directory of six vetted institutional business groups presenting five participation models: Investor, Shareholder, Directorship, Plot Booking, and Land Sharing.",
      },
    ],
    points: [
      "Developed the investment marketplace UI showing live funding progress, ROI and cycle details",
      "Built the group-wise investment explorer, participation tier views and How It Works journey",
      "Aligned web workflows seamlessly with the published Biniyog Club Flutter mobile app",
      "Ongoing maintenance, feature updates and production support",
    ],
  },
  pantoa: {
    img: "assets/img/work/pantoa.webp", domain: "pantoabd.com", link: "https://www.pantoabd.com",
    title: "Pantoa BD", org: "Sweets, Cakes & Bakery", type: "Web", cat: "web",
    color: "#7B1E3A", kind: "site", label: "Pantoa BD",
    role: "Web Developer", services: "E-commerce & Franchise Platform",
    stack: ["Next.js", "React", "Tailwind CSS", "Custom Box Builder", "Vercel"],
    summary: "Bilingual (English & Bangla) e-commerce and franchise platform for Pantoa Sweets & Bakery — showcasing traditional Bangladeshi sweets, custom celebration cakes, an interactive Royal Gift Box builder, same-day Dhaka delivery, and multi-format franchise onboarding.",
    highlights: [
      ["20+", "Signature Sweets & Cakes"],
      ["Custom", "Royal Gift Box Builder"],
      ["3 Models", "Franchise Formats"],
      ["EN / বাংলা", "Bilingual Storefront"],
    ],
    pages: [
      {
        img: "assets/img/work/pages/pantoa/home.webp",
        route: "pantoabd.com/",
        url: "https://www.pantoabd.com/",
        title: "Royal Sweets & Cakes Homepage",
        desc: "Rich culinary storefront showcasing Signature Celebration Cakes, Royal Pantoa sweets, festive gift hampers, pure cow-milk chhana craft badges, WhatsApp quick-order, and English/Bangla language toggle.",
      },
      {
        img: "assets/img/work/pages/pantoa/shop.webp",
        route: "pantoabd.com/shop",
        url: "https://www.pantoabd.com/shop",
        title: "Online Sweets & Bakery Shop",
        desc: "Browse-and-order catalog for Special Pantoa, Sponge Rosogolla, Royal Kaju Barfi, Black Forest & Red Velvet cakes, and savory snacks with wishlist, cart, and order tracking.",
      },
      {
        img: "assets/img/work/pages/pantoa/build-box.webp",
        route: "pantoabd.com/build-box",
        url: "https://www.pantoabd.com/build-box",
        title: "Interactive Royal Gift Box Builder",
        desc: "Custom mishti hamper configurator with chef presets (Royal Eid, Wedding Keepsake, Executive Corporate), keepsake box tiers, 6-compartment treat selection, silk ribbon, and personalized calligraphy card.",
      },
      {
        img: "assets/img/work/pages/pantoa/franchise.webp",
        route: "pantoabd.com/franchise",
        url: "https://www.pantoabd.com/franchise",
        title: "Franchise Opportunities & Outlets",
        desc: "Dedicated B2B partner portal detailing Express Kiosk, Standard Outlet, and Flagship Café Lounge formats, 4-step launch roadmap, existing outlets, FAQs, and online franchise application.",
      },
    ],
    points: [
      "Built the bilingual sweets, cakes and bakery storefront with same-day delivery workflows",
      "Developed the interactive Royal Gift Box configurator with live compartment progress and presets",
      "Created the Franchise Opportunities portal comparing three outlet formats with an application flow",
      "Ongoing maintenance, seasonal offer updates and performance tuning",
    ],
  },
  "biniyog-app": {
    img: "assets/img/work/biniyog-app.webp",
    highlights: [
      ["Google Play", "Published Live"],
      ["Flutter", "Cross-Platform Dart"],
      ["Web-Synced", "With biniyogclub.com"],
      ["End-to-End", "Solo Mobile Build"],
    ],
    title: "Biniyog Club App", org: "Google Play", type: "Mobile", cat: "mobile",
    color: "#5B3FA0", kind: "phone", label: "Biniyog",
    role: "Mobile Developer", services: "Flutter & Dart",
    stack: ["Flutter", "Dart", "REST APIs", "Google Play"],
    link: "https://play.google.com/store/search?q=Biniyog%20Club&c=apps", linkText: "Find on Google Play",
    summary: "A Flutter/Dart mobile application for the Biniyog Club direct-investment platform that I developed end-to-end and published on Google Play.",
    points: [
      "Built end-to-end in Flutter and Dart with responsive investor dashboards",
      "Connected mobile investment browsing and portfolio tracking with biniyogclub.com",
      "Packaged, signed and published production releases on Google Play",
    ],
  },
  ondeen: {
    img: "assets/img/work/ondeen.webp",
    highlights: [
      ["Google Play", "Published Live"],
      ["React Native", "Single Codebase"],
      ["Events", "User Listings & Flows"],
      ["Production", "Client Delivery"],
    ],
    title: "Ondeen User", org: "Google Play", type: "Mobile", cat: "mobile",
    color: "#B8433A", kind: "phone", label: "Ondeen",
    role: "Mobile Developer", services: "React Native",
    stack: ["React Native", "JavaScript", "Google Play"],
    link: "https://play.google.com/store/search?q=Ondeen%20User&c=apps", linkText: "Find on Google Play",
    summary: "A client mobile application developed with React Native from a single cross-platform codebase and published on Google Play.",
    points: [
      "Built cross-platform user screens and event listings with React Native",
      "Handled state management, API integration and responsive mobile layouts",
      "Packaged and published to Google Play",
    ],
  },
  "healthscope-bd": {
    img: "assets/img/work/healthscope-bd.webp",
    highlights: [
      ["AI-Powered", "Symptom Prediction"],
      ["Real-Time", "Epidemic Heatmap"],
      ["Firebase", "Auth & Firestore"],
      ["OpenStreetMap", "Nearby Hospitals"],
    ],
    title: "HealthScope BD", org: "Academic", type: "Mobile", cat: "academic", color: "#1F6F4A", kind: "phone", label: "HealthScope",
    role: "Developer", services: "Flutter, Firebase & AI", stack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "OpenStreetMap", "AI"],
    summary: "An AI-powered epidemic tracker and health companion built with Flutter and Dart.",
    points: ["AI-assisted symptom prediction and condition guidance", "Firebase Authentication and Cloud Firestore real-time backend", "Community disease reporting with live statistics and epidemic heatmap"],
  },
  eyhouse: {
    img: "assets/img/work/eyhouse.webp",
    highlights: [
      ["4 Types", "Homes, Offices, PG, Shops"],
      ["Interactive", "Map Discovery"],
      ["In-App", "Real-Time Messaging"],
      ["Glassmorphism", "Modern Flutter UI"],
    ],
    title: "EyHouse", org: "Academic", type: "Mobile", cat: "academic", color: "#6B5AA6", kind: "phone", label: "EyHouse",
    role: "Developer", services: "Flutter, Firebase & Maps", stack: ["Flutter", "Dart", "Firebase", "Provider", "Maps"],
    summary: "A Flutter property discovery platform backed by Firebase services.",
    points: ["Smart property search and multi-criteria filtering", "Real-time in-app messaging backed by Cloud Firestore", "Interactive maps and integrated relocation support"],
  },
  "healthscope-web": {
    img: "assets/img/work/healthscope-web.webp", domain: "localhost/healthscope",
    highlights: [
      ["PHP & MySQL", "Full-Stack Backend"],
      ["Symptom", "Interactive Checker"],
      ["User Profiles", "Auth & History"],
      ["Reporting", "Health Logs"],
    ],
    title: "HealthScope Web", org: "Academic", type: "Web", cat: "academic", color: "#2E7D74", kind: "site", label: "HealthScope",
    role: "Developer", services: "PHP, MySQL & JavaScript", stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "XAMPP"],
    summary: "A web-based health and symptom-checking platform with authentication, profiles and health reporting.",
    points: ["User authentication, sessions and personal health profiles", "PHP backend APIs connected to MySQL database for health reporting"],
  },
  "diu-bus": {
    img: "assets/img/work/diu-bus.webp",
    highlights: [
      ["IoT GPS", "Live Bus Tracking"],
      ["E-Ticketing", "Digital Pass UI"],
      ["Real-Time", "Route Monitoring"],
      ["University", "Campus Mobility"],
    ],
    title: "DIU Bus E-Ticketing", org: "Academic", type: "IoT", cat: "academic", color: "#B8433A", kind: "map", label: "DIU Bus",
    role: "UI Designer & Developer", services: "UI Design & IoT GPS", stack: ["UI Design", "IoT", "GPS"],
    summary: "An e-ticketing system for Daffodil International University buses paired with an IoT live GPS tracking prototype.",
    points: ["Designed the digital bus e-ticketing and route schedule interface", "Built an IoT-based GPS tracking hardware/software prototype", "Real-time campus bus location monitoring"],
  },
};

/* ---------- Extra detail shown in the project drawer & case study pages ---------- */
const PROJECT_DETAILS = {
  erp: {
    platform: "Web application", status: "Live · in daily use",
    overview: "BridgeOne ERP runs Mariners Group’s day-to-day operations in one system with a single login and one database. I built every module except Sales, Purchase, HRM and RTM — unifying inventory, accounting, production, asset tracking, and multi-stage document approvals.",
    features: [
      "Live dashboard with KPI cards (inventory value, units dispatched, sales target, retail margin), pending approvals and alerts",
      "Inventory management with stock movements and real-time valuation by category",
      "Accounts and Production workflows integrated with company ledgers",
      "Asset Management and system-wide Configuration controls",
      "Multilayer Approval engine routing sales orders, requisitions and payments through approval chains",
      "BRG Connect internal hub and a personal My Workspace for every user",
    ],
  },
  crm: {
    platform: "Web application", status: "Live · in daily use",
    overview: "BridgeOne CRM tracks every lead from first contact to won deal, with team and personal views for business-development staff across Mariners Group.",
    features: [
      "Dashboard with suspect pool, active leads, meetings booked, pipeline value and won deals",
      "Lead conversion funnel: MQL → Lead/Demo → Opportunity → Client, with time spent per stage",
      "Lead acquisition channels broken down by source for marketing attribution",
      "Daily activity and task pipeline: completed, scheduled, pending and upcoming calls",
      "Team view and My view with role-based team filters",
    ],
  },
  pos: {
    platform: "Retail point of sale", status: "Internal system",
    overview: "BridgeOne POS brings fast retail checkout, receipt generation, and store inventory management into the same BridgeOne ecosystem as the ERP and CRM.",
    features: [
      "Fast touchscreen-friendly retail checkout and billing",
      "Real-time stock sync with BridgeOne ERP inventory",
      "Daily sales summaries and branch settlement reports",
      "Product catalog, discounts and barcode workflow support",
    ],
  },
  confatlas: {
    platform: "Full-stack research & AI SaaS", status: "Live · confatlas.online",
    overview: "ConfAtlas solves a real pain point for researchers in Bangladesh and around the world: finding trustworthy academic conference deadlines without wasting hours across scattered sites. Everything from browsing, filtering (IEEE/Scopus, field, country, online/in-person), comparing up to three conferences and exporting to Google Calendar works without an account — while a free account unlocks cross-device Submission Tracking (Drafting, Submitted, Accepted + notes) and the peer-feedback Research Paper Feed.",
    features: [
      "Live open-CFP counter, 14-day urgent deadline tracker, Dhaka & Anywhere-on-Earth clocks, and Bangladesh / World views",
      "Powerful search & filters by discipline, country, format (in-person/online) and indexing (IEEE, Scopus), sorted by nearest deadline",
      "Official-site 'Checked' verification badges, direct organizer CFP links, and side-by-side comparison of up to 3 conferences",
      "Monthly Conference Calendar with 6-hour auto-refreshing .ics feed for Google Calendar & Apple Calendar",
      "Cross-device Submission Tracker with free accounts: bookmark conferences, track paper stage (Drafting / Submitted / Accepted) and save private notes",
      "Research Paper Community Feed: publish titles & abstracts for peer ratings, likes, comments, real-time notifications and flag moderation",
      "AI-assisted 'Submit a conference' workflow using Cheerio + Gemini AI to auto-fill details straight from any CFP webpage URL",
      "Fully responsive mobile interface with slide-out navigation and automated 6-hour ingestion cron jobs on Vercel & Neon Postgres",
    ],
  },
  abe: {
    platform: "EdTech web platform · Brand · Faculty", status: "Live · abebd.org",
    overview: "Academy of Business Excellence (ABE) delivers cohort-based executive diplomas, professional certificates, and corporate training in Bangladesh. Alongside serving as an Instructor at ABE, I designed the entire ABE logo and visual brand identity from scratch and built the full Next.js web platform — covering course discovery, an interactive 30-second career finder, faculty showcases, and B2B corporate training.",
    features: [
      "Original custom-designed 'abe' geometric wordmark and multi-variant logo lockup system (#007664 emerald teal)",
      "Filterable course catalogue across Live Batches and Recorded courses (HR, Finance, Power BI, Supply Chain, Applied AI)",
      "Interactive 30-Second Career Programme Finder matching learners to Short Courses, Certificates or Diplomas",
      "Side-by-side comparison of up to three courses and detailed faculty instructor pages",
      "Dedicated Corporate Training portal with skills-gap diagnostics and custom training plan requests",
      "Student account portal, event listings, QR-verified credential highlights and instant WhatsApp support",
    ],
  },
  "brg-creative": {
    platform: "AI Video · Poster Design · Strategy · IT", status: "Live · facebook.com/brgone",
    overview: "Beyond writing production code, I lead creative technology, AI-assisted media production, business development ideation and full IT support across Mariners Group, MOHS Group and MarinoZZ Group. Using Claude AI workflows and modern generative tools, I produce product explainer reels, bilingual marketing posters and brand identities — with live samples published on the BridgeOne Facebook page (10K followers).",
    features: [
      "21+ AI-assisted motion UI reels & product demos for ERP, HRM, CRM, POS and Field Sales on facebook.com/brgone",
      "Bilingual (Bangla & English) promotional posters, SaaS campaign ads and corporate cover banners",
      "Original logo and visual brand identity design (featured by Academy of Business Excellence — abebd.org)",
      "Business development ideas & digital growth concepts across Mariners Group, MOHS Group and MarinoZZ Group",
      "Full end-to-end IT support: ERP/CRM/POS troubleshooting, web hosting & DNS, hardware/network setup and user training",
    ],
  },
  sakanwood: {
    platform: "E-commerce web platform", status: "Live · sakanwood.com",
    overview: "SAKAN Industries Limited crafts 100% kiln-seasoned solid Mahogany and Chittagong Segun wood furniture in Bangladesh. The website pairs editorial architectural storytelling with practical shopping tools — a global wood-type price switcher, a 40-design catalog across six room categories, interactive Shop the Room interiors, and an educational Wood Guide.",
    features: [
      "Persistent Mahogany vs Segun wood toggle updating prices and finishes site-wide",
      "40 solid wood furniture designs with exact dimensions, serial codes and dual-wood pricing",
      "6 room categories (Bedroom, Living & Decor, Dining & Kitchen, Office & Study, Kids & Utility, Solid Doors)",
      "Interactive Shop the Room pages for coordinated Bedroom, Dining and Executive suites",
      "Comprehensive Mahogany vs Segun Wood Guide explaining kiln drying, mortise-and-tenon joinery and care",
      "Instant search, saved wishlist, customer account and nationwide delivery inquiry flows",
    ],
  },
  marinozz: {
    platform: "Restaurant web platform", status: "Live · marinozzfood.com",
    overview: "MarinoZZ is a multicuisine restaurant brand with branches in Mirpur 14, Badda, and Sirajganj. The web platform brings together 142 dishes across six world cuisines, a live Feast Tray bill estimator, an interactive Zero-Hall-Charge party budget calculator, branch-by-branch facility comparisons, and instant table reservations.",
    features: [
      "142 dishes across 6 cuisines (Thai & Asian, Continental, Pakistani & Indian, Seafood, Deshi Platters, Cafe & Desserts)",
      "Interactive Feast Tray & bill estimator plus downloadable printed PDF menu",
      "Zero-Hall-Charge party planner with a live guest-count & occasion budget calculator",
      "Branch switcher and side-by-side comparison for Mirpur 14 (150+ seats), Badda and Sirajganj (120+ seats)",
      "Highlights family facilities: female-priority prayer room, baby feeding room, library zone and kids zone",
      "Direct online table & event reservation plus Foodpanda, Pathao Food and Foodi integration",
    ],
  },
  mohs: {
    platform: "Real-estate web platform", status: "Live · mohsrealestate.com",
    overview: "Built for MOHS Group's planned waterfront townships — MOHS Venice City and MOHS Islamic City, located 3 minutes from the 300 Feet Expressway by the Balu River. The fully bilingual (English & Bangla) platform lets prospective buyers inspect 240+ plots on an interactive masterplan, explore 3D city views, compare Islamic City flats, review land-title documents, and book a site visit.",
    features: [
      "Full English & Bangla (বাংলা) bilingual switching across all pages",
      "Interactive 240-plot masterplan map with filtering by katha size (4–46 katha), road width, lake view and mosque proximity",
      "3D City interactive exploration view for Islamic City and Venice City",
      "Detailed Flats showcase (2, 3 & 4-bedroom, 1,250–2,500 sq ft) with floor plans and downloadable PDFs",
      "Legal transparency section covering CS/SA/RS/BS khatiyan, DCR, mutation and non-encumbrance documents",
      "Online site-visit booking, NRB investor desk and 0% direct developer installment information",
    ],
  },
  sukherhat: {
    platform: "E-commerce web platform", status: "Live · sukherhat.com",
    overview: "SukherHat is a 100% Pure (Khati) & Halal online food marketplace in Bangladesh dedicated to unheated Sundarbans raw honey, wood-pressed Kachi Ghani mustard oil, Natore Patali Khejur Gur, grainy Deshi cow ghee, Sunnah dates, and seasonal Qurbani cattle — backed by open-parcel inspection before payment and 60–90 minute Dhaka delivery.",
    features: [
      "Full e-commerce catalog with multi-category filtering, price range slider, search and wishlist",
      "Dedicated sourcing & authenticity pages for Pure Honey, Mustard Oil & Ghee, Pure Gur and Purity & Halal",
      "Seasonal Qurbani Hat portal with breed, live weight, transparent pricing and 4-step online cattle booking",
      "Open-parcel check before payment, free delivery over Tk 1,500 and cash-on-delivery checkout",
      "Live order tracking, floating mini-cart summary and instant WhatsApp order & reserve integration",
    ],
  },
  bridgeone: {
    platform: "Corporate SaaS website", status: "Live · brg1.io",
    overview: "The flagship corporate and product website for BridgeOne, presenting its connected suite of production enterprise applications — BridgeOne ERP, CRM, HRM, Biniyog Club, and Marine Shadi — alongside custom engineering services, industry solutions, and guided 1-on-1 demo booking.",
    features: [
      "Interactive UI previews showcasing BridgeOne ERP, CRM and HRM capabilities right on the site",
      "Dedicated product deep-dive pages covering finance, multi-warehouse inventory, approvals and HR",
      "Industry solution blueprints for Manufacturing, Retail, Distribution, Corporate Groups, Logistics and B2B",
      "Full service catalog spanning custom software, web, mobile apps, POS and cloud deployment",
      "Guided 1-on-1 demo request form and technology stack showcase",
    ],
  },
  mariners: {
    platform: "Corporate group website", status: "Live · marinersgroup.com.bd",
    overview: "The official corporate portal for Mariners Group, a diversified Bangladeshi business group founded in 2020. The site unifies its FMCG consumer product portfolio, Agro-Industry operations, EPZ & Factory units, sister companies, media centre, export desk, and careers.",
    features: [
      "Comprehensive mega-menu covering Who We Are, Business Verticals, Our Companies, Media, Export and Careers",
      "Dedicated FMCG product showcase (biscuits, crackers, chanachur, toast, mustard oil, rice, noodles and more)",
      "Sister company profiles for Mariners Bakers & Beverages, Merchant Feed, Cosmetics, BlueWave Media and MG Ventures",
      "Leadership messages from the Chairman & Managing Director, awards and Group at a Glance overview",
      "Direct investor gateway linking stakeholders to Biniyog Club",
    ],
  },
  marineshadi: {
    platform: "Matrimony web platform", status: "Live · marineshadi.com",
    overview: "Marine Shadi is an Islamic matrimonial platform built for practicing Muslims and families in Bangladesh. Every candidate biodata is manually reviewed, contact details remain confidential until family consent, and introductions are coordinated respectfully through guardians (Wali).",
    features: [
      "Multi-filter biodata search by marital status, age/height sliders, division/district/upazila, education and profession",
      "Side-by-side biodata comparison tool and verified profile badges",
      "Confidential identity protection — family names and phone numbers stay private",
      "Dedicated Wali & Sunnah Nikah Guide with a pre-Nikah checklist for parents and guardians",
      "Bilingual English/Bangla support, success stories, FAQ and personal matchmaking helpline callback",
    ],
  },
  "biniyog-web": {
    platform: "FinTech web platform", status: "Live · biniyogclub.com",
    overview: "Biniyog Club is Bangladesh's direct commercial co-investment platform, enabling everyday investors to fund vetted business groups — including Mariners Group, MOHS Group, MarinoZZ Group, Vencom, and Future Group — starting from ৳20,000 with legal deeds and transparent milestone payouts.",
    features: [
      "Live investment marketplace displaying estimated annual returns, cycle durations, minimum entry and raised progress",
      "Six vetted business group hubs with five participation tiers (Investor, Shareholder, Directorship, Plot Booking, Land Sharing)",
      "Transparent 4-step How It Works framework covering KYC onboarding, legal contracts and disbursement cycles",
      "Real-time project status badges (Open, Matured, Limited-Time) and one-click opportunity sharing",
      "Fully synced with the published Biniyog Club Flutter mobile application on Google Play",
    ],
  },
  pantoa: {
    platform: "E-commerce & franchise website", status: "Live · pantoabd.com",
    overview: "Pantoa (PantoaBD) brings authentic Bangladeshi sweets, handcrafted custom celebration cakes, fresh bakery items, and luxury festive gift hampers online in Dhaka — paired with an interactive Royal Gift Box configurator and a full franchise partner portal.",
    features: [
      "Bilingual English & Bangla online shop for Special Royal Pantoa, Sponge Rosogolla, Kaju Barfi, cakes and snacks",
      "Interactive Build Your Own Royal Gift Box configurator with chef presets, compartment picker, ribbon and calligraphy card",
      "Franchise Opportunity portal comparing Express Kiosk, Standard Outlet and Flagship Café Lounge models",
      "Same-day Dhaka delivery, order tracking, wishlist and instant WhatsApp ordering",
      "Menu explorer, blog stories and online table/event reservation support",
    ],
  },
  "bridgeone-app": {
    platform: "Android · Enterprise Mobile App", status: "Live · v1.0.0 in daily use",
    overview: "BridgeOne RTM App brings Mariners Group's enterprise ERP right into the hands of field sales reps (SRs) and office employees. From taking retail orders and recording collections at neighborhood stores to punching GPS-verified attendance on an interactive map and submitting leave or movement requests, every action syncs directly with BridgeOne ERP.",
    features: [
      "Route to Market (RTM): Retail Order, Retail Collection, Retail Delivery, Outlet Setup, RTM Sales Analytics and Distributor Stock",
      "GPS & Device-Verified Attendance with Phone/Location registration badges, live OpenStreetMap pin and accuracy readout",
      "Full HR self-service: Payroll Dashboard, Attendance Calendar, Remote Attendance, Leave & Movement Applications, Employee Directory, Visit Tracker and Notice Board",
      "Customizable Quick Access shortcuts and one-tap radial + Create menu for Day In, Retail Order and Outlet Setup",
      "Multi-module slide-out navigation drawer with sales rep ID, company context, push notifications and password controls",
    ],
  },
  "biniyog-app": {
    platform: "Android · Google Play", status: "Published",
    overview: "The mobile app of Biniyog Club, a direct-investment platform where people invest in vetted Bangladeshi businesses directly from their phones.",
    features: [
      "Browse vetted commercial investment projects and returns on mobile",
      "Synced alongside the Biniyog Club web platform (biniyogclub.com)",
      "Built end-to-end in Flutter and Dart and published on Google Play",
    ],
  },
  ondeen: {
    platform: "Android · Google Play", status: "Published",
    overview: "A client mobile application built with React Native from a single cross-platform codebase and shipped to Google Play.",
    features: [
      "Event discovery and listings tailored for the client's users",
      "Cross-platform React Native & JavaScript codebase",
      "Published and distributed on Google Play",
    ],
  },
  "healthscope-bd": {
    platform: "Mobile app (Flutter)", status: "Academic project",
    overview: "An AI-powered epidemic tracker and health companion that predicts likely conditions from symptoms and visualises how disease is spreading.",
    features: [
      "AI-based symptom prediction and epidemic tracking",
      "Firebase Authentication and Cloud Firestore real-time database",
      "Disease reporting with live statistics and an epidemic heatmap",
      "Nearby hospital search with OpenStreetMap, plus emergency contacts",
      "Health insights and a dark/light mode UI",
    ],
  },
  eyhouse: {
    platform: "Mobile app (Flutter)", status: "Academic project",
    overview: "A property finding and listing app for homes, offices, P.G. accommodations and shops with map exploration and in-app chat.",
    features: [
      "Listings for homes, offices, P.G. accommodations and shops",
      "Smart search and multi-criteria filtering",
      "Firebase Authentication, Cloud Firestore and Storage",
      "In-app messaging and interactive maps",
      "Glassmorphism UI with smooth animations and integrated relocation services",
    ],
  },
  "healthscope-web": {
    platform: "Web application", status: "Academic project",
    overview: "A web-based health platform for checking symptoms, managing user profiles and keeping track of health reports.",
    features: [
      "Interactive symptom checking workflow",
      "User authentication and profile management",
      "Health reporting and record history",
      "PHP backend APIs with MySQL database integration",
    ],
  },
  "diu-bus": {
    platform: "Web + IoT prototype", status: "Academic project",
    overview: "An e-ticketing system for Daffodil International University buses integrated with an IoT GPS prototype for live bus tracking.",
    features: [
      "Digital e-ticketing and pass interface for university commuters",
      "IoT-based GPS tracking hardware prototype",
      "Real-time bus location monitoring along campus routes",
    ],
  },
};

Object.entries(PROJECT_DETAILS).forEach(([id, d]) => {
  const p = window.PROJECTS[id];
  if (!p) return;
  Object.assign(p, d);
  // Populate drawer gallery automatically from rich pages array when not manually defined
  if (!p.gallery && p.pages && p.pages.length) {
    p.gallery = p.pages.map((pg) => [pg.img, `${pg.title} — ${pg.route}`]);
  }
});

/* ---------- CSS mockups ---------- */
// works on Vercel clean URLs (/work, /work/<id>) AND local file:// double-clicks
window.ASSET_BASE = (typeof location !== "undefined" && location.protocol === "file:")
  ? (location.pathname.replace(/\\/g, "/").includes("/work/") ? "../" : "")
  : "/";
// small copies in assets/img/sm/ (made by _src/make_small.py); the browser picks the file that fits `sizes`
const shotSrc = (p, sizes) => {
  const b = window.ASSET_BASE || "", sm = p.img.replace("img/work/", "img/sm/");
  const tall = p.kind === "phone" || p.kind === "map";
  return `src="${b}${p.img}" srcset="${b}${sm} ${tall ? 400 : 720}w, ${b}${p.img} ${tall ? 780 : 1440}w" sizes="${sizes}"`;
};
window.mockHTML = function (id, sizes = "(max-width: 700px) 92vw, 60vw", priority = false) {
  const p = window.PROJECTS[id] || {};
  const label = p.label || p.title || "";
  const r = (n, s = "<i></i>") => s.repeat(n);
  const bar = `<div class="mk-bar"><i></i><i></i><i></i><span class="mk-url"></span></div>`;
  const style = `style="--c:${p.color || "#1C1D20"}"`;
  const loadAttrs = priority ? `fetchpriority="high" decoding="async"` : `loading="lazy" decoding="async"`;

  if (p.img && (p.kind === "phone" || p.kind === "map")) {
    return `<div class="mock mock--phone mock--phone-shot" ${style}><span class="mk-notch"></span><img ${shotSrc(p, sizes)} alt="${p.title} app screen" ${loadAttrs} /></div>`;
  }
  if (p.img) {
    return `<div class="mock mock--shot" ${style}><div class="mk-bar"><i></i><i></i><i></i><span class="mk-url">${p.domain || ""}</span></div><img ${shotSrc(p, sizes)} alt="${p.title} screenshot" ${loadAttrs}${p.fit ? ` style="object-position:${p.fit}"` : ""} /></div>`;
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
