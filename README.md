# Nasran Chedaoh — Portfolio

Premium dark, glassmorphism portfolio built with Next.js 15 (App Router), React 19, Tailwind CSS, Framer Motion, GSAP-ready hooks, Lenis smooth scroll, and a Three.js particle hero background.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm run start
```

> The first `npm run build` needs an internet connection so `next/font/google` can download Inter, Poppins, and Space Grotesk. This is normal Next.js behavior and only needs to happen once (fonts are cached afterward).

## Project structure

```
app/                  # App Router: layout, page, globals.css, sitemap, robots
components/
  sections/            # Navbar, Hero, About, Skills, Projects, Experience,
                        # Education, Certificates, Contact, Footer
  ui/                  # Reusable primitives: GlassCard, MagneticButton, Reveal,
                        # TypingText, ScrollProgressBar, BackToTop, etc.
  three/               # Three.js particle field for the hero background
hooks/                 # useLenis, useMousePosition, useScrollProgress
lib/                   # data.ts (all CV content), icons.tsx, utils.ts
types/                 # Shared TypeScript interfaces
public/images/         # Profile photo
```

## Editing content

All personal content (name, about, skills, projects, experience, education, contact info) lives in **`lib/data.ts`** — edit that one file to update the entire site.

To add certificates once you earn them, add entries to the `certificates` array at the top of **`components/sections/Certificates.tsx`**.

## Wiring up the contact form

The contact form in `components/sections/Contact.tsx` currently simulates a submission. Connect it to a real backend (an API route, [Resend](https://resend.com), [Formspree](https://formspree.io), etc.) inside the `handleSubmit` function.

## Deploying

This project deploys cleanly to [Vercel](https://vercel.com) — just push to a Git repo and import it, no extra configuration needed.
