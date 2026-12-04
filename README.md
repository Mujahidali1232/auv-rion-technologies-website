# AUVRION TECHNOLOGIES — Corporate Web Platform

> **Technology Beyond Limits.**

The official website for **AUVRION TECHNOLOGIES** — a software development company based in **Pakistan**, serving international clients remotely.

**Contact:** AuvrionTechnologies@gmail.com

> **Accuracy policy:** only verified company information belongs on this site. Do not add phone numbers, office addresses, branches, certifications, registrations, partnerships, testimonials or metrics unless they are real and verified. Company details live in `src/lib/content.ts`.

---

## 🏛️ Brand Identity & Logo Integrity

The official **AUVRION TECHNOLOGIES** brand mark, colors, and typography are strictly preserved from the official brand assets:

- **Official Colors**:
  - Executive Midnight Navy: `#0B1E33` / `#071422` (primary brand identity)
  - Cobalt Electric Blue: `#1E86E5` / `#2563EB` (accent facet and dynamic elements)
  - Ice Canvas & Metallic Line: `#F4F7FB`, `#D7DEE6`, `#FFFFFF`
- **Brand Assets** (`public/brand/`):
  - `auvrion-logo.jpg`: Original master official logo asset (1024×1024)
  - `auvrion-logo-transparent.png`: High-fidelity anti-aliased lockup on transparent ground
  - `auvrion-logo-white.png`: Official lockup engineered for executive dark surfaces
  - `auvrion-mark.png`: Isolated chevron "A" emblem
  - `auvrion-mark-white.png`: Isolated chevron emblem for dark surfaces
  - `favicon-32x32.png` & `icon-192.png`: Production web icons

---

## ⚡ Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19 & TypeScript 5
- **Styling**: Tailwind CSS v4 & custom executive design system
- **Animation**: Framer Motion
- **Icons**: Lucide Icons
- **Image Optimization**: Sharp & Next.js Image

---

## 🛠️ Site Structure

- **Pages**: Home, About, Services, Industries, Our Work, Technologies, Contact, Privacy, Terms.
- **Content**: all copy, services, industries, projects and tech stack live in `src/lib/content.ts`.
- **Sections**: reusable page sections in `src/components/sections/`.
- **Our Work**: live client projects with screenshots in `public/projects/`. Stack tags are only shown where verified from the live site.
- **Contact form**: validated inquiry form that posts to `/api/contact` (`src/app/api/contact/route.ts`), which emails the inquiry to the company inbox through Resend, with the visitor as reply-to. Includes server-side validation, a spam honeypot and basic rate limiting. If email delivery is not configured or fails, the form tells the visitor nothing was sent and offers to open their email app instead.
- **SEO**: per-page metadata, canonical URLs, Open Graph image (`src/app/opengraph-image.tsx`), sitemap, robots and Organization JSON-LD.

---

## 🧊 3D & Motion Layer

- **Hero 3D scene** (`src/components/three/heroScene.ts`): plain three.js, loaded on demand only on the homepage. Pauses when off-screen or when the tab is hidden.
- **Fallbacks** (`src/lib/capabilities.ts`): devices without WebGL, with very few CPU cores or little memory, or with data saver on get a CSS 3D fallback instead. With reduced motion requested, the scene renders one still frame and all tilt, parallax and floating motion is off.
- **Card tilt** (`src/components/motion/Tilt.tsx`): pointer-driven 3D tilt with a light reflection on service, industry and project cards. Mouse/trackpad only.
- **Depth accents**: `DepthStage` (hero panel follows the cursor), `FloatingShapes` + `Shape3D` (CSS 3D cubes with scroll parallax), `Spotlight` (cursor light on dark headers).

---

## ✉️ Contact Form Email Setup

1. Create a free account at [resend.com](https://resend.com). Sign up with **AuvrionTechnologies@gmail.com** so test emails can reach that inbox.
2. In Resend, create an API key with *Sending access*.
3. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. Restart `npm run dev`.
4. For production, add the same variable in your hosting provider (e.g. Vercel → Project → Settings → Environment Variables).
5. Recommended before launch: verify your own domain in Resend and set `CONTACT_FROM_EMAIL` (e.g. `Auvrion Website <website@your-domain.com>`). Without a verified domain, Resend's test sender can only deliver to the address the Resend account was created with.

---

## 🌐 Site URL

Set `NEXT_PUBLIC_SITE_URL` to the live domain (used for metadata, sitemap and robots). On Vercel the production domain is detected automatically.

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Typecheck & Lint
npm run lint

# Production build
npm run build
```

---

## 📜 Intellectual Property & Copyright

&copy; 2026 Auvrion Technologies. All rights reserved.  
*Technology Beyond Limits.*
