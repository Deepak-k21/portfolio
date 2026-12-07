export type Category = "Products" | "Client work" | "AI & ML";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  category: Category;
  year: string;
  image?: string;
  /** Gradient for projects shown without a screenshot. */
  accent: [string, string];
  live?: string;
  repo?: string;
  stack: string[];
  problem: string;
  built: string;
  highlights: string[];
  takeaway: string;
  featured?: boolean;
};

const gh = (name: string) => `https://github.com/Deepak-k21/${name}`;

export const projects: Project[] = [
  {
    id: "agriverse",
    title: "AgriVerse",
    tagline: "A living 3D farm where every machine is for sale",
    category: "Products",
    year: "2026",
    image: "/projects/agriverse.webp",
    accent: ["#16a34a", "#facc15"],
    live: "https://agricultureworldin4d.vercel.app/",
    repo: gh("Agriculture_equipment_showcase_4D"),
    stack: ["Three.js", "JavaScript", "ez-tree", "esbuild", "Vercel"],
    problem:
      "Farm equipment is still sold from flat catalogues. A farmer can't see how a pump, a drip line or a harvester actually works in a field before spending lakhs on it.",
    built:
      "A whole farm built in code with no 3D model files. A combine harvests the wheat lane by lane, a tractor tills real passes, sprinklers throw water, and 31 products from 11 brands sit in context. Click any machine to open a store panel with a live 3D preview, specs, GST and EMI pricing, then cart, a 3-step checkout and order tracking.",
    highlights: [
      "Fully procedural world: wind farm, borewell, pump house, silos, drone, polyhouse",
      "Shop pins that follow moving machines and fade when hidden behind buildings",
      "Game-style explore and walk modes with collisions inside the farm fence",
      "Day, golden-hour and night lighting with shimmer-free shadows",
    ],
    takeaway:
      "The most ambitious build in the set: real-time 3D graphics and full e-commerce UX in one experience, shipped as a single bundle.",
    featured: true,
  },
  {
    id: "jai-home-needs",
    title: "Jai Home Needs",
    tagline: "Quick-commerce for a real neighbourhood store",
    category: "Products",
    year: "2026",
    image: "/projects/jai-home-needs.webp",
    accent: ["#0e7490", "#f59e0b"],
    repo: gh("Jai_Home_Needs"),
    stack: ["React", "Motion", "Vite", "Vercel"],
    problem:
      "A Coimbatore department store losing everyday orders to 10-minute apps, with no warehouse and no tech team.",
    built:
      "A storefront that feels like the shop itself: aisles, English and Tamil search, and a bill that prints line by line. Customers pick delivery or counter pickup and follow the order on a live route map. Staff get a counter screen, and the owner gets an admin with sales, a 7-day chart, best sellers, restock alerts and a product editor.",
    highlights: [
      "Bilingual search across 72 products, 71 with real licensed photos",
      "Stock drops on every order, with 'Only 3 left' and 'Sold out' states",
      "Three apps in one: storefront, counter screen and shop admin",
    ],
    takeaway:
      "Product thinking for a real business: the design is local and specific, not a generic template.",
    featured: true,
  },
  {
    id: "bolo-register",
    title: "Bolo Register",
    tagline: "A voice-first register for India's frontline health workers",
    category: "Products",
    year: "2026",
    image: "/projects/bolo-register.webp",
    accent: ["#831843", "#f5e6c8"],
    repo: gh("Bolo_Register"),
    stack: ["Next.js", "TypeScript", "Web Speech API", "Docker"],
    problem:
      "ASHA and Anganwadi workers fill paper registers by hand after every home visit, in English forms that don't match how they speak.",
    built:
      "One big button. The worker says one sentence in her own language, and the app fills a large-font register card (name, age, pregnancy month, BP, items given, next visit), reads every number back to confirm, saves the visit and sets the reminder. Built for the Wispr x Scaler 'Voice-first for India' hackathon.",
    highlights: [
      "8 languages: Hindi, Marathi, Bengali, Telugu, Tamil, Kannada, Gujarati, English",
      "Runs with one command and no keys, database or settings",
      "Parser covered by tests; works offline from localStorage",
    ],
    takeaway: "Accessibility-first design for users who never touch a keyboard.",
    featured: true,
  },
  {
    id: "railway-pantry",
    title: "Railway Pantry",
    tagline: "Pantry ordering and stock for train services",
    category: "Products",
    year: "2026",
    accent: ["#1d4ed8", "#f97316"],
    repo: gh("railway_pantry"),
    stack: ["React", "Express", "PostgreSQL", "Zod", "Razorpay", "Cloudflare"],
    problem:
      "Pantry cars run on paper: no shared view of stock, coach-wise orders or payments across a journey.",
    built:
      "A database-backed coordination app: services and coaches, products and stock, orders by seat with QR scanning, and Razorpay payments. Deployed to Cloudflare Workers, with embedded Postgres for local runs.",
    highlights: [
      "Secure first-run setup with a one-time token and no default credentials",
      "Helmet, rate limiting and Zod validation on every API route",
      "QR code generation and scanning for orders",
    ],
    takeaway: "A production-minded full-stack app with real security defaults.",
  },
  {
    id: "apj-certification",
    title: "APJ Certification",
    tagline: "Training and certification platform, rebuilt",
    category: "Client work",
    year: "2026",
    accent: ["#1e3a8a", "#14b8a6"],
    repo: gh("apj_certification"),
    stack: ["Next.js", "Cloudflare Workers", "D1", "Drizzle", "shadcn/ui", "Zod"],
    problem:
      "A certification body with a dated site, scattered course pages and no online registration.",
    built:
      "A navy-and-teal redesign with 75 routes: a training catalogue, course and certification registration stored in Cloudflare D1, and PayNow and bank-transfer payment instructions.",
    highlights: [
      "Automated checks that validate all 75 HTML routes",
      "Tests for catalogue, registration and payment flows",
      "23 subject-specific course covers",
    ],
    takeaway: "A large content site migrated cleanly onto a modern edge stack.",
  },
  {
    id: "vanmoh-life",
    title: "Vanmoh Life",
    tagline: "Savings, chit funds, loans and insurance in one portal",
    category: "Client work",
    year: "2026",
    image: "/projects/vanmoh-life.webp",
    accent: ["#1e40af", "#fbbf24"],
    repo: gh("vanmoh_life"),
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    problem: "A financial services firm needed members to trust it online and find every product in one place.",
    built:
      "A member portal for chit funds, mutual fund SIPs, instant loans and life insurance, with sign-in, dashboard and a separate mobile layout.",
    highlights: ["Clear product entry points from the first screen", "Dedicated mobile experience", "Fast static build"],
    takeaway: "Trust-focused design for a regulated business.",
  },
  {
    id: "qr-medic",
    title: "QR Medic",
    tagline: "Emergency medical data in one scan",
    category: "Products",
    year: "2026",
    image: "/projects/qr-medic.webp",
    accent: ["#0f766e", "#22d3ee"],
    repo: gh("QR_Medic"),
    stack: ["React", "React Three Fiber", "Framer Motion", "Recharts", "Tailwind"],
    problem: "In an emergency, responders lose minutes finding a patient's allergies, conditions and contacts.",
    built:
      "A QR-based medical profile with a single-tap SOS that alerts family, switches the UI into a high-contrast emergency mode and shows step-by-step guidance such as CPR, alongside health analytics and a 3D network globe.",
    highlights: ["One-tap SOS with emergency UI mode", "Enlarged QR for fast scanning", "Health trends with charts"],
    takeaway: "Shows motion and 3D used to serve a serious use case.",
  },
  {
    id: "article-summarizer",
    title: "Article Summarizer",
    tagline: "Faithful summaries from text or a link, powered by Claude",
    category: "AI & ML",
    year: "2026",
    image: "/projects/article-summarizer.webp",
    accent: ["#4f46e5", "#a78bfa"],
    repo: gh("SUMMARIZE-ARTICLE"),
    stack: ["Python", "FastAPI", "Claude API", "BeautifulSoup", "pytest"],
    problem: "Long articles, little time, and AI summaries that sometimes invent things.",
    built:
      "Paste text or a URL and get a structured summary with key points in five styles and three lengths. Without an API key it falls back to an extractive engine, so it always works.",
    highlights: [
      "SSRF-safe URL fetching with redirect, size and time limits",
      "Article text passed to the model as data, never as instructions",
      "40+ tests, ruff linting and GitHub Actions CI",
    ],
    takeaway: "LLM features built with safety and testing, not just a prompt.",
  },
  {
    id: "speech-to-text",
    title: "Speech-to-Text",
    tagline: "Three recognition engines behind one interface",
    category: "AI & ML",
    year: "2025",
    image: "/projects/speech-to-text.webp",
    accent: ["#0891b2", "#a3e635"],
    repo: gh("SPEECH-TO-TEXT"),
    stack: ["Python", "Whisper", "wav2vec2", "Gradio", "librosa"],
    problem: "The internship task was a basic speech recogniser. The goal was a tool people would actually use.",
    built:
      "A web app and CLI that transcribe any audio or video file with Whisper (99 languages, offline), wav2vec2 or Google Speech, and export text, SRT, VTT or JSON.",
    highlights: ["Timestamps and translation to English", "Microphone or file input", "Subtitle export"],
    takeaway: "Went well beyond the brief during the CODTECH AI internship.",
  },
  {
    id: "lstm-text-generator",
    title: "LSTM Text Generator",
    tagline: "A production-style language model in PyTorch",
    category: "AI & ML",
    year: "2025",
    accent: ["#be123c", "#fb923c"],
    repo: gh("LSMT-TEXT-GENERATOR"),
    stack: ["PyTorch", "FastAPI", "Docker", "GitHub Actions"],
    problem: "Most LSTM demos stop at a notebook. This one is built like a real ML service.",
    built:
      "Train on any text corpus, then generate from a CLI, Python or a web app, with temperature, top-k and nucleus sampling.",
    highlights: [
      "Leak-free validation split, early stopping and resumable checkpoints",
      "Character or word tokenisation with weight tying",
      "Unit and end-to-end tests in CI, plus a Dockerfile",
    ],
    takeaway: "Solid ML engineering fundamentals, end to end.",
  },
  {
    id: "customer-segmentation",
    title: "Customer Segmentation",
    tagline: "K-Means clusters for personalised marketing",
    category: "AI & ML",
    year: "2026",
    accent: ["#7c3aed", "#ec4899"],
    repo: gh("Customer_Segmentation_for_Personalization"),
    stack: ["scikit-learn", "FastAPI", "pandas", "React", "MongoDB"],
    problem: "Treating every customer the same wastes marketing spend.",
    built:
      "A trained K-Means model that groups customers by spending and behaviour, served by a FastAPI backend with a React dashboard to explore and act on each segment.",
    highlights: ["Scaler and cluster mapping saved with the model", "Falls back to local JSON storage when MongoDB is absent"],
    takeaway: "Turns an ML model into a usable product.",
  },
  {
    id: "competitor-ai",
    title: "Competitor AI",
    tagline: "Local market intelligence for retail",
    category: "AI & ML",
    year: "2026",
    accent: ["#0369a1", "#34d399"],
    repo: gh("competitor_ai"),
    stack: ["Python", "FastAPI", "AI agent", "PDF reports"],
    problem: "Small retailers guess when to run offers without knowing what competitors nearby are doing.",
    built:
      "An agent that finds clothing stores around a location, estimates footfall from reviews and writes a strategy report as a downloadable PDF, with advice such as timing flash sales to competitor quiet hours.",
    highlights: ["Footfall estimation from review data", "Auto-generated PDF strategy report"],
    takeaway: "Practical AI aimed at a business decision.",
  },
  {
    id: "arul-associates",
    title: "Arul Associates",
    tagline: "Business site with WhatsApp lead capture",
    category: "Client work",
    year: "2025",
    image: "/projects/arulassociates.webp",
    accent: ["#334155", "#f59e0b"],
    live: "https://www.arulassociates.com/",
    stack: ["React", "Node.js", "MongoDB", "WhatsApp API"],
    problem: "Enquiries were lost between phone calls and walk-ins.",
    built: "A live company site that routes leads straight to WhatsApp, backed by a Node and MongoDB API.",
    highlights: ["WhatsApp API integration", "Live in production"],
    takeaway: "A client project that turns visits into conversations.",
  },
  {
    id: "gladz-music",
    title: "Gladz Music",
    tagline: "A music brand's home online",
    category: "Client work",
    year: "2025",
    image: "/projects/gladzmusic.webp",
    accent: ["#6d28d9", "#f43f5e"],
    live: "https://www.gladzmusic.com/",
    stack: ["React", "Node.js", "Audio API"],
    problem: "An artist needed a site that sounds like the music, not a link list.",
    built: "A live music site with in-page audio playback and a Node backend.",
    highlights: ["Audio playback in the browser", "Live in production"],
    takeaway: "Brand-led design for a creative client.",
  },
  {
    id: "club-italia",
    title: "Club Italia",
    tagline: "Motion-rich site for a social club",
    category: "Client work",
    year: "2025",
    image: "/projects/clubitalia.webp",
    accent: ["#15803d", "#dc2626"],
    live: "https://www.theclubitalia.com/",
    stack: ["React", "GSAP", "CSS animation"],
    problem: "A club wanted its site to feel as lively as its events.",
    built: "A live React site with scroll-driven GSAP animation.",
    highlights: ["Scroll-triggered motion", "Live in production"],
    takeaway: "Animation used to carry a brand's personality.",
  },
  {
    id: "svs-construction",
    title: "SVS Construction",
    tagline: "Portfolio site for a construction firm",
    category: "Client work",
    year: "2025",
    image: "/projects/svsconstruction.webp",
    accent: ["#a16207", "#f97316"],
    live: "https://svs-construction-portfolio.vercel.app/",
    repo: gh("svsconstruction"),
    stack: ["React", "Vercel", "WhatsApp"],
    problem: "A builder's best work lived only in photos on phones.",
    built: "A project portfolio site with direct WhatsApp contact.",
    highlights: ["Project gallery", "One-tap WhatsApp enquiry"],
    takeaway: "Simple, fast and built to win local leads.",
  },
  {
    id: "voltex",
    title: "VOLTEX Innovation Hub",
    tagline: "The company site I lead as Head of Software",
    category: "Client work",
    year: "2024",
    image: "/projects/voltexsolution.webp",
    accent: ["#0ea5e9", "#6366f1"],
    live: "https://www.voltexsolution.com/",
    repo: gh("voltexfinal"),
    stack: ["React", "Video crossfade", "Modern UI"],
    problem: "A tech company needs a site that shows its range at a glance.",
    built: "A live site with crossfading video hero sections and a modern UI.",
    highlights: ["Video crossfade hero", "Live in production"],
    takeaway: "The home of the team I lead.",
  },
];

export const categories: ("All" | Category)[] = ["All", "Products", "AI & ML", "Client work"];
