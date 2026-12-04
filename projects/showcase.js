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

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  if (lb && lb.showModal) {
    const img = $("#lbImg"), cap = $("#lbCap"), count = $("#lbCount");
    let list = [], idx = 0, opener = null;
    // Unique screens in page order (the same screen can appear in several sections).
    const collect = () => {
      const seen = new Set();
      return $$("[data-lb]").filter((b) => !b.closest("[hidden]")).map((b) => ({ src: b.dataset.lb, alt: b.dataset.lbAlt, w: +b.dataset.lbW, h: +b.dataset.lbH }))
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
    const setMenu = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
    btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); } });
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
