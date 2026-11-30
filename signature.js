/* Signature Experience — immersive project showcases.
   Reads from window.SIGNATURE (signature-data.js) and renders a
   full-page tabbed overlay for each project. */
(() => {
  const SIG = window.SIGNATURE;
  if (!SIG) return;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---- Create the dialog element ---- */
  const dlg = document.createElement("dialog");
  dlg.className = "sig-dlg";
  dlg.id = "sigDlg";
  dlg.setAttribute("aria-labelledby", "sig-title");
  dlg.innerHTML = `<div class="sig-wrap"><button class="sig-close" type="button" aria-label="Close showcase">&times;</button><div class="sig-content" id="sig-content"></div></div>`;
  document.body.appendChild(dlg);

  const closeBtn = $(".sig-close", dlg);
  closeBtn.addEventListener("click", () => closeSig());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeSig(); });
  dlg.addEventListener("close", () => document.documentElement.classList.remove("lock"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dlg.open) closeSig(); });

  function closeSig() {
    dlg.classList.add("sig-closing");
    setTimeout(() => {
      dlg.close();
      dlg.classList.remove("sig-closing");
      document.documentElement.classList.remove("lock");
    }, 280);
  }

  /* ---- Tab content builders ---- */
  function buildOverview(p) {
    const o = p.overview;
    return `
      <div class="sig-overview">
        <div class="sig-hero-block">
          <span class="sig-type-badge" style="--sig-acc:${p.accent}">${esc(p.type)}</span>
          <h2 class="sig-headline">${esc(o.headline)}</h2>
          <p class="sig-desc">${esc(o.description)}</p>
          ${o.client ? `<p class="sig-meta"><span class="sig-meta-label">Client</span> ${esc(o.client)}</p>` : ""}
          <p class="sig-meta"><span class="sig-meta-label">Industry</span> ${esc(o.industry)}</p>
          ${o.timeline ? `<p class="sig-meta"><span class="sig-meta-label">Timeline</span> ${esc(o.timeline)}</p>` : ""}
        </div>
        <div class="sig-stats-row">
          ${o.stats.map((s) => `<div class="sig-stat"><span class="sig-stat-val">${esc(s.value)}</span><span class="sig-stat-label">${esc(s.label)}</span></div>`).join("")}
        </div>
        <div class="sig-overview-cta">
          <a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel)}</a>
        </div>
      </div>`;
  }

  function buildFeatures(p) {
    return `
      <div class="sig-features">
        <h3 class="sig-section-title">Verified Features</h3>
        <p class="sig-section-sub">Every feature listed below has been verified against the live ${p.type === "Client Project" ? "website" : "application"}.</p>
        <div class="sig-feature-grid">
          ${p.features.map((f, i) => `
            <div class="sig-feature-card" style="--i:${i}">
              <div class="sig-feature-num" style="--sig-acc:${p.accent}">${String(i + 1).padStart(2, "0")}</div>
              <h4>${esc(f.title)}</h4>
              <p>${esc(f.desc)}</p>
              ${f.verified ? '<span class="sig-verified">Verified</span>' : ""}
            </div>`).join("")}
        </div>
      </div>`;
  }

  function buildTech(p) {
    const t = p.tech;
    return `
      <div class="sig-tech">
        <h3 class="sig-section-title">Technology</h3>
        <div class="sig-stack-grid">
          ${t.stack.map((s) => `
            <div class="sig-stack-card">
              <div class="sig-stack-header">
                <span class="sig-stack-name">${esc(s.name)}</span>
                <span class="sig-stack-role">${esc(s.role)}</span>
              </div>
              <p>${esc(s.desc)}</p>
            </div>`).join("")}
        </div>
        <div class="sig-arch">
          <h4 class="sig-arch-title">Architecture Overview</h4>
          <div class="sig-arch-diagram" style="--sig-acc:${p.accent}">
            ${buildArchDiagram(t.architecture, p.accent)}
          </div>
        </div>
      </div>`;
  }

  function buildArchDiagram(arch, accent) {
    const layers = Object.entries(arch);
    return `<div class="sig-arch-layers">
      ${layers.map(([key, val], i) => `
        <div class="sig-arch-layer" style="--layer-i:${i}">
          <span class="sig-arch-key">${esc(key)}</span>
          <span class="sig-arch-val">${esc(val)}</span>
        </div>`).join("")}
    </div>`;
  }

  function buildJourney(p) {
    const j = p.journey;
    return `
      <div class="sig-journey">
        <h3 class="sig-section-title">Project Journey</h3>
        <div class="sig-journey-flow">
          <div class="sig-journey-step">
            <div class="sig-journey-marker" style="--sig-acc:${p.accent}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
            </div>
            <div class="sig-journey-body">
              <h4>The Challenge</h4>
              <p>${esc(j.challenge)}</p>
            </div>
          </div>
          <div class="sig-journey-step">
            <div class="sig-journey-marker" style="--sig-acc:${p.accent}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10M6 20V4M18 20v-6"/></svg>
            </div>
            <div class="sig-journey-body">
              <h4>The Approach</h4>
              <p>${esc(j.approach)}</p>
            </div>
          </div>
          <div class="sig-journey-step">
            <div class="sig-journey-marker" style="--sig-acc:${p.accent}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
            </div>
            <div class="sig-journey-body">
              <h4>The Outcome</h4>
              <p>${esc(j.outcome)}</p>
            </div>
          </div>
        </div>
        <div class="sig-decisions">
          <h4>Key Decisions</h4>
          <ul class="sig-decision-list">
            ${j.keyDecisions.map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>
        </div>
      </div>`;
  }

  /* ---- Main render ---- */
  const TABS = [
    { id: "overview", label: "Overview", icon: '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/>' },
    { id: "features", label: "Features", icon: '<path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>' },
    { id: "tech", label: "Tech", icon: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>' },
    { id: "journey", label: "Journey", icon: '<path d="M12 20V10M6 20V4M18 20v-6"/>' }
  ];

  function openSig(key) {
    const p = SIG[key];
    if (!p || !dlg.showModal) return;

    const content = $("#sig-content");
    content.innerHTML = `
      <div class="sig-header" style="--sig-acc:${p.accent}">
        <div class="sig-header-inner">
          <div class="sig-header-info">
            <span class="sig-status">${esc(p.status)}</span>
            <h1 id="sig-title" class="sig-name">${esc(p.name)}</h1>
            ${p.location ? `<span class="sig-location">${esc(p.location)}</span>` : ""}
          </div>
        </div>
        <nav class="sig-tabs" role="tablist" aria-label="Project sections">
          ${TABS.map((t, i) => `
            <button class="sig-tab${i === 0 ? " active" : ""}" role="tab" id="st-${t.id}" aria-selected="${i === 0}" aria-controls="sp-${t.id}" data-tab="${t.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.icon}</svg>
              <span>${t.label}</span>
            </button>`).join("")}
        </nav>
      </div>
      <div class="sig-panels">
        <div class="sig-panel active" role="tabpanel" id="sp-overview" aria-labelledby="st-overview">${buildOverview(p)}</div>
        <div class="sig-panel" role="tabpanel" id="sp-features" aria-labelledby="st-features" hidden>${buildFeatures(p)}</div>
        <div class="sig-panel" role="tabpanel" id="sp-tech" aria-labelledby="st-tech" hidden>${buildTech(p)}</div>
        <div class="sig-panel" role="tabpanel" id="sp-journey" aria-labelledby="st-journey" hidden>${buildJourney(p)}</div>
      </div>
      <div class="sig-footer">
        <a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel)}</a>
        <button class="btn btn-ghost" type="button" data-sig-close>Close</button>
      </div>`;

    // Tab switching
    $$(".sig-tab", content).forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.tab;
        $$(".sig-tab", content).forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
        $$(".sig-panel", content).forEach((p) => { p.classList.remove("active"); p.hidden = true; });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const panel = $(`#sp-${id}`, content);
        panel.hidden = false;
        // Trigger entrance
        requestAnimationFrame(() => panel.classList.add("active"));
        const sc = $("#sig-content"); if (sc) sc.scrollTop = 0;
      });
    });

    // Close from footer
    const footerClose = $("[data-sig-close]", content);
    if (footerClose) footerClose.addEventListener("click", () => closeSig());

    dlg.showModal();
    document.documentElement.classList.add("lock");
    const sc = $("#sig-content"); if (sc) sc.scrollTop = 0;
  }

  /* ---- Hook into existing project cards ---- */
  // Add "Explore Signature Experience" buttons to matching project cards and featured product cards
  function injectButtons() {
    // For featured products matching signature data
    $$("[data-open]").forEach((btn) => {
      const key = btn.dataset.open;
      if (SIG[key]) {
        // Replace the "Explore Project" button with a signature button
        const sigBtn = document.createElement("button");
        sigBtn.className = "btn btn-ghost btn-sm sig-trigger";
        sigBtn.type = "button";
        sigBtn.dataset.sig = key;
        sigBtn.setAttribute("aria-label", `Signature Experience: ${SIG[key].name}`);
        sigBtn.innerHTML = `<svg class="sig-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>Signature Experience`;
        btn.parentNode.insertBefore(sigBtn, btn);
        btn.style.display = "none";
      }
    });

    // For project cards with matching names
    Object.values(SIG).forEach((sig) => {
      $$(".proj .pbody h3, .compact-body h3").forEach((h3) => {
        if (h3.textContent.trim() === sig.configMatch || h3.textContent.trim() === sig.name) {
          const plinks = h3.closest(".pbody, .compact-body")?.querySelector(".plinks");
          if (plinks && !plinks.querySelector("[data-sig]")) {
            const sigBtn = document.createElement("button");
            sigBtn.className = "btn btn-ghost btn-sm sig-trigger";
            sigBtn.type = "button";
            sigBtn.dataset.sig = sig.key;
            sigBtn.setAttribute("aria-label", `Signature Experience: ${sig.name}`);
            sigBtn.innerHTML = `<svg class="sig-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>Explore`;
            plinks.appendChild(sigBtn);
          }
        }
      });
    });
  }

  // Global click delegation for signature buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sig]");
    if (btn) openSig(btn.dataset.sig);
  });

  // Run after DOM renders (script.js populates cards)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(injectButtons, 50));
  } else {
    setTimeout(injectButtons, 50);
  }
})();
