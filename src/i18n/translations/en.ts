import type { TranslationDict } from '../types';

export const en: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'Precision client-side image, film, and color inversion studio.',
  nav: {
    imageInvert: 'Image Inverter',
    batchInvert: 'Batch Invert',
    filmNegative: 'Film Negative',
    colorCode: 'Color Codes',
    contrast: 'Contrast',
    cvd: 'Color Blind',
    guides: 'Guides',
    privacy: 'Privacy',
    themeToggle: 'Toggle darkroom theme',
    languageLabel: 'Language',
    menu: 'Menu',
  },
  footer: {
    toolsHeading: 'Tools',
    formatsHeading: 'Formats & Use Cases',
    resourcesHeading: 'Resources',
    privacyNote: '100% browser-based Canvas processing. Your files never leave your device.',
    copyright: 'Color Invert. Free online color & optical tools.',
  },
  ui: {
    uploadTitle: 'Drop an image, click to browse, or paste (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG — processed locally',
    samplesLabel: 'Try sample:',
    samplePhoto: 'Landscape',
    sampleUi: 'UI Dark Mode',
    sampleFilm: '35mm Film',
    sampleDiagram: 'Blueprint',
    viewSplit: 'Split',
    viewSide: 'Side by side',
    viewAfter: 'Inverted',
    viewBefore: 'Original',
    beforeLabel: 'Original',
    afterLabel: 'Inverted',
    modeLabel: 'Inversion mode',
    modeRgb: 'Full RGB',
    modeHue: 'Hue-Preserving',
    modeGrayscale: 'Grayscale',
    modeFilmC41: 'C-41 Film',
    modeFilmBw: 'B&W Film',
    strengthLabel: 'Inversion strength',
    brightnessLabel: 'Brightness',
    contrastLabel: 'Contrast',
    saturationLabel: 'Saturation',
    temperatureLabel: 'Temperature',
    tintLabel: 'Tint',
    channelsLabel: 'Channels & options',
    preserveAlpha: 'Preserve alpha',
    autoContrast: 'Auto-contrast',
    exportFormat: 'Export format',
    qualityLabel: 'Quality',
    downloadBtn: 'Download inverted image',
    copyImageBtn: 'Copy image',
    copiedLabel: 'Copied',
    resetBtn: 'Reset',
    pixelPrompt: 'Move cursor over image to inspect original and inverted pixel values',
    batchAddBtn: 'Add images (up to 50)',
    batchEmpty: 'Drop up to 50 images here or click to select files. All images invert locally in one pass.',
    batchLimitNote: 'Supports PNG, JPG, WebP, AVIF, GIF, BMP — zero server upload.',
    batchDownloadZip: 'Download all as ZIP',
    batchClear: 'Clear queue',
    batchTogglePreview: 'Original / Inverted',
    colorInputLabel: 'Enter HEX, RGB, HSL, or OKLCH color',
    colorRandomBtn: 'Random color',
    colorOriginal: 'Original color',
    colorRgbInverse: 'RGB mathematical inverse',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'OKLCH lightness inverse',
    colorOklchSub: 'Flips perceptual L → 1 − L, keeps hue',
    colorHueComplement: '180° hue complement',
    colorHueSub: 'Opposite hue on color wheel',
    copyBtn: 'Copy',
    bulkTitle: 'Bulk HEX & CSS palette inverter',
    bulkHint: 'Paste HEX codes or CSS custom properties (one per line) to invert an entire palette at once.',
    bulkBtn: 'Invert palette',
    fgLabel: 'Foreground (text)',
    bgLabel: 'Background',
    swapBtn: 'Swap colors',
    invertPairBtn: 'Invert pair',
    autoFixAA: 'Auto-fix to AA (4.5:1)',
    autoFixAAA: 'Auto-fix to AAA (7:1)',
    contrastRatioLabel: 'WCAG 2.1 Contrast Ratio',
    passLabel: 'Pass',
    failLabel: 'Fail',
    aaNormal: 'AA Normal text (4.5:1)',
    aaLarge: 'AA Large text & UI (3:1)',
    aaaNormal: 'AAA Normal text (7:1)',
    aaaLarge: 'AAA Large text (4.5:1)',
    specimenHeading: 'Readable optical contrast in light and dark themes',
    specimenBody: 'Verify body typography, secondary labels, and interactive controls against WCAG 2.1 luminance thresholds before shipping your palette.',
    specimenButton: 'Primary action',
    cvdProfileLabel: 'Vision profile',
    cvdMatrixTitle: 'Compare all 8 vision profiles',
    cvdDownloadBtn: 'Download simulated PNG',
    relatedToolsTitle: 'More local browser color tools',
    homeCrumb: 'Home',
  },
  pages: {
    home: {
      metaTitle: 'Invert Image Colors Online — Free Private Color Inverter',
      metaDescription: 'Invert image colors, convert film negatives, or flip screenshots into dark mode instantly in your browser. 100% local HTML5 Canvas processing with zero uploads.',
      h1: 'Invert image colors online',
      subtitle: 'Flip photos, screenshots, PNGs, and film negatives directly in your browser using local Canvas processing. Zero uploads, zero watermarks.',
      howToTitle: 'How to invert image colors in three steps',
      steps: [
        {
          title: 'Load or paste any image',
          desc: 'Drop a PNG, JPG, WebP, AVIF, GIF, BMP, or SVG onto the light table, paste from your clipboard with Ctrl+V, or click a built-in test sample.',
        },
        {
          title: 'Pick your inversion method',
          desc: 'Choose Full RGB negative (255 − C), Hue-Preserving lightness flip for dark-mode UI screenshots, Grayscale negative, or C-41 film mask removal.',
        },
        {
          title: 'Inspect and export losslessly',
          desc: 'Drag the split curtain to compare pixels, preserve PNG transparency if needed, and download as PNG, JPG, or WebP or copy directly to clipboard.',
        },
      ],
      featuresTitle: 'Built for accurate color math and total privacy',
      features: [
        {
          title: 'Zero server uploads',
          desc: 'Every pixel is transformed inside your browser tab via HTML5 Canvas ImageData. Medical scans, private documents, and unreleased designs stay on your device.',
        },
        {
          title: 'Hue-preserving dark mode inversion',
          desc: 'Standard RGB inversion turns blue links orange and green badges magenta. Hue-Preserving mode flips lightness while keeping brand colors recognizable.',
        },
        {
          title: 'Per-channel R, G, B & alpha control',
          desc: 'Toggle individual RGB channels, adjust inversion strength from 0% to 100%, run per-channel auto-contrast, and keep transparent PNG backgrounds intact.',
        },
      ],
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          q: 'How does online image color inversion work?',
          a: 'In Full RGB mode, every pixel channel is subtracted from 255 (R′ = 255 − R, G′ = 255 − G, B′ = 255 − B), turning white into black, blue into yellow, and red into cyan. In Hue-Preserving mode, the tool converts each pixel to HSL, flips lightness (L′ = 1 − L), and preserves the original hue.',
        },
        {
          q: 'Are my photos uploaded to a server?',
          a: 'No. Color Invert runs 100% client-side in your browser using JavaScript and the HTML5 Canvas API. Your files never leave your computer or phone, and the tool even works offline once loaded.',
        },
        {
          q: 'Does inverting a PNG keep its transparent background?',
          a: 'Yes. The Preserve Alpha option is enabled by default so transparent regions stay completely transparent when exported as PNG or WebP.',
        },
        {
          q: 'Which mode should I use to turn a white document or screenshot into dark mode?',
          a: 'Use Hue-Preserving mode for UI screenshots and charts (so accents stay their original hue) or Grayscale Negative for black-and-white text documents, sheet music, and blueprints.',
        },
      ],
    },
    batch: {
      metaTitle: 'Batch Image Color Inverter — Invert up to 50 Images Free',
      metaDescription: 'Invert colors on up to 50 PNG, JPG, or WebP images at once in your browser and download everything as a single ZIP file. 100% private local processing.',
      h1: 'Batch image color inverter',
      subtitle: 'Process up to 50 photos, scans, or icons simultaneously in your browser and export all inverted files in one ZIP archive.',
      howToTitle: 'How batch color inversion works',
      steps: [
        {
          title: 'Select or drop multiple files',
          desc: 'Add up to 50 PNG, JPG, WebP, AVIF, or BMP files in one drop. Every thumbnail renders locally with instant file size tracking.',
        },
        {
          title: 'Configure global inversion rules',
          desc: 'Pick Full RGB, Hue-Preserving, Grayscale, or C-41 Film mode, tune inversion strength, and choose PNG, JPG, or WebP output.',
        },
        {
          title: 'Download individually or as one ZIP',
          desc: 'Toggle before/after previews on any item, save single files, or bundle the entire inverted batch into a single ZIP archive in milliseconds.',
        },
      ],
      featuresTitle: 'Why batch invert locally in the browser',
      features: [
        {
          title: 'No file size bottlenecks or queues',
          desc: 'Because nothing uploads over the network, inverting dozens of high-resolution scans runs at your CPU speed with zero waiting in server queues.',
        },
        {
          title: 'One-click ZIP archive packaging',
          desc: 'Inverted files are packaged directly in memory using a standard UTF-8 ZIP container with clean -inverted suffixes ready for production.',
        },
        {
          title: 'Consistent settings across every asset',
          desc: 'Apply the exact same mode, alpha handling, and quality curve across icon packs, scanned film rolls, or lecture slides.',
        },
      ],
      faqTitle: 'Batch inversion FAQ',
      faqs: [
        {
          q: 'How many images can I invert at once?',
          a: 'You can queue up to 50 images per batch directly in the browser. For very large 4K+ camera rolls, process in batches of 20–30 to keep browser memory comfortable.',
        },
        {
          q: 'Does the ZIP download require an internet connection?',
          a: 'No. The ZIP file is assembled locally in browser memory with zero external requests.',
        },
      ],
    },
    film: {
      metaTitle: 'Film Negative to Positive Converter — C-41 Online',
      metaDescription: 'Convert scanned 35mm and medium-format C-41 or B&W film negatives to accurate positives in your browser with automatic orange mask removal.',
      h1: 'Film negative converter',
      subtitle: 'Turn 35mm and medium-format color or B&W film scans into balanced positives with automatic C-41 orange mask removal.',
      howToTitle: 'How to convert film negatives to positives',
      steps: [
        {
          title: 'Upload a film scan or backlight photo',
          desc: 'Load a flatbed scan or a smartphone photo taken over a bright white screen or light pad, or test with the built-in 35mm C-41 negative sample.',
        },
        {
          title: 'Remove the C-41 orange mask automatically',
          desc: 'C-41 Film mode normalizes each RGB channel independently across its active histogram range before inverting, cancelling the orange base cast.',
        },
        {
          title: 'Fine-tune color balance and export',
          desc: 'Adjust Temperature, Tint, Brightness, Contrast, and Saturation against the split preview, then export a clean PNG or high-quality JPG.',
        },
      ],
      featuresTitle: 'Darkroom-grade conversion without desktop software',
      features: [
        {
          title: 'Per-channel histogram normalization',
          desc: 'Simple RGB inversion leaves color negatives heavily cyan. Independent R, G, B percentile clipping neutralizes the orange film base automatically.',
        },
        {
          title: 'Dedicated C-41 and B&W negative presets',
          desc: 'Switch cleanly between color C-41 negative emulsions and monochrome silver-gelatin B&W negatives with photographic gamma recovery.',
        },
        {
          title: 'Real-time temperature & tint calibration',
          desc: 'Dial out tungsten or LED backlight casts with fine Warm/Cool temperature and Green/Magenta tint sliders.',
        },
      ],
      faqTitle: 'Film negative conversion FAQ',
      faqs: [
        {
          q: 'Why does a normal image inverter make film negatives look blue?',
          a: 'Color C-41 negatives have an intentional orange base mask built into the film stock. Mathematically inverting orange produces a strong cyan-blue cast unless each RGB channel is normalized separately first.',
        },
        {
          q: 'Should I crop out the film border before converting?',
          a: 'Yes, cropping tightly to the frame gives the auto-levels histogram cleaner shadow and highlight bounds, though our percentile clipping already ignores small sprocket edges.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Color Code Inverter — HEX, RGB, HSL & OKLCH',
      metaDescription: 'Invert HEX, RGB, HSL, or OKLCH colors instantly. Compare RGB inverse (255 - C), OKLCH dark-mode lightness inverse, and 180° hue complements.',
      h1: 'Color code inverter',
      subtitle: 'Enter any HEX, RGB, HSL, or OKLCH value to get its RGB inverse, perceptual OKLCH lightness flip, and 180° hue complement with one-click copy.',
      howToTitle: 'Three ways to invert a color code',
      steps: [
        {
          title: 'Enter or pick any color',
          desc: 'Type a HEX (#1E40FF), RGB (30, 64, 255), HSL, or OKLCH code—or pick visually with the swatch selector.',
        },
        {
          title: 'Compare all three inversion formulas',
          desc: 'Review the exact mathematical RGB inverse, the OKLCH lightness-inverted dark-mode equivalent, and the 180° complementary hue side by side.',
        },
        {
          title: 'Copy tokens or invert a full CSS palette',
          desc: 'Copy HEX, RGB, HSL, or OKLCH snippets directly, or paste a whole block of CSS custom properties into the bulk inverter below.',
        },
      ],
      featuresTitle: 'Choosing the right color inversion model',
      features: [
        {
          title: 'RGB mathematical inverse (255 − C)',
          desc: 'Subtracts each sRGB channel from 255. Produces true photographic negative opposites (for example, #1E40FF becomes #E1BF00).',
        },
        {
          title: 'OKLCH lightness inverse (1 − L)',
          desc: 'Flips perceptual lightness while keeping hue and chroma intact—the cleanest way to derive dark-mode UI tokens from light-mode colors.',
        },
        {
          title: '180° complementary hue',
          desc: 'Rotates hue halfway around the color wheel while maintaining the original luminance and saturation for high-energy visual contrast.',
        },
      ],
      faqTitle: 'Color code inversion FAQ',
      faqs: [
        {
          q: 'What is the difference between RGB inverse and OKLCH lightness inverse?',
          a: 'RGB inverse flips both brightness and hue (dark blue becomes bright yellow). OKLCH lightness inverse flips only lightness while keeping the same hue (dark blue becomes light sky blue), which is ideal for dark themes.',
        },
        {
          q: 'Can I invert multiple HEX codes or CSS variables at once?',
          a: 'Yes. Paste any CSS snippet or list of HEX codes into the bulk palette tool to generate inverted HEX and OKLCH dark-mode tokens immediately.',
        },
      ],
    },
    contrast: {
      metaTitle: 'WCAG Contrast Checker & Auto-Fixer (AA / AAA)',
      metaDescription: 'Check WCAG 2.1 AA and AAA color contrast ratios in real time and auto-adjust foreground colors in OKLCH to reach 4.5:1 or 7:1 while preserving hue.',
      h1: 'WCAG contrast checker',
      subtitle: 'Measure foreground and background luminance ratios against WCAG 2.1 AA/AAA thresholds and auto-fix failing pairs without losing your brand hue.',
      howToTitle: 'How to verify and fix color contrast',
      steps: [
        {
          title: 'Enter foreground and background colors',
          desc: 'Type HEX, RGB, or OKLCH values or use the pickers. Swap or invert the entire pair in one click to test dark mode equivalents.',
        },
        {
          title: 'Check WCAG 2.1 AA & AAA thresholds',
          desc: 'Inspect the exact contrast ratio from 1:1 to 21:1 across Normal Text (4.5:1 / 7:1) and Large Text & UI Components (3:1 / 4.5:1).',
        },
        {
          title: 'Auto-fix in OKLCH with one click',
          desc: 'If a pair fails, click Auto-fix to AA or AAA to compute the closest accessible lightness in OKLCH space while keeping your original hue.',
        },
      ],
      featuresTitle: 'Practical accessibility checks for real interfaces',
      features: [
        {
          title: 'Exact WCAG 2.1 relative luminance math',
          desc: 'Linearizes sRGB channels using the official IEC 61966-2-1 gamma curve before computing (L1 + 0.05) / (L2 + 0.05).',
        },
        {
          title: 'Hue-preserving OKLCH auto-remediation',
          desc: 'Instead of jumping to generic black or white, our binary search adjusts perceptual lightness just far enough to clear 4.5:1 or 7:1.',
        },
        {
          title: 'Live typography & button specimen',
          desc: 'Preview headings, body copy, and interactive buttons simultaneously in your chosen pair before updating your stylesheet.',
        },
      ],
      faqTitle: 'WCAG contrast FAQ',
      faqs: [
        {
          q: 'What contrast ratio does WCAG AA require?',
          a: 'WCAG 2.1 Level AA requires at least 4.5:1 for normal body text and at least 3:1 for large text (18pt / 24px regular or 14pt / 18.67px bold) and interactive UI boundaries.',
        },
        {
          q: 'Does inverting a passing color pair always preserve its contrast?',
          a: 'Usually similar, but not identical! Because sRGB gamma is non-linear (gamma ≈ 2.2), inverting a 4.6:1 pair can sometimes drop below 4.5:1. Always re-check inverted dark-mode pairs here.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Color Blindness Simulator — 8 Vision Profiles Free',
      metaDescription: 'Simulate 8 types of color vision deficiency (Protanopia, Deuteranopia, Tritanopia, Achromatopsia) on your images and UI screenshots locally in the browser.',
      h1: 'Color blindness simulator',
      subtitle: 'Preview photos, charts, and UI designs across 8 scientifically calibrated color vision deficiency profiles using linear-RGB Machado matrices.',
      howToTitle: 'How to test images for color blindness',
      steps: [
        {
          title: 'Upload a UI screen, chart, or photo',
          desc: 'Drop any PNG, JPG, or WebP—or use the built-in status-badge & chart diagnostic target to spot red/green collisions immediately.',
        },
        {
          title: 'Inspect split view or all 8 profiles at once',
          desc: 'Compare Protanopia, Protanomaly, Deuteranopia, Deuteranomaly, Tritanopia, Tritanomaly, and Achromatopsia side by side.',
        },
        {
          title: 'Export simulated PNGs for design reviews',
          desc: 'Download the simulated output directly from your browser to attach to accessibility audits or pull requests.',
        },
      ],
      featuresTitle: 'Scientifically grounded linear-RGB simulation',
      features: [
        {
          title: 'Linearized sRGB matrix transforms',
          desc: 'Every pixel is converted from gamma-encoded sRGB to linear light before applying Machado (2009) cone-response simulation matrices.',
        },
        {
          title: '8-up comparison contact sheet',
          desc: 'Spot ambiguous chart series, error/success states, and low-contrast labels across every major CVD profile in a single glance.',
        },
        {
          title: '100% private local testing',
          desc: 'Audit unreleased dashboards, maps, and packaging designs without sending screenshots to external servers.',
        },
      ],
      faqTitle: 'Color blindness simulation FAQ',
      faqs: [
        {
          q: 'Which type of color blindness is most common?',
          a: 'Red-green color vision deficiencies (Deuteranomaly and Deuteranopia, followed by Protanomaly and Protanopia) affect roughly 1 in 12 men and 1 in 200 women worldwide.',
        },
        {
          q: 'How can I make charts accessible if colors look identical in simulation?',
          a: 'Never rely on hue alone. Combine distinct luminance (light vs dark), patterns or dash styles, direct labels, and icons alongside color.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Privacy & Local-Only Processing — Color Invert',
      metaDescription: 'Color Invert processes all images, film scans, and color palettes 100% locally in your browser using HTML5 Canvas. Zero file uploads, zero tracking cookies.',
      h1: 'Privacy and local-only processing',
      subtitle: 'Every image and color calculation happens inside your browser tab. Your files never leave your device.',
      paragraphs: [
        'Color Invert is built as a static web application. When you drag, select, or paste an image into any tool on this site, your browser reads the file locally into memory using the File API and transforms its pixels via the HTML5 Canvas 2D API.',
        'At no point are your images, film scans, screenshots, or color palettes transmitted over the network to any server, cloud bucket, or third-party API. You can verify this yourself by opening your browser DevTools Network tab while inverting an image or exporting a batch ZIP.',
        'Only your optional visual theme preference (light table vs darkroom mode) is stored locally in your browser via localStorage. No advertising trackers, no account logins, and no server-side image retention exist on this platform.',
      ],
    },
  },
};
