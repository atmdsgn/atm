export const featuredProjects = [
  {
    id: "01",
    slug: "buylens-ai",
    name: "BuyLens AI",
    category: "Product design + development",
    description:
      "An AI-powered purchase decision assistant that helps shoppers evaluate unfamiliar products and sellers before making a payment.",
    contribution: "Both",
    projectType: "Self-initiated concept",
    image: "/buylens-ai.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    designUrl:
      "https://www.behance.net/gallery/257348131/BuyLens-AI-See-the-Risks-Before-You-Buy",
    liveUrl: "https://buylens-ai.vercel.app",
    caption: "A product decision tool shown across marketing, dashboard, and report states.",
    role: "Product designer and frontend developer",
    scope: "Product strategy, interface design, responsive frontend",
    background:
      "Buying online often means making a high-stakes decision with incomplete information. BuyLens turns that uncertainty into a clearer, more considered process.",
    opportunity:
      "The opportunity was to make product research feel calm and actionable, rather than another dense comparison screen.",
    goals: [
      "Make risk visible without making the experience feel alarmist.",
      "Give buyers a clear next action after an analysis.",
      "Design a system that can move from landing page to useful report.",
    ],
    flows: ["Start an analysis", "Review the buy score", "Check risk signals", "Ask the seller better questions"],
    implementation:
      "The live build uses Next.js, TypeScript, Tailwind CSS, and Supabase to connect the product story to a working analysis flow.",
    lessons:
      "The strongest interface decisions were the ones that reduced the amount of interpretation a buyer had to do after the analysis.",
  },
  {
    id: "02",
    slug: "campuskobo",
    name: "CampusKobo",
    category: "Mobile product design",
    description:
      "A personal finance app concept designed to help university students track expenses, manage budgets and work towards their savings goals.",
    contribution: "Design",
    projectType: "Self-initiated concept",
    image: "/campus-kobo.png.png",
    tech: ["Figma", "React Native", "Firebase"],
    designUrl: "https://www.behance.net/gallery/247651931/CampusKobo-Mobile-App",
    liveUrl: "",
    caption: "A mobile finance system presented through onboarding, dashboard, budget, and expense screens.",
    role: "UI/UX designer",
    scope: "Mobile product direction, UX flow, visual interface design",
    background:
      "CampusKobo is designed around the reality of student money: small decisions, changing budgets, and progress that needs to be easy to understand at a glance.",
    opportunity:
      "The opportunity was to make everyday money management feel approachable enough to become a habit.",
    goals: [
      "Make the current balance and budget progress immediately legible.",
      "Keep expense tracking quick enough for everyday use.",
      "Give savings goals a visible sense of momentum.",
    ],
    flows: ["Set a budget", "Log a transaction", "Review progress", "Keep a savings goal moving"],
    lessons:
      "A warm visual system and a short path to the most common actions do more for trust than adding more financial detail up front.",
  },
  {
    id: "03",
    slug: "fleer",
    name: "Fleer",
    category: "Frontend Development",
    description:
      "A fleet intelligence platform designed to help businesses monitor vehicle activity, identify operational irregularities and understand fleet performance.",
    contribution: "Build",
    projectType: "Live build",
    image: "/fleer.png",
    tech: ["Next.js", "React", "Tailwind CSS", "PWA"],
    designUrl: "",
    liveUrl: "https://fleer.vercel.app",
    githubUrl: "https://github.com/adeyemo-taiwo-m/Fleer.git",
    caption: "A fleet operations dashboard showing live status, map activity, and operational signals.",
    role: "Frontend developer",
    scope: "Frontend implementation, responsive UI, product interaction",
    background:
      "Fleer brings fleet activity into one operational view, giving teams a faster read on vehicles, anomalies, and savings.",
    opportunity:
      "The build needed to hold dense operational data without losing hierarchy or the feeling of a live system.",
    goals: [
      "Keep the current fleet state visible at a glance.",
      "Create a stable visual hierarchy for alerts and exceptions.",
      "Make the dashboard usable across working viewport sizes.",
    ],
    flows: ["Scan fleet health", "Inspect a route", "Review an anomaly", "Act on an operational signal"],
    implementation:
      "The implementation uses React, Next.js, Tailwind CSS, and PWA patterns to keep the dashboard responsive and useful in the field.",
    lessons:
      "Operational interfaces benefit from restraint: strong grouping, a dependable grid, and clear status language let the data do the work.",
  },
  {
    id: "04",
    slug: "optopcakes",
    name: "Optopcakes & Tools",
    category: "E-commerce design + development",
    description:
      "An online bakery shopping experience designed to make browsing products and placing orders simple and convenient.",
    contribution: "Both",
    projectType: "Live build",
    image: "/optopcakes.png",
    tech: ["Figma", "React", "Tailwind CSS"],
    designUrl: "https://www.behance.net/gallery/236814881/Optopcakes",
    liveUrl: "https://optopcakes.vercel.app/",
    caption: "A bakery landing page using product appetite, clear categories, and direct order actions.",
    role: "UI/UX designer and frontend developer",
    scope: "Interface direction, responsive page design, frontend build",
    background:
      "Optopcakes needed a digital storefront that could carry the warmth of the brand while making the next step obvious for a customer.",
    opportunity:
      "The opportunity was to make a food-led experience feel both expressive and easy to navigate.",
    goals: [
      "Lead with the product rather than decorative interface elements.",
      "Keep ordering actions easy to find.",
      "Give the brand a flexible foundation for more menu content.",
    ],
    flows: ["Discover the menu", "Choose a product", "Review the offer", "Start an order"],
    implementation:
      "The responsive interface is built with React and Tailwind CSS, with a component structure that keeps menu content easy to extend.",
    lessons:
      "When the product is already visually rich, the interface earns its place by creating focus and reducing friction around the decision to order.",
  },
];

