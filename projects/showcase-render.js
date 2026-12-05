/* Sam Tech Builds — Project showcase components.
   Pure functions: project data in, HTML string out. No DOM access, so the
   same file runs in the browser and in scripts/build-projects.mjs, which
   pre-renders every case study into static HTML (fast, indexable, works
   without JavaScript). Interactivity lives in projects/showcase.js. */
(function (root) {
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const host = (url) => { try { return new URL(url).host.replace(/^www\./, ""); } catch (e) { return url; } };
  const STATUS = { "Delivered": "ok", "In Development": "dev", "Concept / Demo": "demo" };

  const ICON = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    tablet: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M11 18.5h2"/>',
    mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  };
  const icon = (k, cls) => `<svg class="ic${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON[k] || ""}</svg>`;

  /* ---------- Image + zoom trigger ---------- */
  // eager=true for above-the-fold images (no lazy loading, high priority).
  function Img(s, o) {
    o = o || {};
    const src = o.useSmall && s.small ? s.small : s.src;
    const w = o.useSmall && s.small ? (s.frame === "tablet" ? 480 : 720) : s.w;
    const h = Math.round((w / s.w) * s.h);
    const srcset = s.small && !o.useSmall ? ` srcset="${esc(s.small)} ${s.frame === "tablet" ? 480 : 720}w, ${esc(s.src)} ${s.w}w" sizes="${esc(o.sizes || "(max-width: 760px) 92vw, 60vw")}"` : "";
    return `<img src="${esc(src)}"${srcset} width="${w}" height="${h}" alt="${esc(s.alt)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  }
  // Wraps any screen in a button that opens the full-size lightbox.
  function Zoom(s, inner, label) {
    return `<button class="zoom" type="button" data-lb="${esc(s.src)}" data-lb-alt="${esc(s.alt)}" data-lb-w="${s.w}" data-lb-h="${s.h}" aria-label="${esc(label || "View full size: " + s.alt)}">${inner}<span class="zoom-hint" aria-hidden="true">${icon("zoom")}</span></button>`;
  }

  /* ---------- Device frames ---------- */
  function BrowserFrame(s, o) {
    o = o || {};
    return `<figure class="dev dev-browser${o.cls ? " " + o.cls : ""}"><div class="dev-bar" aria-hidden="true"><i></i><i></i><i></i><span class="dev-url">${esc(o.url ? host(o.url) : "")}</span></div><div class="dev-screen">${o.zoom === false ? Img(s, o) : Zoom(s, Img(s, o))}</div>${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}</figure>`;
  }
  function LaptopMockup(s, o) {
    o = o || {};
    return `<div class="dev-laptop${o.cls ? " " + o.cls : ""}">${BrowserFrame(s, Object.assign({}, o, { cls: "" }))}<div class="dev-base" aria-hidden="true"></div></div>`;
  }
  function TabletMockup(s, o) {
    o = o || {};
    return `<figure class="dev dev-tablet${o.cls ? " " + o.cls : ""}"><div class="dev-screen">${Zoom(s, Img(s, o))}</div>${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}</figure>`;
  }
  function SmartphoneMockup(s, o) {
    o = o || {};
    return `<figure class="dev dev-phone${o.cls ? " " + o.cls : ""}"><div class="dev-screen"><span class="dev-notch" aria-hidden="true"></span>${Zoom(s, Img(s, Object.assign({ sizes: "(max-width: 760px) 44vw, 260px" }, o)))}</div>${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}</figure>`;
  }
  const frameFor = (s, o) => (s.frame === "phone" ? SmartphoneMockup(s, o) : s.frame === "tablet" ? TabletMockup(s, o) : BrowserFrame(s, o));

  /* ---------- Swipeable screen carousel (phones) ----------
     Native CSS scroll-snap for swipe; previous/next buttons and a text status
     ("2 / 5 · Catalogue") instead of tiny dots; arrow keys when focused.
     Every slide still opens the full-size viewer. Enhanced by showcase.js. */
  function ScreenCarousel(shots, o) {
    o = o || {};
    const n = shots.length;
    return `<div class="scar${o.cls ? " " + o.cls : ""}" data-carousel>
  <div class="scar-track" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${esc(o.label || "Screens")}. Swipe, or use the previous and next buttons.">
    <ul class="scar-list">${shots.map((sh, i) => `<li class="scar-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}: ${esc(sh.caption || sh.alt)}" data-caption="${esc(sh.caption || "")}">${SmartphoneMockup(sh, { sizes: "(max-width: 700px) 62vw, 260px" })}</li>`).join("")}</ul>
  </div>
  <div class="scar-ctl">
    <button class="scar-btn" type="button" data-dir="-1" aria-label="Previous screen"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <p class="scar-status" aria-live="polite"><b>1</b> / ${n}<span class="scar-cap">${shots[0] && shots[0].caption ? " · " + esc(shots[0].caption) : ""}</span></p>
    <button class="scar-btn" type="button" data-dir="1" aria-label="Next screen"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
  </div>
</div>`;
  }

  const StatusBadge = (p) => `<span class="st-badge st-${STATUS[p.status] || "demo"}"><i aria-hidden="true"></i>${esc(p.status)}</span>`;

  /* ---------- Homepage: featured project ---------- */
  function FeaturedProject(p) {
    const s = p.screens;
    return `
<article class="fpj" style="--pacc:${esc(p.accent)}" aria-labelledby="fpj-${esc(p.slug)}">
  <div class="fpj-media" role="group" aria-label="Real screenshots of the ${esc(p.shortName)} website">
    ${BrowserFrame(s.desktop, { url: p.liveUrl, cls: "fpj-desk", useSmall: false, sizes: "(max-width: 900px) 92vw, 640px" })}
    <div class="fpj-phones">${s.mobile.slice(0, 2).map((m, i) => SmartphoneMockup(m, { cls: "fpj-ph fpj-ph" + (i + 1) })).join("")}</div>
  </div>
  ${s.tour && s.tour.length ? `<div class="fpj-mob">${ScreenCarousel(s.tour, { label: "Mobile screens of the " + p.shortName + " website" })}</div>` : ""}
  <div class="fpj-body">
    <p class="fpj-meta"><span class="fpj-num">Project ${esc(p.id)}</span>${StatusBadge(p)}<span class="fpj-type">${esc(p.type)}</span></p>
    <h3 id="fpj-${esc(p.slug)}">${esc(p.name)}</h3>
    <p class="fpj-cat">${esc(p.category)}</p>
    <p>${esc(p.summary)}</p>
    <ul class="fpj-hl">${p.highlights.map((h) => `<li>${icon("check")}${esc(h)}</li>`).join("")}</ul>
    <div class="fpj-cta">
      <a class="btn btn-primary btn-arrow" href="/projects/${esc(p.slug)}/">View Case Study</a>
      <a class="btn btn-ghost" href="${esc(p.liveUrl)}" target="_blank" rel="noopener" aria-label="View live website: ${esc(p.shortName)} (opens in a new tab)">View Live Website ${icon("ext")}</a>
    </div>
  </div>
</article>`;
  }

  function FeaturedWork(projects) {
    const list = projects.filter((p) => p.featured);
    if (!list.length) return "";
    return `
<div class="fw" id="featured-work">
  <div class="fw-head reveal">
    <p class="eyebrow">Signature project</p>
    <h2 id="fw-h">Real Businesses. Thoughtful Technology. Measurable Experiences.</h2>
    <p class="sub">From business websites to custom digital platforms, we build practical technology that helps businesses move forward.</p>
  </div>
  ${list.map(FeaturedProject).join("")}
</div>`;
  }

  /* ---------- Case study sections ---------- */
  function ProjectHero(p) {
    const s = p.screens;
    return `
<section class="cs-hero" id="top" aria-labelledby="cs-title">
  <div class="container cs-hero-grid">
    <div class="cs-hero-copy">
      <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/#projects">Projects</a></li><li aria-current="page">Project ${esc(p.id)}</li></ol></nav>
      <p class="cs-labels"><span class="cs-label">Project ${esc(p.id)}</span><span class="cs-label">${esc(p.industry.split(" / ")[0])}</span><span class="cs-label">Responsive website</span>${StatusBadge(p)}</p>
      <h1 id="cs-title">${esc(p.hero.title)}</h1>
      <p class="lead">${esc(p.hero.subtitle)}</p>
      <p class="cs-client">${esc(p.client)} · ${esc(p.location)}</p>
      <div class="actions">
        <a class="btn btn-primary" href="${esc(p.liveUrl)}" target="_blank" rel="noopener" aria-label="View live website (opens in a new tab)">View Live Website ${icon("ext")}</a>
        <a class="btn btn-ghost btn-arrow" href="#devices">Explore Project</a>
      </div>
    </div>
    <div class="cs-hero-media">
      ${LaptopMockup(s.desktop, { url: p.liveUrl, eager: true, sizes: "(max-width: 900px) 92vw, 680px" })}
      ${SmartphoneMockup(s.mobile[0], { cls: "cs-hero-phone", eager: true })}
    </div>
  </div>
</section>`;
  }

  function DeviceModeSelector() {
    const modes = [["desktop", "Desktop"], ["tablet", "Tablet"], ["mobile", "Mobile"]];
    return `<div class="dms" role="tablist" aria-label="Choose a device">${modes.map(([k, l], i) => `<button class="dms-btn" type="button" role="tab" id="dm-${k}" aria-controls="dp-${k}" aria-selected="${i === 0}" aria-label="${l} view" tabindex="${i === 0 ? 0 : -1}" data-mode="${k}">${icon(k)}<span>${l}</span></button>`).join("")}<span class="dms-ind" aria-hidden="true"></span></div>`;
  }

  function DeviceShowcase(p) {
    const s = p.screens;
    return `
<section class="cs-sec cs-devices" id="devices" aria-labelledby="devices-h">
  <div class="container">
    <div class="cs-head reveal"><p class="eyebrow">Responsive showcase</p><h2 id="devices-h">One catalogue. Every screen.</h2><p class="sub">The same live website captured at desktop, tablet and phone widths. Select a device, then open any screen to inspect it full size.</p></div>
    ${DeviceModeSelector()}
    <div class="dsc">
      <div class="dsc-panel is-on" role="tabpanel" id="dp-desktop" aria-labelledby="dm-desktop">${LaptopMockup(s.desktop, { url: p.liveUrl, sizes: "(max-width: 900px) 94vw, 960px" })}<p class="dsc-cap">Desktop · 1440px wide</p></div>
      <div class="dsc-panel" role="tabpanel" id="dp-tablet" aria-labelledby="dm-tablet" hidden>${TabletMockup(s.tablet, { sizes: "(max-width: 760px) 80vw, 420px" })}<p class="dsc-cap">Tablet · 820px wide</p></div>
      <div class="dsc-panel" role="tabpanel" id="dp-mobile" aria-labelledby="dm-mobile" hidden><div class="dsc-phones">${s.mobile.map((m) => SmartphoneMockup(m)).join("")}</div><p class="dsc-cap">Phone · 390px wide · two different real screens</p></div>
    </div>
  </div>
</section>`;
  }

  function ProjectOverview(p) {
    const o = p.overview;
    return `
<section class="cs-sec cs-paper" id="overview" aria-labelledby="overview-h">
  <div class="container cs-ov">
    <div class="reveal"><p class="eyebrow">Project overview</p><h2 id="overview-h">A shop counter, rebuilt for the phone in every customer's pocket.</h2>${o.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
    <dl class="cs-facts reveal">${o.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${k === "Project status" ? StatusBadge(p) : esc(v)}</dd></div>`).join("")}</dl>
  </div>
</section>`;
  }

  function Challenge(p) {
    const c = p.challenge;
    return `
<section class="cs-sec" id="challenge" aria-labelledby="challenge-h">
  <div class="container">
    <div class="cs-head reveal"><p class="eyebrow">The business challenge</p><h2 id="challenge-h">What the shop needed online.</h2><p class="sub">${esc(c.intro)}</p></div>
    <ol class="cs-chal">${c.points.map(([t, d], i) => `<li class="reveal"><span class="cs-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
  </div>
</section>`;
  }

  function FeatureGrid(p) {
    const find = (key) => p.gallery.find((g) => g.src.indexOf("/" + key + ".webp") > -1);
    return `
<section class="cs-sec cs-solution" id="solution" aria-labelledby="solution-h">
  <div class="container">
    <div class="cs-head reveal"><p class="eyebrow">The solution</p><h2 id="solution-h">How we built it.</h2><p class="sub">Six capabilities, each one live on the delivered website. Every card opens the real screen where you can see it working.</p></div>
    <div class="fg">${p.features.map((f, i) => {
      const s = f.shot && find(f.shot);
      const media = s ? Zoom(s, Img(s, { useSmall: s.frame !== "phone" }), "See it on the live site: " + f.title) : `<a class="fg-private" href="${esc(f.anchor || "#")}">${icon("lock")}<span>Private admin area — see details below</span></a>`;
      return `<article class="fg-card reveal${s && s.frame === "phone" ? " fg-phone" : ""}"><div class="fg-media">${media}</div><div class="fg-body"><span class="fg-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div></article>`;
    }).join("")}</div>
  </div>
</section>`;
  }

  function ScreenshotGallery(p) {
    const groups = [["browser", "Desktop screens"], ["phone", "Mobile screens"], ["tablet", "Tablet"]];
    return `
<section class="cs-sec cs-paper" id="screens" aria-labelledby="screens-h">
  <div class="container">
    <div class="cs-head reveal"><p class="eyebrow">Screen gallery</p><h2 id="screens-h">The website, screen by screen.</h2><p class="sub">Real captures of the live website. Select any screen to view it full size, then use the arrow keys to move through the gallery.</p></div>
    ${groups.map(([f, label]) => {
      const items = p.gallery.filter((g) => g.frame === f);
      if (!items.length) return "";
      return `<h3 class="sg-h">${label}</h3><ul class="sg sg-${f}">${items.map((s) => `<li class="reveal">${frameFor(s, { useSmall: f !== "phone", caption: s.alt, url: p.liveUrl })}</li>`).join("")}</ul>`;
    }).join("")}
  </div>
</section>`;
  }

  function AdminSection(p) {
    const a = p.admin;
    if (!a) return "";
    return `
<section class="cs-sec cs-admin" id="admin" aria-labelledby="admin-h">
  <div class="container cs-adm">
    <div class="reveal"><p class="eyebrow">Administration</p><h2 id="admin-h">${esc(a.title)}</h2><p class="lead">${esc(a.intro)}</p><p class="cs-private">${icon("lock")}${esc(a.note)}</p></div>
    <ul class="adm-list reveal">${a.points.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ul>
  </div>
</section>`;
  }

  function TechnologyStack(p) {
    return `
<section class="cs-sec" id="tech" aria-labelledby="tech-h">
  <div class="container cs-tech">
    <div class="reveal"><p class="eyebrow">Technology</p><h2 id="tech-h">A dependable, client-owned stack.</h2><p>Chosen for fast, search-friendly pages and low running costs. The database, code repository and hosting are on the client's own accounts.</p></div>
    <ul class="tech-list reveal">${p.tech.map(([n, d]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("")}</ul>
  </div>
</section>`;
  }

  function ResponsiveSection(p) {
    const r = p.responsive;
    return `
<section class="cs-sec cs-paper" id="responsive" aria-labelledby="resp-h">
  <div class="container cs-resp">
    <div class="cs-resp-media reveal">${BrowserFrame(r.pair[0], { url: p.liveUrl, useSmall: true, cls: "resp-desk" })}${SmartphoneMockup(r.pair[1], { cls: "resp-ph" })}</div>
    <div class="reveal"><p class="eyebrow">Responsive experience</p><h2 id="resp-h">Designed for the phone, comfortable on desktop.</h2><p>The same part page on a 1440px desktop and a 390px phone. Most customers arrive on mobile, so every enquiry path stays one tap away.</p>
      <ul class="ticks2">${r.points.map((t) => `<li>${icon("check")}${esc(t)}</li>`).join("")}</ul></div>
  </div>
</section>`;
  }

  function ProjectTimeline(p) {
    return `
<section class="cs-sec" id="process" aria-labelledby="process-h">
  <div class="container">
    <div class="cs-head reveal"><p class="eyebrow">Delivery story</p><h2 id="process-h">From requirements to handover.</h2></div>
    <ol class="tl">${p.timeline.map(([t, d], i) => `<li class="reveal" style="--i:${i}"><span class="tl-dot" aria-hidden="true"></span><div><p class="tl-step">Step ${i + 1}</p><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ol>
  </div>
</section>`;
  }

  function ProjectCTA(p) {
    const c = p.cta;
    return `
<section class="cs-sec cs-cta" id="start" aria-labelledby="cta-h">
  <div class="container"><div class="cta-card reveal">
    <h2 id="cta-h">${esc(c.title)}</h2><p class="lead">${esc(c.text)}</p>
    <div class="actions"><a class="btn btn-primary btn-arrow" href="/?project=${esc(p.slug)}&amp;service=${encodeURIComponent(p.ctaService || "Websites & Web Applications")}#contact">Start Your Project</a><a class="btn btn-ghost" href="/#services">Explore STB Services</a></div>
    <p class="cta-fine">Prefer email? <a href="mailto:samtechbuilds@gmail.com?subject=${encodeURIComponent("Project enquiry (via " + p.shortName + " case study)")}">samtechbuilds@gmail.com</a></p>
  </div></div>
</section>`;
  }

  // demos: optional [{name, category, tagline, url}] — STB's own live demo products (status "Concept / Demo").
  function RelatedProjects(p, all, demos) {
    const others = all.filter((x) => x.slug !== p.slug && x.caseStudy);
    const cases = others.map((x) => `<li><a class="rp-card" href="/projects/${esc(x.slug)}/">${Img(x.screens.cover, { useSmall: true })}<span class="rp-b">${StatusBadge(x)}<b>${esc(x.name)}</b><span>${esc(x.category)}</span></span></a></li>`).join("");
    const demoItems = (demos || []).map((d) => `<li><a class="rp-card rp-demo" href="${esc(d.url)}" target="_blank" rel="noopener" aria-label="${esc(d.name)} live demo (opens in a new tab)"><span class="rp-b">${StatusBadge({ status: "Concept / Demo" })}<b>${esc(d.name)}</b><span class="rp-cat">${esc(d.category)}</span><span>${esc(d.tagline)}</span><span class="rp-go">Open live demo ${icon("ext")}</span></span></a></li>`).join("");
    const items = cases + demoItems;
    return `
<section class="cs-sec cs-related" aria-labelledby="related-h">
  <div class="container">
    <div class="cs-head reveal"><p class="eyebrow">More from STB</p><h2 id="related-h">Explore more of our work.</h2><p class="sub">Beyond client websites, we build business software across education, inventory and operations. Try our product demos.</p></div>
    ${items ? `<ul class="rp">${items}</ul>` : ""}
    <p class="rp-more"><a class="btn btn-ghost btn-arrow" href="/#projects">See all projects and live demos</a></p>
  </div>
</section>`;
  }

  function ScreenshotLightbox() {
    return `<dialog class="lb" id="lightbox" aria-label="Screenshot viewer"><div class="lb-in"><div class="lb-top"><p class="lb-cap" id="lbCap" aria-live="polite"></p><span class="lb-count" id="lbCount"></span><button class="lb-x" type="button" data-lb-close aria-label="Close viewer">&times;</button></div><div class="lb-stage"><button class="lb-nav lb-prev" type="button" data-lb-prev aria-label="Previous screenshot">&#8249;</button><img id="lbImg" alt="" /><button class="lb-nav lb-next" type="button" data-lb-next aria-label="Next screenshot">&#8250;</button></div></div></dialog>`;
  }

  // Mobile quick-contact bar for case-study pages (shown/hidden by showcase.js).
  function CaseQuickBar(p, waUrl) {
    return `<nav class="mobile-sticky ms-case" id="mobileSticky" aria-label="Quick contact"><a class="ms-enquiry" href="/?project=${esc(p.slug)}&amp;service=${encodeURIComponent(p.ctaService || "Websites & Web Applications")}#contact"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>Start Your Project</a>${waUrl ? `<a class="ms-wa" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens WhatsApp)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.7-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.1.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.1.3.7 1.1 1.4 1.8 1 .9 1.8 1.1 2 1.3.3.1.4.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>WhatsApp</a>` : ""}</nav>`;
  }

  // Project navigation bar. On case-study pages this is the ONLY navigation (the site header is
  // not rendered), so it carries a home link, the section links and the main call to action.
  function SubNav(p) {
    const items = [["overview", "Overview"], ["challenge", "Challenge"], ["solution", "Solution"], ["screens", "Screens"], ["admin", "Admin"], ["tech", "Technology"], ["process", "Process"]];
    return `<nav class="subnav" id="subnav" aria-label="${esc(p ? p.shortName + " case study" : "Case study")}"><div class="container">
  <a class="subnav-home" href="/" aria-label="Sam Tech Builds — back to home"><img src="/assets/logo-96.png" width="34" height="34" alt="" /><span class="subnav-brand">STB</span></a>
  <ul>${items.map(([k, l]) => `<li><a href="#${k}">${l}</a></li>`).join("")}</ul>
  <a class="btn btn-primary btn-sm" href="#start">Start a Project</a>
</div></nav>`;
  }

  function CaseStudyBody(p, all, demos) {
    return [SubNav(p), ProjectHero(p), DeviceShowcase(p), ProjectOverview(p), Challenge(p), FeatureGrid(p), ScreenshotGallery(p), AdminSection(p), TechnologyStack(p), ResponsiveSection(p), ProjectTimeline(p), ProjectCTA(p), RelatedProjects(p, all, demos)].join("\n");
  }

  const api = { ScreenCarousel, CaseQuickBar, esc, Img, Zoom, BrowserFrame, LaptopMockup, TabletMockup, SmartphoneMockup, DeviceModeSelector, DeviceShowcase, FeaturedProject, FeaturedWork, ProjectHero, ProjectOverview, Challenge, FeatureGrid, ScreenshotGallery, AdminSection, TechnologyStack, ResponsiveSection, ProjectTimeline, ProjectCTA, RelatedProjects, ScreenshotLightbox, SubNav, CaseStudyBody, StatusBadge };
  root.STBShowcase = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
