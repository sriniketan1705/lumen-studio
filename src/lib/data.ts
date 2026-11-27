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

export type ServiceKey = "design" | "web" | "branding" | "marketing";

export type Service = {
  key: ServiceKey;
  title: string;
  description: string;
  features: readonly string[];
  /** Tailwind gradient classes for the icon tile */
  gradient: string;
};

export const services: readonly Service[] = [
  {
    key: "design",
    title: "UI/UX Design",
    description:
      "Research-led product design that feels effortless — from user flows and wireframes to pixel-perfect, accessible interfaces.",
    features: ["User research", "Prototyping", "Design systems"],
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    key: "web",
    title: "Web Development",
    description:
      "Blazing-fast, scalable websites and web apps engineered with modern frameworks, clean architecture and obsessive attention to performance.",
    features: ["Next.js & React", "E-commerce", "CMS & APIs"],
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    key: "branding",
    title: "Branding",
    description:
      "Memorable identities built on strategy — logos, typography, color and voice that make your brand instantly recognisable.",
    features: ["Visual identity", "Brand strategy", "Guidelines"],
    gradient: "from-pink-500 to-orange-400",
  },
  {
    key: "marketing",
    title: "Digital Marketing",
    description:
      "Data-driven campaigns across search, social and email that attract the right audience and convert attention into growth.",
    features: ["SEO & content", "Paid media", "Analytics"],
    gradient: "from-emerald-400 to-teal-500",
  },
];

export const categories = ["All", "Web", "App", "Branding", "Marketing"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Exclude<Category, "All">;
  year: string;
  summary: string;
  image: StaticImageData;
};

export const projects: readonly Project[] = [
  {
    slug: "orbit-finance",
    title: "Orbit Finance",
    category: "Web",
    year: "2026",
    summary: "Real-time fintech analytics dashboard",
    image: orbit,
  },
  {
    slug: "solace-wellness",
    title: "Solace Wellness",
    category: "App",
    year: "2026",
    summary: "Meditation & sleep companion app",
    image: solace,
  },
  {
    slug: "kinetic-sports",
    title: "Kinetic Sports",
    category: "Branding",
    year: "2025",
    summary: "Identity system for an athletic apparel label",
    image: kinetic,
  },
  {
    slug: "aperture-cameras",
    title: "Aperture Cameras",
    category: "Web",
    year: "2025",
    summary: "Headless e-commerce storefront",
    image: aperture,
  },
  {
    slug: "helix-bio",
    title: "Helix Bio",
    category: "Branding",
    year: "2025",
    summary: "Brand refresh for a biotech start-up",
    image: helix,
  },
  {
    slug: "northwind-growth",
    title: "Northwind Growth",
    category: "Marketing",
    year: "2024",
    summary: "Full-funnel campaign delivering 3.2× ROAS",
    image: northwind,
  },
];
