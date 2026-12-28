# Color Invert — Optical Image, SVG, Film & Color Studio

**Live Web App:** https://colorinvert.online/

Free, privacy-first image color inverter, lossless vector SVG dark-mode converter, C-41 film negative studio, HEX/RGB/OKLCH color inverter, WCAG 2.1 contrast auto-fixer, color blindness simulator, and negative afterimage optical illusion lab — built with **Astro** (web, 10 languages, 100 static pages) and **Kotlin + Jetpack Compose** (`android-app/`).

All image, vector, and color processing runs **100% locally on your device** with zero server uploads.

## Web Studio (`src/`)
- **Image Color Inverter** — Split Curtain & X-Ray Spotlight Lens, Full RGB, Hue-Preserving Dark Mode, Grayscale, C-41 Film, B&W Film, Solarize (Sabattier), Cyanotype, Thermal IR, Duotone, live RGB histogram, 5-color dominant palette extractor, and split-card PNG export.
- **Vector SVG Inverter** (`/svg-inverter/`) — Lossless XML/DOM vector inversion (OKLCH Dark Mode, RGB, Pure Whiteout, Custom Ink) with per-color swatch overrides and CSS Data URI copy.
- **Batch Image Inverter** (`/batch-invert/`) — Invert up to 50 images simultaneously and export as a single client-side ZIP archive.
- **Film Negative Converter** (`/film-negative-converter/`) — Per-channel histogram normalization for C-41 orange mask removal, temperature & tint controls.
- **Color Code Inverter** (`/color-code-inverter/`) — Simultaneous RGB inverse (`255 − C`), OKLCH lightness flip (`1 − L`), 180° complement, and bulk CSS palette inverter.
- **WCAG Contrast Checker** (`/contrast-checker/`) — WCAG 2.1 AA/AAA ratios with hue-preserving OKLCH auto-remediation.
- **Color Blindness Simulator** (`/color-blind-simulator/`) — 8 Machado (2009) linear-RGB profiles with severity slider and 8-up contact sheet.
- **Negative Afterimage Lab** (`/afterimage-illusion/`) — Interactive 15-second Spanish Castle optical illusion with shareable 2-panel card export.
- **International SEO** — 10 native locales (`en`, `es`, `fr`, `de`, `pt`, `ru`, `ja`, `ko`, `zh`, `it`), reciprocal `hreflang`, international `sitemap.xml`, `llms.txt`, and server-rendered JSON-LD.

### Web Commands
```bash
npm install
npm run dev
npm run build
```

## Native Android App (`android-app/`)
Built with **Kotlin 2.1**, **Jetpack Compose**, and **Material 3** (`minSdk 26`, `targetSdk 35`):
- Photo Lab with Split Curtain & X-Ray Lens, all 9 optical/creative modes, live RGB histogram, dominant palette extraction, Gallery Picker, Camera capture, MediaStore saving (`Pictures/ColorInvert`), and Android Share Sheet receiving (`ACTION_SEND`) & sharing.
- Colors & WCAG 2.1 Auto-Fixer, 8-profile Color Blindness Simulator, and 15s Negative Afterimage Lab.

### Android Commands
```bash
cd android-app
./gradlew testDebugUnitTest assembleDebug
```
