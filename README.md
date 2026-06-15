# Nature's Cafe & Restaurant — 3D Online Ordering Demo

An interactive frontend prototype for **Nature's Cafe & Restaurant** (Sahapara, Amta, West Bengal) — built as a sales/pitch demo per the PRD/TRD Section 6 (3D Interactive Demo Plan).

## What's inside

- **3D hero scene** (Three.js / React Three Fiber): a rotating ceramic mug with animated steam particles and floating leaf accents.
- **Interactive menu cards** with 3D-tilt hover effect and a mini 3D "plate" model for each dish.
- **Category tabs** (Popular, Momos & Starters, Noodles & Chow Mein, Chicken Specials, Parathas & Breads, Beverages, Soups).
- **Cart drawer** with quantity controls, delivery/takeaway toggle, and a **WhatsApp checkout** that pre-fills the order summary to `090640 54041`.
- **Reviews band** showcasing the 4.7★ / 195-review rating and curated testimonials.
- **Visit section** with address, hours, and call-to-action buttons.
- Fully responsive (mobile floating cart button, stacked hero on small screens).

## Design tokens

| Token | Value | Use |
|---|---|---|
| Forest | `#1B2E1F` | Headers, dark sections, text |
| Cream | `#F5EFE3` | Background |
| Terracotta | `#D97D54` | Primary CTAs, accents |
| Moss | `#7C9A6A` | Tags, secondary backgrounds |
| Gold | `#E8B86D` | Highlights, rating accents |

Fonts: **Fraunces** (display/headings) + **Inter** (body/UI).

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Header.jsx       — sticky nav bar with WhatsApp link and cart button
    HeroScene.jsx     — 3D mug + steam + leaves (React Three Fiber)
    MenuCard.jsx      — 3D-tilt menu item card with mini plate model
    CartDrawer.jsx    — cart, order form, WhatsApp checkout
  data/
    menu.js           — restaurant info, categories, menu items (edit here to update menu/prices)
  App.jsx             — page layout/sections
  App.css             — all styling (design tokens at top of index.css)
  index.css           — global resets + CSS variable tokens
```

## Editing the menu

All menu items, prices, categories, and restaurant info (WhatsApp number, hours, rating, testimonials) live in `src/data/menu.js`. Update this file to reflect the real menu — prices here are placeholders based on the ₹1–200 per-person range.

## Notes for the next phase

This is a **frontend-only demo** for presentation purposes. The PRD/TRD outlines the full production architecture (Supabase backend, admin dashboard, order management, etc.) — this prototype demonstrates the customer-facing ordering experience and visual direction only.
