#!/usr/bin/env node
/* Sam Tech Builds — project page generator.
   Reads projects/registry.js and projects/showcase-render.js and writes:
     - projects/<slug>/index.html for every project with caseStudy: true
     - the featured-project block inside index.html (between STB:FEATURED markers)
     - sitemap.xml entries for each case study
   Usage:  node scripts/build-projects.mjs
   No dependencies. Netlify still publishes the repo as static files, so run
   this locally after editing the registry and commit the output. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SITE_URL || "https://samtechbuilds.netlify.app").replace(/\/$/, "");
const projects = require(join(ROOT, "projects/registry.js"));
const UI = require(join(ROOT, "projects/showcase-render.js"));
const { esc } = UI;
const today = new Date().toISOString().slice(0, 10);

// STB's own live demo products from config.js (shown under "Explore more of our work").
import vm from "node:vm";
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "config.js"), "utf8"), sandbox);
const demos = ((sandbox.window.SITE && sandbox.window.SITE.featured) || []).filter((f) => f.url).map(({ name, category, tagline, url }) => ({ name, category, tagline, url }));

const VALID = ["Delivered", "In Development", "Concept / Demo"];
for (const p of projects) {
  if (!VALID.includes(p.status)) throw new Error(`Project ${p.slug}: status must be one of ${VALID.join(", ")}`);
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`Project ${p.slug}: slug must be lowercase letters, numbers and hyphens`);
}

const header = `
<header class="site-header" id="siteHeader">
  <div class="bar">
    <a class="brand" href="/" aria-label="Sam Tech Builds — home"><img class="logo" src="/assets/logo-96.png" width="44" height="44" alt="Sam Tech Builds logo" /><span>Sam <b>Tech Builds</b></span></a>
    <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span></button>
    <nav class="nav" id="nav" aria-label="Primary">
      <ul><li><a href="/">Home</a></li><li><a href="/#projects" aria-current="page">Projects</a></li><li><a href="/#services">Services</a></li><li><a href="/#about">About</a></li><li><a href="/#pricing">Pricing</a></li><li><a href="/#contact">Contact</a></li></ul>
      <a class="btn btn-primary btn-sm" href="/#contact">Start a Project</a>
    </nav>
  </div>
</header>`;

const footer = `
<footer class="cs-foot">
  <div class="container">
    <a class="brand" href="/" aria-label="Sam Tech Builds — home"><img class="logo" src="/assets/logo-96.png" width="36" height="36" alt="" loading="lazy" /><span>Sam <b>Tech Builds</b></span></a>
    <ul><li><a href="/#projects">Projects</a></li><li><a href="/#services">Services</a></li><li><a href="/#pricing">Pricing</a></li><li><a href="/#contact">Contact</a></li><li><a href="mailto:samtechbuilds@gmail.com">samtechbuilds@gmail.com</a></li></ul>
    <p>© <span id="year">${new Date().getFullYear()}</span> Sam Tech Builds · Chennai, India · <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a></p>
  </div>
</footer>`;

function page(p) {
  const url = `${SITE_URL}/projects/${p.slug}/`;
  const img = SITE_URL + p.seo.image;
  const ld = [
    { "@context": "https://schema.org", "@type": "CreativeWork", name: p.name, headline: p.hero.title, description: p.seo.description, url, image: img,
      creator: { "@type": "Organization", name: "Sam Tech Builds", url: SITE_URL + "/" }, about: { "@type": "LocalBusiness", name: p.client, url: p.liveUrl },
      genre: p.category, keywords: p.tech.map((t) => t[0]).join(", ") },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Projects", item: SITE_URL + "/#projects" },
      { "@type": "ListItem", position: 3, name: p.shortName, item: url } ] },
  ];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(p.seo.title)}</title>
  <meta name="description" content="${esc(p.seo.description)}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#080b14" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Sam Tech Builds" />
  <meta property="og:title" content="${esc(p.seo.title)}" />
  <meta property="og:description" content="${esc(p.seo.description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${img}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(p.shortName)} website shown on a laptop and phone — Sam Tech Builds case study" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(p.seo.title)}" />
  <meta name="twitter:description" content="${esc(p.seo.description)}" />
  <meta name="twitter:image" content="${img}" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="preload" as="image" href="${esc(p.screens.desktop.src)}" fetchpriority="high" />
  <link rel="stylesheet" href="/style.css" />
  <link rel="stylesheet" href="/projects/showcase.css" />
  <script>document.documentElement.classList.add("js");</script>
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body data-page="case" data-project="${esc(p.slug)}">
<a class="skip" href="#main">Skip to content</a>
<div class="bg" aria-hidden="true"><i class="bg-grid"></i><i class="bg-glow g1"></i><i class="bg-glow g2"></i></div>
${header}
<main id="main">
${UI.CaseStudyBody(p, projects, demos)}
</main>
${UI.ScreenshotLightbox()}
${footer}
<!-- Generated by scripts/build-projects.mjs from projects/registry.js. Edit the registry, not this file. -->
<script src="/projects/showcase.js" defer></script>
</body>
</html>
`;
}

const written = [];
for (const p of projects.filter((x) => x.caseStudy)) {
  const dir = join(ROOT, "projects", p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(p));
  written.push(`projects/${p.slug}/index.html`);
}

// Homepage featured block
const idxPath = join(ROOT, "index.html");
let idx = readFileSync(idxPath, "utf8");
const START = "<!-- STB:FEATURED:START (generated by scripts/build-projects.mjs) -->", END = "<!-- STB:FEATURED:END -->";
const block = `${START}\n${UI.FeaturedWork(projects)}\n${UI.ScreenshotLightbox()}\n${END}`;
const re = /<!-- STB:FEATURED:START[\s\S]*?<!-- STB:FEATURED:END -->/;
if (!re.test(idx)) throw new Error("index.html is missing the STB:FEATURED markers");
idx = idx.replace(re, block);
writeFileSync(idxPath, idx);
written.push("index.html (featured block)");

// Sitemap
const smPath = join(ROOT, "sitemap.xml");
let sm = readFileSync(smPath, "utf8").replace(/\s*<url><loc>[^<]*\/projects\/[^<]*<\/loc>.*?<\/url>/g, "");
const entries = projects.filter((x) => x.caseStudy).map((p) => `  <url><loc>${SITE_URL}/projects/${p.slug}/</loc><lastmod>${today}</lastmod></url>`).join("\n");
sm = sm.replace("</urlset>", `${entries}\n</urlset>`);
writeFileSync(smPath, sm);
written.push("sitemap.xml");

console.log("Built:\n  " + written.join("\n  "));
