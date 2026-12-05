/* Sam Tech Builds — Project registry.
   ------------------------------------------------------------------
   One entry per showcased project. The homepage featured block and every
   case-study page (/projects/<slug>/) are generated from this file by
   `node scripts/build-projects.mjs`. To add a project:
     1. Put real screenshots in assets/projects/<slug>/ (see README).
     2. Add an entry below. Leave out anything you cannot verify.
     3. Run `node scripts/build-projects.mjs`, check the page, commit.

   Rules for this file:
   - status must be one of: "Delivered" | "In Development" | "Concept / Demo".
   - Never list a project here until the client has agreed to it being shown.
   - Never add prices, credentials, private URLs or customer data.
   - Every feature should point at a real screenshot (shot) or the live site.
   ------------------------------------------------------------------ */
(function (root) {
  const A = "/assets/projects/ameer-ali/";
  const shot = (file, alt, w, h, frame) => ({ src: A + file + ".webp", small: frame === "phone" ? null : A + file + "-sm.webp", alt, w, h, frame });
  const D = (f, alt) => shot(f, alt, 1391, 868, "browser");
  const M = (f, alt, caption) => Object.assign(shot(f, alt, 390, 844, "phone"), caption ? { caption } : {});
  const T = (f, alt) => shot(f, alt, 820, 1180, "tablet");

  const projects = [
    {
      id: "001",
      slug: "ameer-ali",
      featured: true,
      caseStudy: true,
      status: "Delivered",
      type: "Client project",
      name: "S. Ameer Ali — Royal Enfield Genuine Spare Parts",
      shortName: "S. Ameer Ali",
      client: "S. Ameer Ali Bullet Spare Parts",
      category: "Business Website & Digital Product Catalogue",
      industry: "Automotive / Motorcycle Spare Parts",
      platform: "Responsive web application",
      location: "Pudupet, Chennai",
      liveUrl: "https://ameeralibulletspares.in/",
      liveLabel: "ameeralibulletspares.in",
      accent: "#c9a25a",

      seo: {
        title: "S. Ameer Ali Royal Enfield Spare Parts Website | STB Portfolio",
        description: "Explore how Sam Tech Builds developed a responsive digital spare-parts catalogue and customer enquiry experience for S. Ameer Ali.",
        image: "/assets/projects/ameer-ali/og-ameer-ali.jpg"
      },

      summary: "A responsive digital catalogue built for a Royal Enfield spare-parts business, combining product discovery, motorcycle model compatibility, availability management and direct customer enquiries.",
      highlights: ["Shop by motorcycle model", "Searchable parts catalogue", "Availability on every part", "WhatsApp enquiries and orders"],

      hero: {
        title: "Bringing a Traditional Spare Parts Business Online.",
        subtitle: "A digital catalogue experience for S. Ameer Ali, built around genuine Royal Enfield spare parts and easier customer enquiries."
      },

      screens: {
        cover: D("homepage-desktop", "S. Ameer Ali website homepage on desktop: Genuine Royal Enfield Spare Parts headline with Shop by Model and Enquire on WhatsApp buttons"),
        desktop: D("homepage-desktop", "S. Ameer Ali website homepage on desktop"),
        tablet: T("homepage-tablet", "S. Ameer Ali website homepage on a tablet"),
        mobile: [
          M("homepage-mobile", "S. Ameer Ali homepage on a phone with Shop by Model and WhatsApp buttons"),
          M("product-enquiry-mobile", "Part detail on a phone showing availability, compatible motorcycle and WhatsApp enquiry")
        ],
        // Swipeable mobile tour on the homepage (phones only). Real captures, in journey order.
        tour: [
          M("homepage-mobile", "S. Ameer Ali homepage on a phone", "Homepage"),
          M("models-mobile", "Choose your motorcycle: model grid on a phone", "Choose a motorcycle"),
          M("catalogue-cards-mobile", "Parts catalogue cards with prices and availability on a phone", "Parts catalogue"),
          M("product-enquiry-mobile", "Part detail with availability and WhatsApp enquiry on a phone", "Check availability"),
          M("cart-mobile", "Cart that sends the order to the shop on WhatsApp, on a phone", "WhatsApp order")
        ]
      },
      ctaService: "Websites & Web Applications",

      overview: {
        intro: [
          "S. Ameer Ali is a Royal Enfield spare-parts shop in Pudupet, Chennai that sells genuine parts only. Customers usually know their motorcycle, not the part number, and they want to know a part is in stock before they travel to the shop.",
          "Sam Tech Builds designed and built a catalogue website around that reality: find your motorcycle, see the genuine parts listed for it, check availability, then confirm with the shop on WhatsApp or by phone. The shop manages its own parts, images and availability from a private admin area."
        ],
        facts: [
          ["Client", "S. Ameer Ali"],
          ["Industry", "Automotive / Motorcycle Spare Parts"],
          ["Project", "Business Website & Digital Product Catalogue"],
          ["Platform", "Responsive Web Application"],
          ["Frontend", "Next.js (React)"],
          ["Backend", "Supabase"],
          ["Deployment", "Vercel"],
          ["Project status", "Delivered"]
        ]
      },

      challenge: {
        intro: "The business needed a digital way to present its genuine Royal Enfield spare-parts catalogue and make it easier for customers to find parts and ask about availability.",
        points: [
          ["A wide variety of parts", "Body parts, clutch and transmission, electrical, lighting, suspension and accessories all needed a clear, consistent presentation with part numbers and MRP."],
          ["Parts organised by motorcycle", "Customers think in terms of their bike — Bullet, Classic, Himalayan — so parts had to be organised around compatible models."],
          ["Communicating availability", "Stock changes often. Customers needed an honest availability status, plus a prompt to confirm before travelling."],
          ["Straightforward enquiries", "Most customers in this trade prefer WhatsApp or a phone call to a web checkout, so enquiries had to go there directly."],
          ["Manageable for the shop", "The owner needed to add parts, photos and availability updates without needing a developer for every change."]
        ]
      },

      features: [
        { key: "catalogue", title: "Digital Product Catalogue", text: "Every part has its category, part number, MRP, photo and availability. Customers can search by part name or part number and filter by model, category and availability.", shot: "catalogue-desktop" },
        { key: "models", title: "Motorcycle Model Compatibility", text: "A model-first entry point with a page per Royal Enfield model. Each part lists the motorcycles it fits, and model pages only show parts that fit.", shot: "models-desktop" },
        { key: "availability", title: "Product Availability Management", text: "Each part carries a status — Available, Out of Stock, On Order, Discontinued or Contact to Confirm — set by the shop and shown on every listing.", shot: "product-desktop" },
        { key: "whatsapp", title: "WhatsApp Enquiry Experience", text: "One tap opens WhatsApp with a ready-written message naming the part and part number. A cart lets customers send a list of parts to the shop as one WhatsApp order — nothing is charged online.", shot: "cart-desktop" },
        { key: "admin", title: "Administrative Management", text: "A private admin area for adding and editing parts, model compatibility, categories, availability, stock source and product images.", shot: null, anchor: "#admin" },
        { key: "mobile", title: "Responsive Mobile Experience", text: "Built for phones first: touch-sized controls, collapsible filters and a sticky WhatsApp and Call bar on part pages.", shot: "product-enquiry-mobile" }
      ],

      gallery: [
        D("homepage-desktop", "Homepage — genuine parts message, Shop by Model and WhatsApp calls to action"),
        D("models-desktop", "Choose your motorcycle — model grid with part counts"),
        D("catalogue-desktop", "Parts catalogue with search, model, category and availability filters"),
        D("model-page-desktop", "Model page — Classic spare parts with filters"),
        D("product-desktop", "Part detail — part number, MRP, availability, compatibility and WhatsApp enquiry"),
        D("recent-parts-desktop", "Recently listed parts with availability and stock-source tags"),
        D("cart-desktop", "Cart that sends the order to the shop on WhatsApp"),
        D("about-desktop", "About the shop — how to buy and genuine-parts policy"),
        D("contact-desktop", "Contact and directions with WhatsApp, call and Google Maps"),
        M("homepage-mobile", "Mobile homepage"),
        M("models-mobile", "Mobile model selection"),
        M("catalogue-cards-mobile", "Mobile product catalogue"),
        M("product-mobile", "Mobile part detail with sticky WhatsApp and Call bar"),
        M("product-enquiry-mobile", "Mobile availability check and WhatsApp enquiry"),
        M("cart-mobile", "Mobile cart and WhatsApp order"),
        T("catalogue-tablet", "Tablet catalogue layout")
      ],

      admin: {
        title: "Built for Business Management, Too.",
        intro: "Behind the public catalogue is a private admin area the shop uses to run the catalogue day to day. It belongs to the client, so we describe it here rather than publish screenshots.",
        points: [
          ["Product management", "Add and edit parts with name, part number, MRP and description."],
          ["Categories", "Group parts into categories such as Body Parts or Clutch and Transmission."],
          ["Motorcycle compatibility", "Tag each part with the models it fits, which drives the model pages."],
          ["Availability updates", "Set each part's availability status as stock changes."],
          ["Stock source", "Record whether stock came through OEM or another vendor, so the shop can see which supply sells."],
          ["Product images", "Upload and manage part photos shown across the catalogue."]
        ],
        note: "Admin screens, client accounts and inventory data are private and are not shown in this portfolio."
      },

      tech: [
        ["Next.js", "React framework with server-rendered, search-friendly pages"],
        ["React", "Component-based catalogue, filters and cart"],
        ["Supabase", "Client-owned database and product image storage"],
        ["Responsive CSS", "Mobile-first layouts from phone to desktop"],
        ["Vercel", "Hosting and deployment on the client's custom domain"],
        ["GitHub", "Source control on a client-owned account"]
      ],

      responsive: {
        pair: [D("product-desktop", "Part detail on desktop"), M("product-mobile", "Same part on a phone")],
        points: ["Responsive navigation with a compact mobile menu", "Collapsible filters for mobile product browsing", "Touch-friendly buttons and quantity controls", "Readable type at every size", "Images sized to the device", "Sticky WhatsApp and Call bar for mobile enquiries"]
      },

      timeline: [
        ["Business requirements", "Understood how the shop sells: genuine parts, model-led questions and confirmation before a visit."],
        ["Experience planning", "Planned a model-first journey that ends in a WhatsApp or phone enquiry."],
        ["Website design", "Designed a bold, workshop-inspired interface around the shop's own badge."],
        ["Development", "Built the catalogue, model pages, part pages, search, filters and cart."],
        ["Backend integration", "Connected a Supabase database, image storage and the private admin area."],
        ["Testing", "Checked layouts, enquiry links and availability states on phones and desktop."],
        ["Deployment and handover", "Deployed on Vercel on the shop's own domain, handed over on client-owned accounts, with post-launch support from STB."]
      ],

      cta: {
        title: "Have a Business Idea That Deserves a Better Digital Experience?",
        text: "Let's turn your business requirements into a practical, professional digital solution."
      }
    }
  ];

  root.STB_PROJECTS = projects;
  if (typeof module !== "undefined") module.exports = projects;
})(typeof window !== "undefined" ? window : globalThis);
