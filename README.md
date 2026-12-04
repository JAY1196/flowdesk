# FlowDesk

A portfolio demonstration landing page for **FlowDesk** — a fictional SaaS workspace that helps small businesses manage customers, tasks, and daily operations. Built to showcase SaaS product marketing, UI-led storytelling, and interactive front-end craft (not a real product).

**Live URL:** https://jay1196.github.io/flowdesk-landing/

## Stack
- **Vite** + **React** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **react-helmet-async**, **lucide-react**
- **@fontsource/inter** + **@fontsource/roboto-condensed**

## Features
- **12 sections**: floating pill navbar, hero, trust strip, problem → solution, bento core features, interactive product walkthrough, how it works, benefits, pricing, FAQ, final CTA, and footer.
- **4 component-built dashboard mockups** (`DashboardMock`, `CustomersMock`, `TasksMock`, `AnalyticsMock`) using React, Tailwind, and inline SVG charts (no images or chart libraries).
- **Accessible interactions**: arrow-key tabs, keyboard accordion, Monthly/Yearly pricing toggle, focus-trapped modals (`Start free`, `Book a demo`, `Privacy Policy` / `Terms of Service`), and mobile navigation drawer.
- **Validated demo forms** with blur/submit checks, `aria-live` errors, and simulated `~800ms` submission.
- **Follow-text headline**: per-letter cursor tilt in the hero (`useFollowText`), disabled on touch pointers and `prefers-reduced-motion`.

## Run Locally
```bash
npm install
npm run dev
npm run build
```

## Demo Disclaimer
FlowDesk is a fictional brand. All company wordmarks, customer records, pricing tiers, and dashboard metrics are illustrative sample data. Forms are interface-only and send, store, or log nothing.

The visual style is inspired by the reference design system in `DESIGN.md` and uses no copy or content from it.
