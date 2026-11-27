import type { StaticImageData } from "next/image";

import orbit from "../../public/work/orbit.jpg";
import solace from "../../public/work/solace.jpg";
import kinetic from "../../public/work/kinetic.jpg";
import aperture from "../../public/work/aperture.jpg";
import helix from "../../public/work/helix.jpg";
import northwind from "../../public/work/northwind.jpg";

export const site = {
  name: "Lumen Studio",
  tagline: "Where bold ideas meet beautiful, high-performing digital products.",
  description:
    "Lumen Studio is a design & engineering collective crafting interfaces, brand identities and growth campaigns that turn attention into loyalty.",
  email: "hello@lumen-studio.example",
  location: "Chennai, India · Working worldwide",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 8, suffix: " yrs", label: "Of craft & curiosity" },
  { value: 98, suffix: "%", label: "Client retention" },
  { value: 24, suffix: "", label: "Design awards" },
] as const;

export const clients = [
  "Northwind",
  "Aperture",
  "Helix Bio",
  "Orbit",
  "Kinetic",
  "Solace",
  "Vertex",
  "Mosaic",
] as const;

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

export type ServiceKey = "design" | "web" | "branding" | "marketing";

export type Stat = { value: number; suffix: string; label: string };

export type Service = {
  key: ServiceKey;
  title: string;
  tagline: string;
  description: string;
  features: readonly string[];
  /** Tailwind gradient classes for the icon tile / art / modal header */
  gradient: string;
  process: readonly { title: string; text: string }[];
  deliverables: readonly string[];
  tools: readonly string[];
  timeline: string;
  stat: Stat;
};

