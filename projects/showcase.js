/* Sam Tech Builds — Showcase interactions (progressive enhancement).
   Works on any page that contains showcase markup:
   - Device mode selector (tabs, arrow-key navigation)
   - Screenshot lightbox (Esc, ←/→, focus return, swipe)
   On case-study pages (body[data-page="case"]) it also runs the header,
   mobile menu, scroll reveal and section highlighting that script.js
   handles on the homepage. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCase = document.body.dataset.page === "case";

  /* ---------- Device mode selector ---------- */
  $$(".dms").forEach((tabs) => {
    const btns = $$(".dms-btn", tabs);
    const ind = $(".dms-ind", tabs);
    const place = (b) => { if (ind) { ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft - 4}px)`; } };
    const select = (b, focus) => {
      btns.forEach((x) => {
        const on = x === b;
        x.setAttribute("aria-selected", on);
        x.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(x.getAttribute("aria-controls"));
        if (!panel) return;
        if (on) { panel.hidden = false; requestAnimationFrame(() => panel.classList.add("is-on")); }
        else { panel.classList.remove("is-on"); panel.hidden = true; }
      });
      place(b);
      if (focus) b.focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => select(b));
      b.addEventListener("keydown", (e) => {
        const k = e.key;
        let n = null;
        if (k === "ArrowRight") n = btns[(i + 1) % btns.length];
        if (k === "ArrowLeft") n = btns[(i - 1 + btns.length) % btns.length];
        if (k === "Home") n = btns[0];
        if (k === "End") n = btns[btns.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    const cur = btns.find((b) => b.getAttribute("aria-selected") === "true") || btns[0];
    place(cur);
    addEventListener("resize", () => place(btns.find((b) => b.getAttribute("aria-selected") === "true")), { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(btns.find((b) => b.getAttribute("aria-selected") === "true")));
  });

  /* ---------- Screen carousel ---------- */
  $$("[data-carousel]").forEach((car) => {
    const track = $(".scar-track", car), slides = $$(".scar-slide", car);
    const prev = $('[data-dir="-1"]', car), next = $('[data-dir="1"]', car);
    const num = $(".scar-status b", car), cap = $(".scar-cap", car);
    let cur = 0;
    const set = (i) => {
      cur = i;
      num.textContent = i + 1;
      const c = slides[i].dataset.caption; cap.textContent = c ? " · " + c : "";
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    };
    const go = (i) => {
      i = Math.max(0, Math.min(slides.length - 1, i));
      const s = slides[i];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      set(i);
    };
    prev.addEventListener("click", () => go(cur - 1));
    next.addEventListener("click", () => go(cur + 1));
    track.addEventListener("keydown", (e) => {
      if (e.target !== track) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    });
    // Keep the status in sync with swipes: the slide nearest the centre is the current one.
    let raf = 0;
    track.addEventListener("scroll", () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0, dist = Infinity;
        slides.forEach((sl, i) => { const d = Math.abs(sl.offsetLeft + sl.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
        if (best !== cur) set(best);
      });
    }, { passive: true });
    set(0);
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  if (lb && lb.showModal) {
    const img = $("#lbImg"), cap = $("#lbCap"), count = $("#lbCount");
    let list = [], idx = 0, opener = null;
    // Unique screens in page order (the same screen can appear in several sections).
    const collect = () => {
      const seen = new Set();
      // Only screens that are actually displayed (desktop-only or phone-only layouts are skipped).
      return $$("[data-lb]").filter((b) => b.getClientRects().length > 0).map((b) => ({ src: b.dataset.lb, alt: b.dataset.lbAlt, w: +b.dataset.lbW, h: +b.dataset.lbH }))
        .filter((s) => (seen.has(s.src) ? false : seen.add(s.src)));
    };
    const show = (i) => {
      idx = (i + list.length) % list.length;
      const s = list[idx];
      lb.classList.toggle("is-phone", s.w < s.h);
      img.src = s.src; img.alt = s.alt; img.width = s.w; img.height = s.h;
      cap.textContent = s.alt; count.textContent = `${idx + 1} / ${list.length}`;
    };
    const open = (btn) => {
      list = collect(); opener = btn;
      show(Math.max(0, list.findIndex((s) => s.src === btn.dataset.lb)));
      lb.showModal(); document.documentElement.classList.add("lock");
      $("[data-lb-close]", lb).focus();
    };
    const close = () => lb.close();
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lb]");
      if (b) { e.preventDefault(); open(b); return; }
      if (e.target.closest("[data-lb-close]")) close();
      if (e.target.closest("[data-lb-prev]")) show(idx - 1);
      if (e.target.closest("[data-lb-next]")) show(idx + 1);
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); show(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(idx - 1); }
    });
    lb.addEventListener("close", () => { document.documentElement.classList.remove("lock"); img.removeAttribute("src"); if (opener) opener.focus(); });
    let sx = null;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; }, { passive: true });
  }

  if (!isCase) return;

  /* ---------- Header + mobile menu (case-study pages) ---------- */
  const header = $("#siteHeader"), btn = $("#menuBtn"), nav = $("#nav");
  if (header) { const onScroll = () => header.classList.toggle("scrolled", scrollY > 24); addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
  if (btn && nav) {
    // Modal drawer on small screens: background inert, Esc / link / resize closes, focus returns.
    const behind = () => $$("main, footer, .mobile-sticky, .skip, .subnav");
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
    matchMedia("(max-width: 1000px)").addEventListener("change", (e) => { if (!e.matches && nav.classList.contains("open")) setMenu(false); });
  }

  // Quick-contact bar: hidden while the hero buttons, the final CTA or the footer are on screen.
  const bar = $("#mobileSticky");
  if (bar && "IntersectionObserver" in window) {
    const seen = new Set();
    const bo = new IntersectionObserver((es) => { es.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target))); bar.classList.toggle("ms-show", seen.size === 0); });
    [".cs-hero .actions", "#start", ".cs-foot"].forEach((q) => { const el = $(q); if (el) bo.observe(el); });
  }

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Scroll reveal ---------- */
  const items = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));

  /* ---------- Sticky sub-navigation: highlight current section ---------- */
  const sub = $("#subnav");
  if (sub && "IntersectionObserver" in window) {
    const links = $$("a[href^='#']", sub);
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const so = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = map.get(en.target.id);
      if (a) {
        a.setAttribute("aria-current", "true");
        const ul = a.closest("ul"); // keep the active link visible in the horizontally scrolling bar
        if (ul && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
      }
    }), { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) so.observe(s); });
  }
})();
