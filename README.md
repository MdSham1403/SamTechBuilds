# Sam Tech Builds

**Building Digital Experiences. Engineering Better Solutions.**

Sam Tech Builds is a digital solutions and software development portfolio showcasing modern websites, custom business applications, dashboards, and workflow automation solutions.

The website presents our services, projects, technical skills, pricing, and contact information through a modern, responsive interface.

## 🌐 Website

**Brand:** Sam Tech Builds  
**Website:** https://samtechbuilds.netlify.app

## ✨ Features

- Premium dark-themed user interface.
- Responsive design for desktop, tablet, and mobile.
- Custom animated cursor for desktop devices.
- Smooth scrolling and section reveal animations.
- Modern typography using Sora and Inter.
- Interactive navigation and mobile menu.
- Bento-grid service layouts.
- Featured project showcases with custom previews.
- Categorized technology and skills section.
- Transparent service pricing.
- Contact form integration.
- WhatsApp, email, GitHub, and LinkedIn links.
- SEO metadata and social sharing previews.
- Custom favicon and brand assets.
- Reduced-motion accessibility support.

## 🛠️ Services

- Website Development
- Custom Web Applications
- Excel Automation & Dashboards
- Business Process Automation
- API & Chatbot Integration
- Digital Solutions

## 🚀 Featured Projects

### 1. UAM InsightX
An Excel reporting and analytics dashboard built to provide operational insights and simplify UAM reporting.

**Technologies:** Python, Flask, React

### 2. MoviezHub
A movie streaming web application with media storage and streaming integrations.

**Technologies:** Python, Django, Cloudinary, Bunny

### 3. BizFlow
A business workflow application designed to organize and simplify business operations.

**Technologies:** React, Vite, Supabase

### 4. UAM Connect
A private, mobile-first team coordination application designed to support internal team communication and operational workflows.

**Technologies:** Progressive Web App, React, TypeScript, Supabase

## 🗂️ Project showcase system (case studies)

Client work is shown through a reusable, data-driven showcase.

| File | Purpose |
|---|---|
| `projects/registry.js` | **Single source of truth** for every showcased project (Project 001 = S. Ameer Ali). |
| `projects/showcase-render.js` | Reusable components (pure functions): `FeaturedProject`, `ProjectHero`, `DeviceShowcase`, `DeviceModeSelector`, `BrowserFrame`, `LaptopMockup`, `TabletMockup`, `SmartphoneMockup`, `ProjectOverview`, `FeatureGrid`, `ScreenshotGallery`, `ScreenshotLightbox`, `TechnologyStack`, `ProjectTimeline`, `ProjectCTA`, `RelatedProjects`. |
| `projects/showcase.js` | Interactions: device tabs (arrow keys), lightbox (Esc / ← → / swipe), scroll reveal, section highlighting. |
| `projects/showcase.css` | Showcase styles, built on the tokens in `style.css`. |
| `scripts/build-projects.mjs` | Generates `projects/<slug>/index.html`, the homepage "Signature project" block and sitemap entries. |
| `assets/projects/<slug>/` | Real, optimised WebP screenshots (plus `-sm` thumbnails and a 1200×630 social image). |

**Add a new project**

1. Get the client's permission to show the work.
2. Capture real screenshots of the live site (desktop ≈1440×900, tablet 820×1180, mobile 390×844). Save them as WebP in `assets/projects/<slug>/`, with `-sm.webp` versions (720px wide) for desktop and tablet screens.
3. Add an entry to `projects/registry.js`. Set `status` to `Delivered`, `In Development` or `Concept / Demo`. Leave out anything you can't verify. Never add prices, credentials or customer data.
4. Run `node scripts/build-projects.mjs` (Node 18+, no dependencies).
5. Check `/projects/<slug>/` locally (for example `python3 -m http.server`), then commit and push.

Don't edit the generated `projects/<slug>/index.html` or the `STB:FEATURED` block in `index.html` by hand. Edit the registry and rebuild.

**Contextual enquiries.** Case-study CTAs link to `/?project=<slug>&service=<type>#contact`. The homepage form then shows the context note, preselects the project type and sends `source` with the enquiry (Netlify Forms + Telegram). Add the slug to `projectContext` in `config.js`.

