/* Signature Experience — verified project data for immersive showcases.
   Each entry maps to a project key used in config.js projects[].
   Only includes features and details verified against the live sites. */
window.SIGNATURE = {
  "ameerali": {
    key: "ameerali",
    configMatch: "S Ameer Ali Bullet Spare Parts",
    name: "S Ameer Ali Bullet Spare Parts",
    shortName: "S Ameer Ali",
    type: "Client Project",
    status: "Live · Production",
    accent: "#c8a24e",
    accentAlt: "#38d9c8",
    url: "https://ameeralibulletspares.in/",
    urlLabel: "Visit Live Website",
    location: "Pudupet, Chennai",

    overview: {
      headline: "A complete digital storefront for a Royal Enfield spare parts shop in Chennai.",
      description: "S Ameer Ali Bullet Spare Parts is a genuine Royal Enfield spare parts shop located in Venkatachalan Naicken Street, Pudupet, Chennai. This project delivered a full e-commerce catalogue website with real-time inventory, model-based browsing, and integrated customer communication — transforming a traditional walk-in shop into a discoverable online business.",
      client: "S Ameer Ali Bullet Spare Parts",
      industry: "Automotive · Spare Parts Retail",
      timeline: "2026",
      stats: [
        { value: "500+", label: "Parts catalogued" },
        { value: "12", label: "Motorcycle models" },
        { value: "Live", label: "Production site" },
        { value: "Chennai", label: "Local business" }
      ]
    },

    features: [
      {
        title: "Model-Based Parts Browsing",
        desc: "Customers choose from 12 Royal Enfield models — Bullet, Classic, Electra, Thunderbird, Standard, Meteor 350, Hunter 350, Himalayan, Scram, Interceptor 650, Continental GT 650, and other/newer models — to see only the parts that fit their motorcycle.",
        verified: true
      },
      {
        title: "Parts Catalogue with Pricing",
        desc: "Each part listing shows the part name, part number, MRP price, availability status, and source (OEM/vendor). Featured parts are highlighted on the homepage.",
        verified: true
      },
      {
        title: "Category-Based Organisation",
        desc: "Parts are grouped by category (e.g., Clutch and Transmission) so customers can browse by type as well as by model.",
        verified: true
      },
      {
        title: "Stock Availability Indicators",
        desc: "Every part shows real-time availability status so customers can check stock before visiting the shop.",
        verified: true
      },
      {
        title: "WhatsApp and Phone Integration",
        desc: "Direct WhatsApp enquiry button and phone number (+91 96770 93315) let customers confirm availability before travelling to the shop.",
        verified: true
      },
      {
        title: "Google Maps Integration",
        desc: "Get Directions link opens the shop location in Google Maps — 25, Venkatachalan Naicken Street, Pudupet, Chennai-02.",
        verified: true
      },
      {
        title: "Genuine Parts Policy",
        desc: "The site clearly communicates that the shop stocks genuine Royal Enfield spare parts only — no aftermarket or duplicate parts.",
        verified: true
      },
      {
        title: "Product Image Management",
        desc: "Product images are served through ImageKit CDN with automatic format conversion, quality optimisation and responsive sizing.",
        verified: true
      }
    ],

    tech: {
      stack: [
        { name: "Next.js", role: "Framework", desc: "Server-side rendered React application with file-based routing and optimised page loads." },
        { name: "React", role: "UI Library", desc: "Component-based interface for the catalogue, model browser, and product detail views." },
        { name: "TypeScript", role: "Language", desc: "Type-safe development across all components and data models." },
        { name: "Supabase", role: "Backend & Database", desc: "PostgreSQL database for parts inventory, categories, and stock tracking with real-time updates." },
        { name: "ImageKit", role: "Image CDN", desc: "Optimised image delivery with automatic WebP conversion, quality control, and responsive transforms." },
        { name: "Turbopack", role: "Bundler", desc: "Next.js bundler for fast development builds and optimised production output." }
      ],
      architecture: {
        frontend: "Next.js with React components, server-side rendering for SEO",
        backend: "Supabase (PostgreSQL) for inventory, categories, and stock data",
        media: "ImageKit CDN for product images with automatic optimisation",
        hosting: "Production deployment with custom domain (ameeralibulletspares.in)"
      }
    },

    journey: {
      challenge: "A traditional spare parts shop in Chennai's Pudupet area had no online presence. Customers had to visit in person to check if a part was available, with no way to browse stock or verify pricing remotely.",
      approach: "Built a modern catalogue website that organises 500+ genuine Royal Enfield parts by motorcycle model and category, with real-time stock visibility and direct communication channels.",
      outcome: "The shop now has a professional online presence where customers can browse parts, check availability, and contact the shop before visiting — all backed by a real-time inventory system.",
      keyDecisions: [
        "Chose Next.js for SEO-friendly server rendering — a parts catalogue needs to be discoverable in search.",
        "Used Supabase for real-time inventory so stock status stays current without manual website updates.",
        "Integrated ImageKit CDN so product photos load fast on mobile, where most customers browse.",
        "Built model-based navigation because customers think in terms of their motorcycle, not part categories."
      ]
    }
  },

  "cf": {
    key: "cf",
    configMatch: "CentreFlow",
    name: "CentreFlow",
    shortName: "CentreFlow",
    type: "Featured Product",
    status: "Live Demo",
    accent: "#8b5cf6",
    accentAlt: "#38d9c8",
    url: "https://centreflow.netlify.app/",
    urlLabel: "Open Live Demo",
    location: null,

    overview: {
      headline: "Everything an education centre needs to manage its daily operations.",
      description: "CentreFlow is a student and education centre management application that brings enquiries, admissions, student records, fees, attendance, and reporting together in one place. Built for tuition centres, coaching institutes, and small education businesses that currently manage operations across notebooks, spreadsheets, and scattered records.",
      client: null,
      industry: "Education · Centre Management",
      timeline: "2026",
      stats: [
        { value: "7", label: "Core modules" },
        { value: "8", label: "Dashboard KPIs" },
        { value: "₹ INR", label: "Fee management" },
        { value: "Demo", label: "Try it live" }
      ]
    },

    features: [
      {
        title: "Operational Dashboard",
        desc: "Real-time overview with 8 key metrics: total enquiries, new enquiries, admissions this month, active students, fees collected, pending fees, today's attendance, and conversion rate. Includes monthly admissions chart, enquiry status breakdown, fees by course, and low attendance alerts.",
        verified: true
      },
      {
        title: "Enquiry Management",
        desc: "Track student enquiries from first contact through follow-up to admission. Each enquiry records the student details, course interest, and follow-up schedule. The dashboard shows overdue and upcoming follow-ups.",
        verified: true
      },
      {
        title: "Enquiry-to-Admission Conversion",
        desc: "Convert an enquiry directly into a student admission. The conversion rate is tracked on the dashboard as a key performance indicator.",
        verified: true
      },
      {
        title: "Student Management",
        desc: "Full student profiles with ID (CF-2026-XXX format), name, course, batch assignment, join date, and status (Active, Inactive, Completed). Filterable by status and course. Register new students directly.",
        verified: true
      },
      {
        title: "Fee Collection & Tracking",
        desc: "Record fee payments with amount, date, and payment method (Card, UPI). Track fees collected vs pending by student and by course. Recent payments shown on the dashboard.",
        verified: true
      },
      {
        title: "Attendance Tracking",
        desc: "Batch-wise attendance management. The dashboard flags students with attendance below 85% and shows today's attendance status.",
        verified: true
      },
      {
        title: "Reports & Analytics",
        desc: "Visual reports with Recharts — monthly admissions trends, enquiry status pie chart, fees collected by course bar chart. Data-driven insights for centre operations.",
        verified: true
      },
      {
        title: "Settings & Demo Data",
        desc: "Configurable settings and a demo data reset feature that lets you explore the full application with realistic sample data.",
        verified: true
      }
    ],

    tech: {
      stack: [
        { name: "React", role: "UI Library", desc: "Component-based interface for all modules — dashboard, students, fees, attendance, and reports." },
        { name: "Vite", role: "Build Tool", desc: "Fast development server and optimised production builds with module-based architecture." },
        { name: "TypeScript", role: "Language", desc: "Type-safe development across all data models, components, and state management." },
        { name: "localStorage", role: "Data Storage", desc: "Client-side persistence using the browser's localStorage (key: cf_db) — all data stays on the user's device with no server dependency." },
        { name: "Recharts", role: "Charts", desc: "React-native charting library for the dashboard's admissions trends, fee breakdowns, and enquiry status visualisations." },
        { name: "Plus Jakarta Sans", role: "Typography", desc: "Clean, modern sans-serif typeface used across the entire application interface." }
      ],
      architecture: {
        frontend: "React SPA with Vite, modular page components for each module",
        backend: "No server — all data persisted in browser localStorage",
        charts: "Recharts for dashboard visualisations (line, bar, pie charts)",
        hosting: "Netlify static deployment with client-side routing"
      }
    },

    journey: {
      challenge: "Education centres — tuition classes, coaching institutes, training academies — often track enquiries in one notebook, admissions in another, fees in a spreadsheet, and attendance in a register. Follow-ups slip, fee balances are hard to reconcile, and there is no single view of how the centre is performing.",
      approach: "Designed a single application where an enquiry becomes an admission, the student profile accumulates its history, and fees, attendance, and reports are all in one place. Used localStorage so the app works immediately with no setup, no server costs, and no data leaving the user's device.",
      outcome: "A fully functional education centre management system that runs entirely in the browser. Seven connected modules replace scattered records, and the dashboard gives centre owners an instant operational overview.",
      keyDecisions: [
        "Used localStorage instead of a server database — zero setup, zero cost, and the data stays private on the user's device.",
        "Built course-aware fee tracking so centres can see revenue by programme, not just by student.",
        "Added the conversion rate KPI because enquiry-to-admission is the metric that matters most to centre owners.",
        "Included realistic demo data so visitors can explore every feature without entering their own records first."
      ]
    }
  }
};
