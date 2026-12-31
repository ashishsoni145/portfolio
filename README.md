# Aashish Soni — Personal Developer Portfolio

Modern, dark-mode, Awwwards-inspired developer portfolio built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**, paired with an **Express** API server backed by **Firebase Firestore** and optional **Telegram Bot** notifications.

## Quick Editing Guide

Most personal content is organized into single, clean data modules:

- **Profile, stack, social links & stats:** `src/data/profile.ts`
- **Featured projects & case studies:** `src/data/projects.ts`
- **Experience & education timeline:** `src/data/experience.ts`
- **Project preview images:** `public/images/`
- **Downloadable resume PDF:** `public/resume.pdf` (replace with your final resume anytime)

## Features

- Obsidian monochrome aesthetic (`#09090b` canvas, `1px` translucent zinc borders, subtle film grain, radial cursor spotlight)
- Sticky floating glass pill navbar with pulsing availability status dot and scroll progress hairline
- Oversized kinetic Hero with staggered masked reveal, hover highlights, magnetic CTAs, and `⌘K` hint
- Asymmetric Bento Grid (bio, live Delhi IST clock, interactive tech stack marquee/filter, GitHub activity pulse)
- Featured Projects showcase with `layoutId` category tabs, hover zoom previews, cursor-following badge, and slide-over Case Study drawer
- Scroll-triggered vertical Experience & Education timeline
- Keyboard-first Command Palette (`Cmd/Ctrl + K`)
- Frictionless Contact Footer with one-click Copy Email toast and validated contact form (`POST /api/contact`)
- Full `prefers-reduced-motion` support and responsive mobile drawer navigation

## Local Development

```bash
npm install
npm run dev      # Frontend dev server on http://localhost:5173
```

To build and run the production Express server locally:

```bash
npm run build
npm start        # Serves dist/ and /api/* on http://localhost:8080
```

## Contact Form & Telegram Alerts

`POST /api/contact` validates submissions, applies honeypot and rate-limit protections, stores messages in the `contact_messages` Firestore collection via `firebase-admin` (all direct browser reads/writes are blocked in `firestore.rules`), and sends an instant Telegram alert when the following **server-side** environment variables are configured (never use a `VITE_` prefix):

```env
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
```

See `.env.example` for reference.

## Vercel Hosting

Live at **https://aashishworks.vercel.app/**.

`vercel.json` serves the built Vite frontend from `dist/`, handles SPA route fallbacks, and proxies `/api/*` requests directly to the Cloud Run backend (`https://ashish-portfolio-316551485339.asia-east1.run.app`) so Firestore persistence and Telegram notifications continue working with zero extra environment variables on Vercel.

