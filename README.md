# Zerovyn Greentech

> **Turning waste into nutrients. Transforming nutrients into impact.**  
> Zerovyn evaluates scientific pathways to recover nutrients from India's industrial and organic waste streams and develop them into standardized resource products.

---

## Overview

Zerovyn Greentech is a high-performance web platform built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP, and Lenis.

The platform showcases:
- **Interactive Nutrient Loop:** Scroll-driven narrative cycle (*Slurry → Recovery → Nutrients → Soil*) rendered with dynamic SVG animations powered by GSAP.
- **Scientific Evaluation Pathways:** Detailed breakdowns of waste stream characterization, precipitation, stripping, sorption, and membrane separation technologies.
- **Waste Stream Portfolio:** Comprehensive data on key streams across India (CBG digestate, STP biosolids, distillery spent wash, sugar press mud, poultry litter, dairy whey, and more).
- **Interactive Enquiries:** Partner collaboration and research enquiry workflow.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Components)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **UI & Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS Design System with custom grain overlay and HSL color tokens
- **Animations:** [GSAP 3](https://gsap.com/) & [Lenis](https://lenis.darkroom.engineering/) smooth scrolling
- **Typography:** Inter & Fraunces (via `next/font/google`)

---

## Project Structure

```
.
├── public/                 # Static public assets
│   ├── images/             # Stream cards and section images
│   └── logo.svg            # Zerovyn brand mark
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── favicon.ico     # Brand favicon
│   │   ├── globals.css     # Design tokens, variables & styling
│   │   ├── layout.tsx      # Root layout & font configurations
│   │   └── page.tsx        # Homepage page composition
│   └── components/         # Reusable UI & section components
│       ├── Contact.tsx     # Enquiry form & global footer
│       ├── Cursor.tsx      # Interactive smooth cursor
│       ├── Hero.tsx        # Hero banner with animated silk backdrop
│       ├── ImageSlot.tsx   # Asset slot handler with graceful fallbacks
│       ├── Journey.tsx     # ScrollTrigger interactive narrative
│       ├── Navbar.tsx      # Sticky navigation with section observer
│       ├── Reveal.tsx      # IntersectionObserver reveal wrappers
│       ├── ScrollProgress.tsx # Scroll progress indicator & back-to-top
│       ├── Sections.tsx    # Opportunity, Approach, Challenge, Streams, etc.
│       ├── SmoothScroll.tsx# Lenis smooth scrolling integration
│       └── StoryScene.tsx  # Dynamic SVG nutrient recovery cycle animation
├── eslint.config.mjs       # ESLint flat configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Project manifest & scripts
├── postcss.config.mjs      # PostCSS configuration
└── tsconfig.json           # TypeScript configuration
```

---

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm, pnpm, or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Start

```bash
npm run build
npm run start
```

### Code Quality & Linting

```bash
npm run lint
npx tsc --noEmit
```

---

## License & Copyright

© 2026 Zerovyn Greentech. All rights reserved.