export const additionalWork = [
  {
    name: "NexCity Realty",
    type: "Real estate dashboard + landing page",
    image: "/nexcity.png",
    url: "https://nex-city-reality-dashboard.vercel.app/",
    designUrl: "https://www.behance.net/gallery/236814175/NextCity-Realty-Dashboard",
    relatedUrl: "https://nextcity-realestate.onrender.com",
    relatedLabel: "Landing page",
  },
  {
    name: "Kanour Digital Systems",
    type: "Enterprise frontend / UI engineering",
    image: "/kanour.png",
    url: "https://kanour.com",
  },
  {
    name: "Delite02 Logistics",
    type: "Logistics frontend / UI engineering",
    image: "/delite02-logistics.svg",
    url: "https://www.delite02-logistics.com.ng",
  },
  {
    name: "VibeFlow",
    type: "Music streaming product concept",
    image: "/vibe-flow.png",
    designUrl: "https://www.behance.net/gallery/243255523/VibeFlow-Music-Streaming-App",
  },
  {
    name: "Weather App",
    type: "Frontend build / API integration",
    image: "/weather.jpg",
    url: "https://weather-app-fm30-eta.vercel.app/",
    githubUrl: "https://github.com/adeyemo-taiwo-m/weather-app-fm30-hackaton.git",
  },
];

export const processSteps = [
  { number: "01", title: "Understand", description: "Understand the project, its goals, audience and requirements before jumping into solutions." },
  { number: "02", title: "Structure", description: "Define the information architecture, user journeys and interface structure." },
  { number: "03", title: "Design", description: "Explore layouts, create wireframes and develop polished, responsive interface designs." },
  { number: "04", title: "Build", description: "Where required, translate designs into functional web interfaces using modern frontend tools and AI-assisted workflows." },
  { number: "05", title: "Refine", description: "Test responsiveness, review interactions, resolve issues and refine the final experience." },
];

export const tools = [
  { title: "Product Design", items: ["Figma", "Wireframing", "Prototyping", "User flows", "UI design", "Responsive design", "Design systems", "Developer handoff"] },
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { title: "Backend & Workflow Tools", items: ["Supabase", "Firebase", "GitHub"] },
  { title: "Visual Design", items: ["Adobe Photoshop", "Graphic design", "Visual communication"] },
];

export const projectFacts = [
  { name: "BuyLens AI", type: "Self-initiated concept", designed: "Product direction, interface system", built: "Responsive web product", links: ["design", "live"] },
  { name: "CampusKobo", type: "Self-initiated concept", designed: "Mobile UX and UI", built: "—", links: ["design"] },
  { name: "Fleer", type: "Live build", designed: "—", built: "Dashboard frontend", links: ["live", "github"] },
  { name: "Optopcakes", type: "Live build", designed: "E-commerce interface", built: "Responsive frontend", links: ["design", "live"] },
];

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
