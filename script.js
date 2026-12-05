(() => {
  const S = window.SITE;
  if (!S) { console.error("config.js failed to load"); return; }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lis = (a, cls = "") => `<ul class="${cls}">${a.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const fill = (key, html) => { const el = $(`[data-render="${key}"]`); if (el) el.innerHTML = html; };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Render content from config.js ----------
  const ICONS = {
    web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
    app: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-6M2 20h20"/>',
    auto: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
    api: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    hex: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
    db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    android: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3M9 6h6"/>',
    ai: '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .7-.8 2-.8-2-2-.7 2-.8z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  };
  // Map older service names (links, bookmarks) to the current form options.
  const svcName = (v) => (S.serviceAliases && S.serviceAliases[v]) || v;
  const icon = (k) => `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ""}</svg></span>`;
  const PV = {
    dash: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="sk"><b></b><b></b><b></b></div><div class="bars"><b style="--h:40%"></b><b style="--h:70%"></b><b style="--h:52%"></b><b style="--h:88%"></b><b style="--h:62%"></b><b style="--h:80%"></b></div></div></div>',
    stream: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="player"><i></i></div><div class="seek"><b></b></div></div></div>',
    flow: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="cols"><div><b></b><b></b></div><div><b></b></div><div><b></b><b></b><b></b></div></div></div></div>',
    mobile: '<div class="phone"><b></b><b></b><b class="s"></b><b class="a"></b></div>',
    grid: '<div class="dots"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div>',
  };

  // Project card — adds client-highlight class for client projects
  const projectCard = (p) => {
    const isClient = p.client === true;
    const cls = isClient ? "card proj spot reveal client-highlight" : "card proj spot reveal";
    return `
    <article class="${cls}"><div class="pv${isClient ? " fp-pv" : ""}" aria-hidden="true">${PV[p.preview] || ""}</div>
      <div class="pbody">
      ${isClient ? '<span class="client-badge">Live Client Project</span>' : ""}
      <p class="kind">${esc(p.kind)}</p><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      ${p.stats ? `<dl class="stats">${p.stats.map((s) => `<div><dd>${esc(s[0])}</dd><dt>${esc(s[1])}</dt></div>`).join("")}</dl>` : ""}
      ${lis(p.tags, "tags")}
      ${p.links.length ? `<div class="plinks">${p.links.map((l) => `<a class="btn btn-sm ${l.type === "code" ? "btn-ghost" : "btn-primary"}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.label)}: ${esc(p.name)} (opens in a new tab)">${esc(l.label)}</a>`).join("")}</div>` : ""}
      </div></article>`;
  };

  // Compact project card for horizontal scroll
  const compactCard = (p) => {
    const isClient = p.client === true;
    return `
    <article class="card spot compact-proj${isClient ? " client-highlight" : ""}">
      <div class="compact-pv" aria-hidden="true">${PV[p.preview] || ""}</div>
      <div class="compact-body">
        ${isClient ? '<span class="client-badge">Client</span>' : ""}
        <p class="kind">${esc(p.kind)}</p><h3>${esc(p.name)}</h3>
        <p class="compact-desc">${esc(p.desc)}</p>
        ${lis(p.tags.slice(0, 3), "tags")}
        ${p.links.length ? `<div class="plinks">${p.links.map((l) => `<a class="btn btn-sm btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("")}</div>` : ""}
      </div></article>`;
  };

  // Services: each card is ONE link (single action) that opens the form with the service preselected.
  fill("services", S.services.map((s) => `
    <li class="reveal"><a class="svc-card" href="#contact" data-service="${esc(s.title)}">
      ${icon(s.icon)}<span class="svc-txt"><h3>${esc(s.title)}</h3><span class="svc-blurb">${esc(s.blurb)}</span>${s.examples ? `<span class="svc-ex">${esc(s.examples)}</span>` : ""}</span>
      <span class="svc-go">Discuss this<span class="sr-only"> service</span> <span aria-hidden="true">→</span></span></a></li>`).join(""));

  // Additional services as compact pills (informational, not links)
  fill("additional", S.additional.map((t) => `<li class="addl-pill">${esc(t)}</li>`).join(""));

  // ---------- Featured products + detail dialog ----------
  const FV = {
    cf: '<div class="mk"><aside><i></i><i></i><i></i><i></i></aside><div class="mk-m"><div class="k3"><b><s></s>Students</b><b><s></s>Enquiries</b><b><s></s>Fees</b></div><div class="ln"><span>Follow-up</span><em>Today</em></div><div class="ln"><span>Admission</span><em class="g">Admitted</em></div><div class="att"><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div></div></div>',
    sp: '<div class="mk"><div class="mk-m wide"><div class="sbar"></div><div class="tr"><span>Product A</span><u style="--w:80%"></u></div><div class="tr"><span>Product B</span><u style="--w:55%"></u></div><div class="tr"><span>Product C</span><u style="--w:18%" class="lo"></u><em class="am">Low stock</em></div><div class="tr"><span>Product D</span><u style="--w:66%"></u></div></div><div class="inv"><b>Invoice</b><i></i><i></i><i class="s"></i><em>Paid</em></div></div>',
    op: '<div class="mk"><div class="mk-m wide"><div class="k3"><b><s></s>Records</b><b><s></s>On time</b><b><s></s>Breached</b></div><svg viewBox="0 0 240 80" preserveAspectRatio="none"><path d="M0 62 L40 48 L80 54 L120 30 L160 38 L200 14 L240 22" fill="none" stroke="currentColor" stroke-width="2.5"/></svg><div class="bars2"><b style="--h:50%"></b><b style="--h:78%"></b><b style="--h:40%"></b><b style="--h:66%"></b><b style="--h:88%"></b></div></div><div class="don"><i></i><span>SLA</span></div></div>',
  };
  const pv = (f, note) => `<div class="fp-pv" style="--acc:${f.accent}" role="img" aria-label="Illustrative interface preview of ${esc(f.name)}">${FV[f.key]}<span class="fp-note">${note}</span></div>`;
  const liveBtn = (f) => `<a class="btn btn-primary btn-sm" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" aria-label="Live Demo: ${esc(f.name)} (opens in a new tab)">Live Demo</a>`;
  fill("featured", S.featured.map((f) => `
    <article class="fp reveal" style="--acc:${f.accent}">${pv(f, "Illustrative preview")}
      <div class="fp-body"><p class="kind">${esc(f.label || "STB product")}</p><p class="fp-cat">${esc(f.category)}</p><h3>${esc(f.name)}</h3><p class="fp-tag">${esc(f.tagline)}</p><p>${esc(f.desc)}</p>
        ${lis(f.highlights, "ticks")}${lis(f.tech, "tags")}
        <div class="plinks">${liveBtn(f)}<button class="btn btn-ghost btn-sm" type="button" data-open="${f.key}" aria-label="Explore project: ${esc(f.name)}">Explore Project</button></div></div></article>`).join(""));

  const dlg = $("#pd"), sec = (t, b) => `<section><h4>${t}</h4>${b}</section>`;
  const openP = (k) => {
    const f = S.featured.find((x) => x.key === k); if (!f || !dlg.showModal) return;
    $("#pd-body").innerHTML = `${pv(f, "Illustrative preview, not a screenshot")}<div class="pd-txt" style="--acc:${f.accent}"><p class="kind">${esc(f.category)}</p><h3 id="pd-t">${esc(f.name)}</h3><p class="lead">${esc(f.tagline)}</p>
      ${sec("Product overview", `<p>${esc(f.desc)}</p>`)}${sec("The business problem", `<p>${esc(f.problem)}</p>`)}${sec("The solution", `<p>${esc(f.solution)}</p>`)}
      ${sec("Main features", lis(f.features, "ticks two"))}${sec("Technology", lis(f.tech, "tags"))}<div class="plinks">${liveBtn(f)}<button class="btn btn-ghost btn-sm" type="button" data-close>Close</button></div></div>`;
    dlg.showModal(); document.documentElement.classList.add("lock"); dlg.scrollTop = 0;
  };
  document.addEventListener("click", (e) => { const o = e.target.closest("[data-open]"); if (o) openP(o.dataset.open); if (e.target.closest("[data-close]")) dlg.close(); });
  $("#pdClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => document.documentElement.classList.remove("lock"));

  // Featured project cards (top ones with client highlight)
  fill("projects-featured", S.projects.filter((p) => p.featured).map(projectCard).join(""));

  // More projects — horizontal scroll strip
  fill("projects-more", S.projects.filter((p) => !p.featured).map(compactCard).join(""));

  // ---------- Tech marquee — all skills flattened ----------
  const allTech = S.skills.flatMap((g) => g.items);
  const marqueeHTML = allTech.map((t) => `<span class="marquee-item">${esc(t)}</span>`).join("");
  fill("marquee", marqueeHTML + marqueeHTML); // duplicate for seamless loop

  // Process steps — inline compact version in About
  fill("process-inline", S.process.map((s) => `<li class="reveal"><span class="step-num"></span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join(""));

  fill("pricing", S.pricing.items.map((i) => `
    <article class="card pcard spot reveal"><p class="ptag">${esc(i.tag)}</p><h3 class="pname">${esc(i.name)}</h3><p class="pprice${/\d/.test(i.price) ? "" : " q"}">${esc(i.price)}</p><p class="pd">${esc(i.detail)}</p>
      <a class="link" href="#contact" data-service="${esc(i.service)}">${esc(i.cta)}</a></article>`).join(""));
  fill("pricing-note", esc(S.pricing.note));
  fill("faq", S.faq.map((f) => `<details class="faq reveal"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join(""));
  fill("footer-services", S.services.slice(0, 5).map((s) => `<li><a href="#services">${esc(s.title)}</a></li>`).join("") + `<li><a href="#services">All services</a></li>`);

  // ---------- Collapsible "See more" sections ----------
  const collapse = (containerSel, limit, label) => {
    const wrap = $(containerSel); if (!wrap) return;
    const kids = [...wrap.children];
    if (kids.length <= limit) return;
    kids.forEach((el, i) => { if (i >= limit) { el.classList.add("collapsed-item"); el.hidden = true; } });
    const toggle = document.createElement("button");
    toggle.className = "btn btn-ghost btn-sm see-more-btn";
    toggle.textContent = label || `See more (${kids.length - limit})`;
    toggle.setAttribute("aria-expanded", "false");
    const lessLabel = "Show less";
    wrap.after(toggle);
    toggle.addEventListener("click", () => {
      const show = toggle.getAttribute("aria-expanded") === "false";
      kids.forEach((el, i) => { if (i >= limit) { el.hidden = !show; if (show) el.classList.add("in"); } });
      toggle.setAttribute("aria-expanded", show);
      toggle.textContent = show ? lessLabel : (label || `See more (${kids.length - limit})`);
      if (!show) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  collapse("[data-render='faq']", 4, "More questions");
  collapse("[data-render='pricing']", 4, "See all pricing");

  // ---------- Contact details (single source: config.js) ----------
  const C = S.contact;
  $$("[data-email]").forEach((a) => { a.href = `mailto:${C.email}`; a.textContent = C.email; });
  $$("[data-email-btn]").forEach((a) => { a.href = `mailto:${C.email}`; });
  $$("[data-github]").forEach((a) => { a.href = C.github; });
  $$("[data-linkedin]").forEach((a) => { a.href = C.linkedin; });
  if (C.instagram) $$("[data-instagram]").forEach((a) => { a.href = C.instagram; });
  if (C.telegram) $$("[data-telegram]").forEach((a) => { a.href = C.telegram; });
  $$("[data-location]").forEach((el) => { el.textContent = C.location; });
  const waOk = /^\d{10,15}$/.test(C.whatsapp || "");
  if (waOk) {
    const waUrl = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C.whatsappMessage)}`;
    $$("[data-wa]").forEach((a) => { a.href = waUrl; });
    const waFloat = $("[data-wa-float]");
    if (waFloat) { waFloat.href = waUrl; waFloat.hidden = false; }
  } else {
    $$("[data-wa], [data-wa-row]").forEach((el) => (el.hidden = true));
    const waFloat = $("[data-wa-float]");
    if (waFloat) waFloat.hidden = true;
    const msWa = $(".ms-wa");
    if (msWa) msWa.hidden = true;
    console.warn("WhatsApp number in config.js is still a placeholder — WhatsApp buttons are hidden.");
  }
  $("#year").textContent = new Date().getFullYear();

  // ---------- Header, mobile menu ----------
  const header = $("#siteHeader"), btn = $("#menuBtn"), nav = $("#nav");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // Mobile menu = modal drawer: background is inert (no focus, no screen reader, no scroll),
  // Esc / link / resize closes it, and focus returns to the menu button.
  const drawerMQ = matchMedia("(max-width: 1000px)");
  const behind = () => $$("main, footer, .mobile-sticky, .wa-float, .skip");
  const setMenu = (open, returnFocus) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("menu-open", open);
    behind().forEach((el) => { el.inert = open; });
    if (open) { const first = $("ul a", nav); if (first) setTimeout(() => first.focus(), 60); }
    else if (returnFocus) btn.focus();
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true", true));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => { if (nav.classList.contains("open")) setMenu(false); }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false, true); });
  drawerMQ.addEventListener("change", (e) => { if (!e.matches && nav.classList.contains("open")) setMenu(false); });

  document.addEventListener("click", (e) => { const a = e.target.closest("a[data-service]"); if (a) $("#service").value = svcName(a.dataset.service); });

  // ---------- Card spotlight ----------
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".spot");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  // ---------- Staggered scroll reveal ----------
  $$("[data-render], .pgrid").forEach((g) => [...g.children].forEach((el, i) => el.style.setProperty("--i", i % 6)));
  const items = $$(".reveal");
  const done = (el) => el.addEventListener("transitionend", (ev) => { if (ev.propertyName === "opacity") el.classList.remove("reveal", "in"); }, { once: true });
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); done(en.target); io.unobserve(en.target); } }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));

  // ---------- Animated counters ----------
  const animateCounters = () => {
    $$(".stats dd").forEach((dd) => {
      const text = dd.textContent;
      const num = parseInt(text.replace(/[^\d]/g, ""), 10);
      if (isNaN(num) || num < 2) return;
      const suffix = text.replace(/[\d,]+/, "");
      const prefix = text.match(/^[^\d]*/)?.[0] || "";
      let start = 0;
      const duration = 1200;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * num);
        dd.textContent = prefix + current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
  if ("IntersectionObserver" in window && !reduce) {
    const statsEl = $(".stats");
    if (statsEl) {
      const cio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { animateCounters(); cio.disconnect(); } }, { threshold: 0.3 });
      cio.observe(statsEl);
    }
  }

  // ---------- Custom cursor (desktop / fine pointers only) ----------
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const dot = Object.assign(document.createElement("div"), { className: "cur cur-dot" });
    const ring = Object.assign(document.createElement("div"), { className: "cur cur-ring" });
    [dot, ring].forEach((el) => { el.setAttribute("aria-hidden", "true"); document.body.appendChild(el); });
    document.documentElement.classList.add("has-cursor");
    const HOVER = "a,button,summary,label,select,[role=button],.card.spot";
    let x = -100, y = -100, rx = x, ry = y, raf = 0;
    const loop = () => {
      rx += (x - rx) * (reduce ? 1 : 0.17); ry += (y - ry) * (reduce ? 1 : 0.17);
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      const txt = !!e.target.closest("input,textarea");
      [dot, ring].forEach((el) => { el.classList.add("on"); el.classList.toggle("off", txt); });
      ring.classList.toggle("hover", !txt && !!e.target.closest(HOVER));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    addEventListener("pointerdown", () => ring.classList.add("down"));
    addEventListener("pointerup", () => ring.classList.remove("down"));
    document.documentElement.addEventListener("mouseleave", () => [dot, ring].forEach((el) => el.classList.remove("on")));
  }

  // ---------- Enquiry form ----------
  const form = $("#enquiryForm"), status = $("#formStatus"), submit = $("#submitBtn");
  const progressBars = $$(".form-progress span");
  // Email OR WhatsApp/phone is enough to reply, so visitors can send a short enquiry.
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneOk = (v) => { const d = v.replace(/\D/g, ""); return d.length >= 10 && d.length <= 15; };
  const rules = {
    name: (v) => v.trim().length < 2 && "Please enter your name.",
    email: (v) => {
      const e = v.trim(), ph = form.elements.phone.value.trim();
      if (e && !EMAIL.test(e)) return "Please enter a valid email address.";
      if (!e && !phoneOk(ph)) return "Please add an email or a WhatsApp number.";
      return false;
    },
    phone: (v) => v.trim() && !phoneOk(v) && "Please enter a valid phone number with country code.",
    message: (v) => v.trim().length < 10 && "Please describe your project (at least 10 characters).",
  };

  const updateProgress = () => {
    const fields = ["name", "email", "message"];
    const filled = fields.filter((k) => {
      const v = form.elements[k]?.value;
      return v && !rules[k](v);
    }).length;
    const level = Math.min(Math.ceil((filled / fields.length) * progressBars.length), progressBars.length);
    progressBars.forEach((bar, i) => bar.classList.toggle("active", i < level));
  };

  const validate = () => {
    let first = null;
    Object.keys(rules).forEach((k) => {
      const field = form.elements[k], msg = rules[k](field.value);
      $(`#e-${k}`).textContent = msg || "";
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg && !first) first = field;
    });
    return first;
  };
  const say = (text, cls) => { status.textContent = text; status.className = `status ${cls || ""}`; };
  // Returns the HTTP status (0 = network error / timeout).
  const post = async (url, init) => {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
    try { const r = await fetch(url, { ...init, signal: ctl.signal }); return r.status; }
    catch { return 0; } finally { clearTimeout(timer); }
  };
  const isOk = (code) => code >= 200 && code < 300;
  // Production (Vercel): /api/send-telegram. On the old Netlify address the Netlify Function
  // and Netlify Forms are used instead, so both deployments keep working during the move.
  const onNetlify = /\.netlify\.app$/.test(location.hostname);
  const deliver = async (data) => {
    const json = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) };
    if (onNetlify) {
      const [forms, fn] = await Promise.all([
        post("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(data).toString() }),
        post("/.netlify/functions/send-telegram", json),
      ]);
      return isOk(forms) || isOk(fn);
    }
    return isOk(await post("/api/send-telegram", json));
  };
  // If delivery fails, hand the visitor their own message, ready to send by email or WhatsApp.
  const fallbackText = (data) => {
    const field = (label, k) => (String(data.get(k) || "").trim() ? `${label}: ${String(data.get(k)).trim()}` : null);
    const details = [field("Name", "name"), field("Business", "business"), field("Email", "email"), field("WhatsApp/phone", "phone"), field("Service", "service"), field("Budget", "budget")].filter(Boolean);
    return ["Hello Sam Tech Builds, I'd like to discuss a project.", "", ...details, "", String(data.get("message") || "").trim().slice(0, 1200)].join("\n");
  };
  const showFallback = (data) => {
    const text = fallbackText(data);
    status.textContent = "";
    status.className = "status bad";
    status.append("We couldn't send your enquiry automatically. Your details are still in the form, and you can send them in one tap:");
    const row = document.createElement("span"); row.className = "fallback-row";
    const mk = (href, label, ext) => { const a = document.createElement("a"); a.className = "btn btn-ghost btn-sm"; a.href = href; a.textContent = label; if (ext) { a.target = "_blank"; a.rel = "noopener noreferrer"; } return a; };
    row.append(mk(`mailto:${C.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(text)}`, "Email these details"));
    if (waOk) row.append(mk(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`, "Send on WhatsApp", true));
    status.append(row);
  };
  Object.keys(rules).forEach((k) => {
    const f = form.elements[k];
    f.addEventListener("blur", () => {
      const m = rules[k](f.value);
      $(`#e-${k}`).textContent = m || "";
      f.setAttribute("aria-invalid", m ? "true" : "false");
      if (k === "phone" && form.elements.email.getAttribute("aria-invalid") === "true") { const em = rules.email(form.elements.email.value); $("#e-email").textContent = em || ""; form.elements.email.setAttribute("aria-invalid", em ? "true" : "false"); }
      updateProgress();
    });
    f.addEventListener("input", () => updateProgress());
  });

  // ---------- Contextual enquiry: /?project=<slug>&service=<name>#contact ----------
  const qs = new URLSearchParams(location.search);
  const ctxProject = (S.projectContext || {})[qs.get("project")];
  const ctxService = qs.get("service");
  const ctxSvc = ctxService && svcName(ctxService);
  if (ctxSvc && [...form.elements.service.options].some((o) => o.value === ctxSvc)) form.elements.service.value = ctxSvc;
  if (ctxProject) {
    form.elements.source.value = `Case study: ${ctxProject}`;
    const note = $("#formContext");
    note.textContent = `You came from our ${ctxProject} case study. We've started your message — edit it as you like.`;
    note.hidden = false;
    if (!form.elements.message.value.trim()) form.elements.message.value = `Interested in a website similar to the ${ctxProject} project.`;
    updateProgress();
  }
  let sending = false; // guards against double taps / repeated submits
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    const bad = validate();
    if (bad) { say("Please fix the highlighted fields.", "bad"); bad.focus(); return; }
    if (form.elements["bot-field"].value) { say("Thank you — your enquiry has been sent.", "ok"); form.reset(); updateProgress(); return; }
    sending = true; submit.disabled = true; submit.setAttribute("aria-busy", "true"); submit.classList.add("sending"); const label = submit.textContent; submit.textContent = "Sending…"; say("Sending your enquiry…");
    const data = new FormData(form);
    const delivered = await deliver(data);
    sending = false; submit.disabled = false; submit.removeAttribute("aria-busy"); submit.classList.remove("sending"); submit.textContent = label;
    if (delivered) {
      say("Thank you — your enquiry has been sent. We'll get back to you soon.", "ok");
      const keepSource = form.elements.source.value;
      form.reset(); form.elements.source.value = keepSource; updateProgress(); $$("[aria-invalid]", form).forEach((el) => el.setAttribute("aria-invalid", "false"));
    } else {
      // Never lose an enquiry: the form keeps every value, and prefilled email/WhatsApp fallbacks are offered.
      showFallback(data);
    }
  });

  // ---------- Mobile quick-contact bar ----------
  // Shows after the hero's own buttons scroll away; steps aside while the contact form,
  // the footer or the on-screen keyboard is in view, and while the menu or a dialog is open.
  const bar = $("#mobileSticky");
  if (bar && "IntersectionObserver" in window) {
    const seen = new Set();
    const update = () => {
      const typing = document.documentElement.classList.contains("typing");
      bar.classList.toggle("ms-show", seen.size === 0 && !typing); // nothing it would duplicate or cover is on screen
    };
    const watch = { hero: $(".hero .actions"), contact: $("#enquiryForm"), footer: $(".footer") };
    const io = new IntersectionObserver((es) => { es.forEach((en) => { const k = en.target.dataset.msKey; en.isIntersecting ? seen.add(k) : seen.delete(k); }); update(); }, { threshold: 0 });
    Object.entries(watch).forEach(([k, el]) => { if (el) { el.dataset.msKey = k; io.observe(el); } });
    document.addEventListener("focusin", (e) => { if (e.target.matches("input, textarea, select")) { document.documentElement.classList.add("typing"); update(); } });
    document.addEventListener("focusout", () => { setTimeout(() => { if (!document.activeElement || !document.activeElement.matches("input, textarea, select")) { document.documentElement.classList.remove("typing"); update(); } }, 50); });
  }

  // ---------- Offline fallback (PWA). Only on secure origins; never caches enquiries. ----------
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
})();
