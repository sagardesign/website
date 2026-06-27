# Sagar.design — Premium Studio & Creative Engineering Website

Sagar.design is a cinematic, highly-interactive creative studio portfolio built using **Next.js 15 (App Router)** and **React 19**. It features advanced layouts, micro-interactions, smooth inertial scroll, and real-time interactive 3D elements.

## 🚀 Tech Stack

- **Core**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4 (configured via custom CSS theme variables)
- **3D Graphics**: Three.js, React Three Fiber (R3F), React Three Drei
- **Animations**: Framer Motion
- **Inertial Scroll**: Lenis Smooth Scroll
- **Icons**: Lucide React

## 💎 Design Aesthetic & System

- **Palette**: Dark theme (Background `#050816`, Surface `#111827`, Accent Indigo `#6366F1`, Accent 2 Violet `#8B5CF6`, Highlight Sky `#38BDF8`)
- **Typography**: Space Grotesk (headings), Inter (body), JetBrains Mono (status/counters/details)
- **Glow & Glassmorphic overlays**: Custom blurring panels and trailing mouse halos.

## 🛠️ Getting Started

First, install the package dependencies:

```bash
npm install --legacy-peer-deps
```

*Note: `--legacy-peer-deps` is recommended to bridge React 19 peer requirements for React Three Fiber components.*

Then, start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the cinematic studio experience.

## 📦 Directory Structure

- `src/app/` — Global styling configs, layout rules, and metadata definitions.
- `src/components/providers/` — Inertial Lenis provider wraps for children.
- `src/components/ui/` — CustomCursor tracker, Magnetic pull wrappers, GlassCard 3D tilt structures, and the SD Monogram Loading animation.
- `src/components/sections/` — Modular pages sections (Hero, Bento Grid Services, Featured Projects, Process timeline, Case Studies, Tech Stack, Testimonials, Pricing, Blog Preview, Contact, Footer).
- `src/utils/` — Merging Tailwind Class helpers (`cn.ts`).
- `public/` — Stored project mockup graphics.