## 💻 Technology Stack

**Frontend**
- HTML
- CSS
- JavaScript
- React
- Vite

**Backend**
- Python
- Flask
- Django
- REST APIs

**Database & Cloud**
- Supabase
- Firebase
- SQL
- Cloudinary

**Automation & Analytics**
- Microsoft Excel
- MIS Reporting
- Dashboard Development
- Workflow Automation

**Development Tools**
- Git
- GitHub
- Visual Studio Code
- Postman

## 🎨 Design & Experience

The website follows a Midnight Digital Studio visual direction.

- Background: `#080B14`
- Secondary Background: `#0E1422`
- Primary Accent: `#8B5CF6`
- Secondary Accent: `#38D9C8`
- Main Text: `#F5F7FF`

Typography:
- Sora — Headings
- Inter — Body Text

The interface combines subtle gradients, ambient lighting, interactive cards, custom cursor effects, and lightweight animations.

## 💰 Services & Pricing

| Service | Starting Price |
|---|---:|
| Landing Page | ₹1,999–₹4,999 |
| Business Website | ₹4,999+ |
| Student Tracker | ₹1,999 |
| Inventory Tracker | ₹2,499 |
| Excel Automation | ₹1,999 |
| MIS Dashboard | ₹2,999 |
| Monthly Maintenance | ₹999 |

*Final project pricing may depend on the requirements and scope.*

## ⚙️ Getting Started

This is a static website project.

### Prerequisites

- Git
- Visual Studio Code
- A modern web browser
- VS Code Live Server extension (optional)

### Run Locally

1. Clone the repository:

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
```

2. Open the project folder:

```bash
cd <YOUR-PROJECT-FOLDER>
```

3. Open the project in Visual Studio Code.

4. Run the website using Live Server or open the main HTML file in your browser.

## 🚀 Deployment

Production target: **Vercel** (static files + `api/send-telegram.js`), domain **https://samtechbuilds.com**.
No build command; `vercel.json` holds redirects and headers, and `.vercelignore` keeps Netlify-only files out.
Full steps, the BigRock DNS records and the launch checklist are in **[DEPLOYMENT.md](DEPLOYMENT.md)**.

The repo still deploys on Netlify too (`netlify.toml`, `netlify/functions/`). On a `*.netlify.app` address the form uses the Netlify Function and Netlify Forms automatically.

## 📱 Mobile-first UX layer

- `ux.css` holds the site-wide mobile rules: documented breakpoints (320 / 375 / 431 / 601 / 1025), 44px minimum tap targets, a 12px minimum label size, self-hosted fonts, the accessible menu drawer and the quick-contact bar.
- The menu drawer is a modal on small screens: the background is inert, scrolling is locked, and Esc, a link or resizing closes it, with focus returned to the menu button.
- The quick-contact bar (phones) appears once the hero buttons scroll away and steps aside for the contact form, the footer, the keyboard, the menu and dialogs.
- The featured project uses an accessible swipe carousel on phones (`ScreenCarousel` in `projects/showcase-render.js`).
- PWA: `manifest.webmanifest`, `sw.js` (offline page only; it never caches pages, forms or functions) and `offline.html`.

## 🔐 Configuration

Some website functionality requires configuration.

For the contact and notification integration, configure these environment variables in Vercel (Project → Settings → Environment Variables), or in Netlify if you deploy there:

```env
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
```

**Security:** Never commit bot tokens, API keys, passwords, or other secrets to GitHub. Store them securely in your host's environment variables.

Update project URLs, contact details, and other website settings in the appropriate configuration file before deployment.

## 📬 Contact

**Sam Tech Builds**

- Website: [Add your website URL]
- Email: [Add your business email]
- GitHub: [https://github.com/MdSham1403](https://github.com/MdSham1403)
- LinkedIn: [Add your LinkedIn URL]
- WhatsApp: [Add your WhatsApp link]

---

**Sam Tech Builds — Building Digital Experiences. Engineering Better Solutions.**
