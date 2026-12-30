# Shree Balaji Caterers (SBC) — Heritage Courtyard Edition (`sbcatering.github.io`)

A distinctly themed **Peacock Emerald, Warm Terracotta & Porcelain Alabaster** Indian catering website based on the same feature set and complete menu catalogue as `satyadenim/catering.github.io`, rebuilt with a completely different visual identity, typography, light-first default mode, Jharokha arch hero composition, and architectural layout language.

## Visual Identity (Distinct from `catering.github.io`)

- **Color Palette**: Peacock Emerald (`#0F4C45`), Deep Forest (`#082E2A`), Warm Terracotta / Brushed Copper (`#C25E3B`), Porcelain Alabaster (`#FBF8F1`), Sandstone Linen (`#F2ECE0`), and Sage Mist (`#E9F1ED`).
- **Default Mode**: Crisp **Light Mode** (Porcelain Alabaster) with a **Deep Pine Night** (`#081715`) Dark Mode toggle persisted in `localStorage`.
- **Typography**: `Fraunces` (editorial display serif), `Space Grotesk` (numerals & uppercase eyebrows), and `Plus Jakarta Sans` + `Noto Sans Devanagari` / `Noto Sans Telugu`.
- **Emblem**: Custom emerald & brushed-copper 3D-tilt SVG monogram (`public/images/sbc-logo-emerald.svg`).
- **Layout & Geometry**: Flipped hero composition (Jharokha Arch Thali Showcase on the left, copy on the right), full-bleed Peacock Emerald Guest Volume Meter statement band, architectural rectangular cards/buttons, asymmetric Services grid, and Deep Forest Emerald anchor footer.

## Features & Menu (100% Parity)

- All 88 Indian dishes across categories with dish-matched photography, dietary badges (`Veg` / `Non-Veg` / `Jain Option*`), and spice profiles
- All 6 predefined catering packages with interactive dish swap, remove, and add-on customization
- 8-step Smart Menu Builder
- Guest Volume Meter with live **Kg / Litre** quantity calculator and course-sharing dilution
- Hinglish / English, **Hindi (हिन्दी)**, **Marathi (मराठी)**, and **Telugu (తెలుగు)** language switcher (WhatsApp enquiries always formatted in English)
- Persistent Zustand + `localStorage` cart drawer, full cart page, React Hook Form + Zod enquiry form, and WhatsApp Click-to-Chat integration
- Zero invented pricing (`null` defaults render `Request Quote`)

## Local Development & Verification

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # TypeScript check
npm test         # Vitest unit tests
npm run build    # Production build -> ./dist
```

## GitHub Pages Deployment

Pushes to `main` automatically run `.github/workflows/deploy.yml` (type check, unit tests, production build) and publish `./dist` to `https://satyadenim.github.io/sbcatering.github.io/`.
