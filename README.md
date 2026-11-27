# Lumen Studio — Design Agency Homepage

A modern, fully responsive design-agency homepage built for the **Next.js Developer Internship task**.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion.

> **Live demo:** _add your Vercel link here_ &nbsp;|&nbsp; **Repository:** _add your GitHub link here_

---

## ✨ Features

**Required sections (each is its own component)**

| Section | What's inside |
| --- | --- |
| **Hero** | Agency name, tagline, two CTAs ("View our work" / "Get started"), animated aurora-gradient background, cursor-following glow, animated headline, count-up stats |
| **Services** | 4 cards (UI/UX Design, Web Development, Branding, Digital Marketing) — each with icon, title, description, feature tags and a cursor-spotlight hover effect |
| **Portfolio** | Responsive grid of 6 projects (image thumbnail + title), category filter with animated layout transitions, hover zoom/overlay |
| **Contact** | Name, email, message + submit button, with live validation, loading state, success message and a working API route |

**Bonus items — all implemented**

- ✅ Tailwind CSS (v4, CSS-first config with design tokens)
- ✅ Animations (Motion: scroll reveals, stagger, magnetic buttons, shared-layout transitions, marquee, count-up)
- ✅ SEO — metadata API, Open Graph image (generated), Twitter card, `sitemap.xml`, `robots.txt`, JSON-LD structured data
- ✅ Dark / light mode toggle (`next-themes`, no flash, remembers choice, follows system by default)
- ✅ Image optimisation with `next/image` (AVIF/WebP, responsive `sizes`, blur placeholders, priority loading)

**Extra polish**

- Sticky glass navbar with scroll-spy active link, scroll-progress bar and animated mobile menu
- Infinite CSS-only client marquee
- Accessible by default: semantic landmarks, skip link, visible focus rings, ARIA on form/tabs, `prefers-reduced-motion` respected globally
- Contact form validated with **Zod** on both client and server (shared schema) + honeypot spam trap
- GitHub Actions CI (type-check + build)

---

## 🧰 Tech stack

| Purpose | Tool |
| --- | --- |
| Framework | Next.js 15 (App Router, Turbopack in dev) |
| UI | React 19, functional components only |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`motion/react`) |
| Theming | next-themes |
| Icons | lucide-react |
| Validation | Zod |
| Fonts | Geist Sans / Mono (self-hosted via the `geist` package — no network needed) |

No templates or UI kits were used; every component is hand-written.

---

## 🚀 Setup

Requires **Node.js 18.18+** (Node 20/22 recommended).

```bash
# 1. install dependencies
npm install

# 2. (optional) copy env file
cp .env.example .env.local

# 3. start the dev server → http://localhost:3000
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server with Turbopack |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run generate:art` | Re-generate the portfolio thumbnails in `public/work` |

---

## ☁️ Deploy to Vercel (and push to GitHub)

```bash
git init
git add .
git commit -m "feat: Lumen Studio agency homepage"
git branch -M main
git remote add origin https://github.com/<your-username>/lumen-studio.git
git push -u origin main
```

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Leave the defaults (Framework preset: **Next.js**) and click **Deploy**.
3. After the first deploy, add `NEXT_PUBLIC_SITE_URL` (your Vercel URL) under
   _Project → Settings → Environment Variables_ and redeploy, so canonical URLs, the sitemap and Open Graph tags use the real domain.
4. Put the live link at the top of this README and submit both links.

---

## 🗂️ Project structure

```
src/
├── app/
│   ├── api/contact/route.ts   # POST endpoint (Zod-validated)
│   ├── layout.tsx             # fonts, metadata, providers
│   ├── page.tsx               # composes the sections + JSON-LD
│   ├── globals.css            # Tailwind v4 theme tokens, animations
│   ├── opengraph-image.tsx    # generated social card
│   ├── sitemap.ts · robots.ts · icon.svg
├── components/
│   ├── layout/                # Navbar, Footer, Logo, ThemeToggle, Providers
│   ├── sections/              # Hero, Marquee, Services, Portfolio, Contact
│   └── ui/                    # Reveal, SpotlightCard, Magnetic, CountUp, SectionHeading, ButtonLink
└── lib/
    ├── data.ts                # all copy: services, projects, stats (edit content here)
    └── schema.ts              # shared Zod contact schema
public/work/                   # portfolio thumbnails
scripts/generate-art.mjs       # procedural thumbnail generator
```

---

## 📝 Assumptions & decisions

- **Brand:** "Lumen Studio" is a fictional agency. Client names and projects are placeholders; edit `src/lib/data.ts` to change any content without touching components.
- **Images:** To avoid copyright issues and external dependencies, the portfolio thumbnails are procedurally generated artwork (see `scripts/generate-art.mjs`). They're imported statically so `next/image` can add blur placeholders and serve AVIF/WebP.
- **Contact form:** The API route validates and logs the submission. No email provider is wired in (no secrets needed to run the project). To send real emails, add Resend/Nodemailer at the `TODO` in `src/app/api/contact/route.ts`.
- **Server vs. client components:** Everything is a server component by default; `"use client"` is only used where interactivity/animation needs it (Navbar, Hero, Portfolio filter, Contact form and small UI primitives).
- **Dark mode is the default** (it showcases the design best) but follows the toggle / system preference after the first choice.
- **Performance:** self-hosted fonts, no layout-shifting images, CSS-only marquee, a single animation library, and statically pre-rendered page (~185 kB first-load JS).

---

## 📄 License

MIT — see [LICENSE](./LICENSE).