export const services: readonly Service[] = [
  {
    key: "design",
    title: "UI/UX Design",
    tagline: "From messy ideas to interfaces people love.",
    description:
      "Research-led product design that feels effortless — from user flows and wireframes to pixel-perfect, accessible interfaces.",
    features: ["User research", "Prototyping", "Design systems"],
    gradient: "from-violet-500 to-fuchsia-500",
    process: [
      {
        title: "Discover",
        text: "Stakeholder workshops, user interviews and competitor audits to find the real problem worth solving.",
      },
      {
        title: "Define",
        text: "User flows, information architecture and low-fidelity wireframes the whole team can react to.",
      },
      {
        title: "Design",
        text: "High-fidelity screens, micro-interactions and a scalable design system in Figma.",
      },
      {
        title: "Validate",
        text: "Clickable prototypes tested with real users, refined before a single line of code is written.",
      },
    ],
    deliverables: [
      "User research report",
      "Wireframes & user flows",
      "High-fidelity UI kit",
      "Interactive prototype",
      "Design system in Figma",
    ],
    tools: ["Figma", "FigJam", "Maze", "Framer", "Lottie"],
    timeline: "3–6 weeks",
    stat: { value: 40, suffix: "%", label: "average lift in task completion" },
  },
  {
    key: "web",
    title: "Web Development",
    tagline: "Fast, scalable and built to last.",
    description:
      "Blazing-fast, scalable websites and web apps engineered with modern frameworks, clean architecture and obsessive attention to performance.",
    features: ["Next.js & React", "E-commerce", "CMS & APIs"],
    gradient: "from-cyan-400 to-blue-500",
    process: [
      {
        title: "Plan",
        text: "Architecture, tech stack and a clear roadmap with milestones everyone agrees on.",
      },
      {
        title: "Build",
        text: "Component-driven development in Next.js and TypeScript, with a working demo every week.",
      },
      {
        title: "Optimise",
        text: "Core Web Vitals, accessibility and SEO tuned long before launch day.",
      },
      {
        title: "Launch",
        text: "CI/CD, monitoring and hand-over docs so your team is never left stuck.",
      },
    ],
    deliverables: [
      "Responsive website or web app",
      "CMS / API integration",
      "Performance & SEO audit",
      "Analytics setup",
      "Documentation & training",
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind", "Vercel"],
    timeline: "4–10 weeks",
    stat: { value: 95, suffix: "+", label: "typical Lighthouse performance score" },
  },
  {
    key: "branding",
    title: "Branding",
    tagline: "Identities that people remember.",
    description:
      "Memorable identities built on strategy — logos, typography, color and voice that make your brand instantly recognisable.",
    features: ["Visual identity", "Brand strategy", "Guidelines"],
    gradient: "from-pink-500 to-orange-400",
    process: [
      {
        title: "Listen",
        text: "A brand workshop to uncover your story, values, audience and what makes you different.",
      },
      {
        title: "Explore",
        text: "Moodboards, naming and logo directions — bold, distinct routes to choose from.",
      },
      {
        title: "Craft",
        text: "The chosen route refined into a logo, colour palette, typography and brand voice.",
      },
      {
        title: "Roll out",
        text: "Brand guidelines and ready-to-use assets for print, web and social media.",
      },
    ],
    deliverables: [
      "Logo suite",
      "Colour & typography system",
      "Brand voice guide",
      "Brand guidelines PDF",
      "Social & stationery templates",
    ],
    tools: ["Illustrator", "Figma", "After Effects", "Procreate", "Notion"],
    timeline: "3–5 weeks",
    stat: { value: 3, suffix: "×", label: "faster brand recognition" },
  },
  {
    key: "marketing",
    title: "Digital Marketing",
    tagline: "Growth you can measure.",
    description:
      "Data-driven campaigns across search, social and email that attract the right audience and convert attention into growth.",
    features: ["SEO & content", "Paid media", "Analytics"],
    gradient: "from-emerald-400 to-teal-500",
    process: [
      {
        title: "Audit",
        text: "We analyse your funnel, audience and competitors to find the quickest wins.",
      },
      {
        title: "Strategy",
        text: "Channel mix, messaging and a content calendar tied to clear, measurable KPIs.",
      },
      {
        title: "Launch",
        text: "SEO, paid and email campaigns go live with rapid creative testing.",
      },
      {
        title: "Scale",
        text: "Weekly reporting and optimisation — we double down on whatever converts.",
      },
    ],
    deliverables: [
      "Growth strategy & KPI plan",
      "SEO & content roadmap",
      "Paid ad campaigns",
      "Email automation",
      "Monthly performance reports",
    ],
    tools: ["GA4", "Search Console", "Meta Ads", "Mailchimp", "Looker Studio"],
    timeline: "Ongoing · 3-month sprints",
    stat: { value: 220, suffix: "%", label: "average traffic growth in 6 months" },
  },
];

/* -------------------------------------------------------------------------- */
/*  Portfolio                                                                 */
/* -------------------------------------------------------------------------- */

export const categories = ["All", "Web", "App", "Branding", "Marketing"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Exclude<Category, "All">;
  year: string;
  summary: string;
  image: StaticImageData;
  client: string;
  role: string;
  timeline: string;
  overview: string;
  challenge: string;
  solution: string;
  results: readonly Stat[];
  tools: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "orbit-finance",
    title: "Orbit Finance",
    category: "Web",
    year: "2026",
    summary: "Real-time fintech analytics dashboard",
    image: orbit,
    client: "Orbit Finance Ltd.",
    role: "Product design · Front-end",
    timeline: "10 weeks",
    overview:
      "Orbit needed a single place where finance teams could see cash flow, spending and forecasts in real time. We redesigned the dashboard from scratch and rebuilt it as a fast, data-dense web app.",
    challenge:
      "Analysts were juggling five spreadsheets and waiting minutes for reports to refresh, which slowed down every decision.",
    solution:
      "A modular dashboard with live charts, saved views and smart alerts, powered by streaming data and an aggressively optimised interface.",
    results: [
      { value: 42, suffix: "%", label: "Faster reporting" },
      { value: 3, suffix: "×", label: "More daily active users" },
      { value: 98, suffix: "", label: "Lighthouse performance" },
    ],
    tools: ["Next.js", "TypeScript", "D3", "Tailwind"],
  },
  {
    slug: "solace-wellness",
    title: "Solace Wellness",
    category: "App",
    year: "2026",
    summary: "Meditation & sleep companion app",
    image: solace,
    client: "Solace Health",
    role: "UX research · Mobile app design",
    timeline: "12 weeks",
    overview:
      "Solace is a meditation and sleep companion. We shaped its calming visual language and designed an onboarding that gets people to their first session in under a minute.",
    challenge:
      "Wellness apps are crowded, and most users drop off within the first week of downloading.",
    solution:
      "A gentle, personalised journey: mood check-ins, adaptive sessions and soft motion that makes every interaction feel calm.",
    results: [
      { value: 68, suffix: "%", label: "Week-1 retention" },
      { value: 50, suffix: "k+", label: "Downloads in 3 months" },
      { value: 2, suffix: "×", label: "Session completion" },
    ],
    tools: ["Figma", "React Native", "Lottie", "Maze"],
  },
  {
    slug: "kinetic-sports",
    title: "Kinetic Sports",
    category: "Branding",
    year: "2025",
    summary: "Identity system for an athletic apparel label",
    image: kinetic,
    client: "Kinetic Sports",
    role: "Brand identity · Packaging",
    timeline: "6 weeks",
    overview:
      "A bold identity for an athletic apparel label — a high-voltage logo, a vibrant colour system and a motion-first brand language.",
    challenge:
      "The label was entering a market dominated by giants and needed to look unmistakably different from day one.",
    solution:
      "An electric lime-and-black palette, a custom bolt-inspired mark and flexible guidelines that work from hang-tags to billboards.",
    results: [
      { value: 3, suffix: "×", label: "Social engagement" },
      { value: 120, suffix: "%", label: "Waitlist growth pre-launch" },
      { value: 15, suffix: "", label: "Brand assets delivered" },
    ],
    tools: ["Illustrator", "After Effects", "Figma", "Procreate"],
  },
  {
    slug: "aperture-cameras",
    title: "Aperture Cameras",
    category: "Web",
    year: "2025",
    summary: "Headless e-commerce storefront",
    image: aperture,
    client: "Aperture Cameras",
    role: "E-commerce design · Development",
    timeline: "9 weeks",
    overview:
      "A premium camera retailer wanted a storefront as sharp as its products. We built a headless e-commerce experience with immersive, image-first product pages.",
    challenge:
      "Slow pages and a cluttered checkout were costing sales, especially on mobile devices.",
    solution:
      "A headless Next.js storefront with instant search, rich product galleries and a streamlined three-step checkout.",
    results: [
      { value: 37, suffix: "%", label: "Higher conversion" },
      { value: 60, suffix: "%", label: "Faster page loads" },
      { value: 24, suffix: "%", label: "Larger average order" },
    ],
    tools: ["Next.js", "Shopify API", "Tailwind", "Vercel"],
  },
  {
    slug: "helix-bio",
    title: "Helix Bio",
    category: "Branding",
    year: "2025",
    summary: "Brand refresh for a biotech start-up",
    image: helix,
    client: "Helix Bio",
    role: "Brand refresh · Website",
    timeline: "5 weeks",
    overview:
      "Helix Bio's science was world-class but its brand looked dated. We refreshed the identity to feel human, credible and future-facing.",
    challenge:
      "Investors and researchers needed to trust the brand at a glance, without it feeling cold or clinical.",
    solution:
      "A warm gradient palette, a confident typographic system and a modular visual language inspired by the DNA double helix.",
    results: [
      { value: 2, suffix: "×", label: "Investor deck engagement" },
      { value: 40, suffix: "%", label: "More inbound enquiries" },
      { value: 12, suffix: "", label: "Brand templates created" },
    ],
    tools: ["Figma", "Illustrator", "Webflow", "Notion"],
  },
  {
    slug: "northwind-growth",
    title: "Northwind Growth",
    category: "Marketing",
    year: "2024",
    summary: "Full-funnel campaign delivering 3× ROAS",
    image: northwind,
    client: "Northwind Growth",
    role: "Digital marketing · Content",
    timeline: "6 months (ongoing)",
    overview:
      "A full-funnel campaign across search, social and email to launch a new product line and build a repeatable growth engine.",
    challenge:
      "A great product, but low awareness and scattered, unmeasured marketing spend across too many channels.",
    solution:
      "One unified strategy: SEO-led content, rapid ad-creative testing and automated email journeys, all tracked in a single live dashboard.",
    results: [
      { value: 320, suffix: "%", label: "Organic traffic growth" },
      { value: 58, suffix: "%", label: "Lower cost per lead" },
      { value: 3, suffix: "×", label: "Return on ad spend" },
    ],
    tools: ["GA4", "Meta Ads", "Mailchimp", "Looker Studio"],
  },
];