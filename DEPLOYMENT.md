# Deploying Sam Tech Builds to samtechbuilds.com (Vercel)

_Last checked: 4 December 2026. Re-check the DNS state before you change anything._

## 1. How this repo deploys on Vercel

| Item | Value |
|---|---|
| Hosting | **Vercel** — static files + one Serverless Function |
| Framework preset | **Other** |
| Root directory | `./` (repository root) |
| Build command | **None** (leave empty / override off). The site is static. |
| Output directory | Default. There's no `public/` folder, so Vercel serves the repo root. |
| Install command | None (no `package.json`) |
| Function | `api/send-telegram.js` → `POST /api/send-telegram` (Node, no dependencies) |
| Config | `vercel.json` (www → apex redirect, security and cache headers), `.vercelignore` (keeps `netlify/`, `scripts/` and the docs out of the deployment) |
| Project pages | Pre-generated: after editing `projects/registry.js`, run `node scripts/build-projects.mjs` locally and commit |
| Routes | Real files, so no SPA rewrite is needed. `/projects/ameer-ali/` is a real `index.html`; unknown paths get `404.html` |
| Canonical origin | `https://samtechbuilds.com` |

### Environment variables (Vercel → Project → Settings → Environment Variables)

Add both for **Production** (and **Preview** if you want enquiries from preview deploys):

| Name | Purpose |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Telegram bot token (secret — never commit it) |
| `TELEGRAM_CHAT_ID` | Chat that receives enquiries |

Redeploy after adding them (environment variables apply to new deployments).

### How enquiries are delivered on Vercel

Netlify Forms doesn't exist on Vercel, so **Telegram is the delivery channel**:

1. The form posts to `/api/send-telegram`, which sends the enquiry to your Telegram chat.
2. The visitor only sees "sent" when Telegram confirms delivery. There's no fake success.
3. If delivery fails (Telegram down, wrong token, no signal), the form keeps every value and shows **Email these details** and **Send on WhatsApp** buttons, prefilled with the visitor's message. An enquiry is never silently lost.

Health check: open `https://samtechbuilds.com/api/send-telegram` in a browser. It should show `"TELEGRAM_BOT_TOKEN_set":true,"TELEGRAM_CHAT_ID_set":true` (yes/no only, never the values).

> The old `samtechbuilds.netlify.app` keeps working during the move: on a `*.netlify.app` address the form automatically uses the Netlify Function and Netlify Forms instead.

## 2. Step-by-step

### Step A — Create the Vercel project

1. vercel.com → **Add New… → Project** → import GitHub repo **MdSham1403/samtechbuilds**.
2. Framework Preset **Other**. Leave Build Command, Output Directory and Install Command empty.
3. Add the two environment variables above.
4. **Deploy**. You get a `https://<project>.vercel.app` address.
5. Test on that address first:
   - [ ] homepage, menu, services, carousel
   - [ ] `/projects/ameer-ali/` (paste the URL directly)
   - [ ] `/api/send-telegram` health check shows both variables as set
   - [ ] send a **real test enquiry** and confirm it arrives in Telegram

### Step B — Add the domain in Vercel

1. Project → **Settings → Domains** → add `samtechbuilds.com`.
2. When Vercel suggests adding `www.samtechbuilds.com`, accept it and choose to **redirect www to samtechbuilds.com** (on the www domain: **Edit → Redirect to → samtechbuilds.com**, permanent). `vercel.json` also has an explicit www → apex 301 rule.
3. Vercel shows a **domain card** for each name with the exact DNS values to use. Keep this page open.

### Step C — DNS records at BigRock

The domain today (checked 4 Dec 2026): registrar **BigRock**, nameservers `dns1–dns4.bigrock.in`, and **both** `samtechbuilds.com` and `www` have a placeholder **A → 127.0.0.1**. There are **no MX, TXT/SPF or DMARC records**, so there's no email setup to protect. If you add email later, add its records alongside these.

BigRock → **My Products → samtechbuilds.com → DNS Management**.

**Delete** (placeholders only):

| Type | Host | Value |
|---|---|---|
| A | `@` | `127.0.0.1` |
| A | `www` | `127.0.0.1` |

**Add** (use the values on your Vercel domain cards; these are the usual ones):

| Type | Host | Value | TTL |
|---|---|---|---|
| A | `@` (blank if BigRock asks) | `76.76.21.21` — or the A value on the `samtechbuilds.com` card | 3600 (or lowest allowed) |
| CNAME | `www` | the CNAME value on the `www.samtechbuilds.com` card (e.g. `cname.vercel-dns-0.com` or a project-specific `…vercel-dns-0xx.com`) | 3600 |

Notes:
- Delete the `www` A record before adding the `www` CNAME, because a name can't have both.
- **Don't add AAAA (IPv6) records.** Vercel doesn't support IPv6 for domains on third-party DNS, and an AAAA record can stall the certificate.
- Nameservers stay at BigRock. Nothing here changes them.

### Step D — Verify and HTTPS

1. Back in Vercel → Domains, wait for both domains to show **Valid Configuration** (often 15–30 minutes, up to 24–48 h).
2. Vercel issues the SSL certificate automatically once DNS resolves to it.

## 3. Production checks

```bash
dig a samtechbuilds.com +short          # expect 76.76.21.21 (or your card's A value)
dig cname www.samtechbuilds.com +short  # expect your card's CNAME target
curl -sI http://samtechbuilds.com | head -3                  # expect redirect to https://samtechbuilds.com/
curl -sI https://www.samtechbuilds.com | head -3             # expect 301/308 → https://samtechbuilds.com/
curl -sI https://samtechbuilds.com/projects/ameer-ali/ | head -1   # expect 200
curl -s  https://samtechbuilds.com/api/send-telegram          # both *_set: true
curl -s  https://samtechbuilds.com/robots.txt
curl -s  https://samtechbuilds.com/sitemap.xml
curl -sI https://samtechbuilds.com/manifest.webmanifest | grep -i content-type   # application/manifest+json
curl -sI https://samtechbuilds.com/netlify/functions/send-telegram.js | head -1  # expect 404 (excluded)
```

On a phone:

- [ ] Valid padlock on `samtechbuilds.com`, and `www` lands on `samtechbuilds.com`
- [ ] Menu drawer, services, the Ameer Ali carousel and the screenshot viewer work
- [ ] `/projects/ameer-ali` and `/projects/ameer-ali/` both open
- [ ] A real enquiry arrives in Telegram
- [ ] WhatsApp and email buttons open the right apps
- [ ] DevTools console: no errors, no mixed-content warnings
- [ ] Optional: Chrome menu shows **Install app**

Then add `https://samtechbuilds.com` to **Google Search Console** and submit `https://samtechbuilds.com/sitemap.xml`.

## 4. After the move

- Once samtechbuilds.com is confirmed on Vercel, you can delete or pause the Netlify site. The repo's `netlify/` folder and `netlify.toml` are only used there and are excluded from Vercel.
- **Plan check:** Vercel's free **Hobby** plan is restricted to personal, non-commercial use (Vercel Fair Use Guidelines → Commercial usage). A studio website promoting paid services counts as commercial, so on Vercel this site belongs on the **Pro** plan. Netlify's Free plan does allow commercial projects. The repo deploys unchanged on either, so this is purely a hosting-cost decision.
- Rolling back: Vercel → **Deployments** → pick an earlier deployment → **Promote to Production**. DNS can be reverted by deleting the two records above.
