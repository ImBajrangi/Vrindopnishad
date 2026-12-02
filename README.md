# Vrindopnishad Landing Page

Single-page, responsive editorial landing experience for `vrindopnishad.in` anchored around `https://path.vrindopnishad.in/`, built with React, TypeScript, Vite, and flat zero-gradient CSS design tokens (`Hanken Grotesk` 300/400/500 + `Laila` 400/500 + `Noto Sans Devanagari`).

## Quick Start

```bash
npm install
npm run dev
npm run build
```

## 1. How to Swap Images

All 14 branded WebP artworks live in `public/images/krishna/krishna-01.webp` .. `krishna-14.webp` (each stamped with the top-left bright pearl Tilak seal and bottom centered `वृन्दोपनिषद्` in **Laila** Devanagari font).

All image mappings are centralized in `src/data/landingContent.ts`:

- `KRISHNA_GALLERY` — 14 curated Shri Krishna illustrations rendered in `KrishnaGallerySection.tsx` (asymmetric `2×2` Salon spread + toggleable `3×3` Archive + scrollable Lightbox filmstrip). Note that `krishna-12.webp` is portrait (`960×1280`) and uses `fit: 'contain'` inside square frames so its seal and Hindi signature never crop.
- `SITE_CONTENT.hero.slides` — 6 interactive `1:1` Hero Plate highlights.
- `SITE_CONTENT.ashtayama.watches` — 8 time-synced daily Braj Prahar artworks.
- `SITE_CONTENT.granthas.entries` — 6 Grantha reader thumbnails.
- `SITE_CONTENT.ecosystem.projects` — 6 ecosystem platform cards.

Set `src` to any WebP path and update `alt` / `objectPosition` / `fit`. Leaving `src` empty renders a neutral `"your image"` fallback block via `ImageSlot.tsx`.

## 2. How to Adjust the Editorial Palette

All visual tokens live in `src/styles/tokens.css` (pure flat surfaces, zero CSS gradients):

```css
:root {
  --paper: #F8F6F1;
  --surface: #FFFFFF;
  --stone: #EFECE4;
  --obsidian: #141413;
  --ink: #141413;
  --tilak: #B45309;
  --peacock: #15803D;
  --rule: #E3DED3;
}
```

## 3. Architecture & Interactive Sections

- **Hero (`HeroSection.tsx`)**: Bilingual masthead, above-the-fold `1:1` uncropped artwork plate with slide dots and arrow controls, and 4-column sanctuary facts bar.
- **Ashtayama (`AshtayamaSection.tsx`)**: Real-time IST Vrindavan clock (`Asia/Kolkata`), active Prahar progress bar, 8 interactive watch tabs, and Prev/Next step folio.
- **Granthas (`ScriptureExplorerSection.tsx`)**: Collection filters (`All Works`, `Rasik Padavali`, `Mahagranths`, `Nitya Stotras`), live search, Devanagari size toggle (`A+`/`A-`), and one-click `Copy Shloka`.
- **Chitra Vrinda (`KrishnaGallerySection.tsx`)**: Asymmetric museum salon gallery for all 14 branded illustrations with keyboard-navigable, scroll-locked Lightbox viewer.
- **Ecosystem & Connect (`EcosystemSection.tsx`, `ConnectSection.tsx`)**: Ruled directory linking Path, Vrinda Tours, Chitra Vrinda, Bhav Sanctuary, Foody Vrinda, and skillTadka; WhatsApp Darshan channels and community dispatch form (`submitSubscriptionStub` in `ConnectSection.tsx`).
- **Footer (`FooterSection.tsx`)**: Full ecosystem and social channel links plus Hindi dedication and monumental wordmark colophon.
