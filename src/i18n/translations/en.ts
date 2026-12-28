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
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG. Processed locally.',
    samplesLabel: 'Try sample:',
    samplePhoto: 'Macaw Photo',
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
    batchLimitNote: 'Supports PNG, JPG, WebP, AVIF, GIF, BMP with zero server upload.',
    batchDownloadZip: 'Download all as ZIP',
    batchClear: 'Clear queue',
    batchTogglePreview: 'Original / Inverted',
    colorInputLabel: 'Enter HEX, RGB, HSL, or OKLCH color',
    colorRandomBtn: 'Random color',
    colorOriginal: 'Original color',
    colorRgbInverse: 'RGB mathematical inverse',
    colorRgbSub: '255 - R, 255 - G, 255 - B',
    colorOklchInverse: 'OKLCH lightness inverse',
    colorOklchSub: 'Flips perceptual L to 1 - L, keeps hue',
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
      metaTitle: 'Invert Image Colors Online | Free Private Color Inverter',
      metaDescription: 'Invert image colors, convert film negatives, or flip screenshots into dark mode instantly in your browser. 100% local HTML5 Canvas processing with zero uploads.',
      h1: 'Invert image colors online',
      subtitle: 'Flip photos, screenshots, transparent PNGs, and 35mm film negatives right in your browser. Zero uploads. Zero watermarks.',
      howToTitle: 'How to invert image colors in three steps',
      steps: [
        {
          title: 'Load or paste any image',
          desc: 'Drop a PNG, JPG, WebP, AVIF, GIF, BMP, or SVG here, hit Ctrl+V from your clipboard, or click a sample below.',
        },
        {
          title: 'Pick your inversion method',
          desc: 'Choose Full RGB negative (255 - C), Hue-Preserving dark mode, Grayscale, C-41 Film, or one of the creative darkroom modes.',
        },
        {
          title: 'Inspect and export',
          desc: 'Slide the split curtain or sweep the X-Ray lens, then save PNG, JPG, WebP, or a Before/After split card.',
        },
      ],
      featuresTitle: 'Built for accurate color math and total privacy',
      features: [
        {
          title: 'Zero server uploads',
          desc: 'Every pixel runs inside your browser tab via HTML5 Canvas. Private scans, client mocks, and unreleased UI never touch a server.',
        },
        {
          title: 'Hue-preserving dark mode',
          desc: 'Standard RGB inversion turns blue links orange. Hue-Preserving flips lightness only, so brand colors stay recognizable.',
        },
        {
          title: 'Full channel & alpha control',
          desc: 'Toggle R, G, or B individually, dial inversion strength from 0% to 100%, run auto-contrast, and keep transparent PNG edges clean.',
        },
      ],
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          q: 'How does online image color inversion work?',
          a: 'In Full RGB mode, every pixel channel is subtracted from 255 (R\' = 255 - R, G\' = 255 - G, B\' = 255 - B). White becomes black, blue becomes yellow, and red flips to cyan. Hue-Preserving mode works differently: it converts pixels to HSL, mirrors lightness (L\' = 1 - L), and keeps the original hue intact.',
        },
        {
          q: 'Are my photos uploaded to a server?',
          a: 'Never. Everything executes locally in JavaScript and HTML5 Canvas, and the page keeps working even if you turn off Wi-Fi.',
        },
        {
          q: 'Does inverting a PNG keep its transparent background?',
          a: 'Yes. Preserve Alpha is on by default so transparent pixels stay clear in PNG and WebP exports.',
        },
        {
          q: 'Which mode works best for white screenshots or documents?',
          a: 'Pick Hue-Preserving for colored dashboards and charts so status badges keep their meaning. For black-and-white scans, sheet music, or blueprints, Grayscale Negative gives cleaner results.',
        },
      ],
    },
    batch: {
      metaTitle: 'Batch Image Color Inverter | Invert up to 50 Images Free',
      metaDescription: 'Invert colors on up to 50 PNG, JPG, or WebP images at once in your browser and download everything as a single ZIP file. 100% private local processing.',
      h1: 'Batch image color inverter',
      subtitle: 'Invert up to 50 photos, scans, or icons in one pass and download the whole batch as a ZIP archive.',
      howToTitle: 'How batch color inversion works',
      steps: [
        {
          title: 'Drop up to 50 files',
          desc: 'Select PNG, JPG, WebP, AVIF, or BMP files together. Thumbnails render right away.',
        },
        {
          title: 'Set global inversion rules',
          desc: 'Pick Full RGB, Hue-Preserving, Grayscale, or C-41 Film, set strength, and choose PNG, JPG, or WebP output.',
        },
        {
          title: 'Save one file or a full ZIP',
          desc: 'Spot-check any thumbnail before/after, download single items, or pack the whole queue into a local ZIP archive in milliseconds.',
        },
      ],
      featuresTitle: 'Why batch invert locally in the browser',
      features: [
        {
          title: 'No upload bottlenecks',
          desc: 'Because nothing crosses the network, inverting dozens of scans runs at full CPU speed with zero server queue.',
        },
        {
          title: 'Instant local ZIP packaging',
          desc: 'Files pack straight into a clean UTF-8 ZIP in browser memory with neat -inverted filenames.',
        },
        {
          title: 'Uniform output across every file',
          desc: 'Apply identical mode, alpha handling, and quality to entire icon sets, lecture decks, or scanned film rolls.',
        },
      ],
      faqTitle: 'Batch inversion FAQ',
      faqs: [
        {
          q: 'How many images can I invert at once?',
          a: 'Up to 50 files per batch. If you are working with huge 4K camera rolls, batches of 20 to 30 keep browser memory snappy.',
        },
        {
          q: 'Does building the ZIP require an internet connection?',
          a: 'No. The ZIP container is written locally in RAM.',
        },
      ],
    },
    film: {
      metaTitle: 'Film Negative to Positive Converter | C-41 Online',
      metaDescription: 'Convert scanned 35mm and medium-format C-41 or B&W film negatives to accurate positives in your browser with automatic orange mask removal.',
      h1: 'Film negative converter',
      subtitle: 'Turn 35mm and medium-format color or B&W film scans into balanced positives with automatic C-41 orange mask removal.',
      howToTitle: 'How to convert film negatives to positives',
      steps: [
        {
          title: 'Load a film scan or backlight shot',
          desc: 'Drop a flatbed scan, a phone shot taken over a bright light pad, or test our built-in 35mm C-41 negative.',
        },
        {
          title: 'Cancel the C-41 orange mask',
          desc: 'C-41 mode normalizes Red, Green, and Blue independently across their active histogram bounds before inverting, wiping out the cyan color cast.',
        },
        {
          title: 'Trim balance and save',
          desc: 'Nudge Temperature, Tint, Contrast, and Saturation on the live split preview, then export PNG or JPG.',
        },
      ],
      featuresTitle: 'Darkroom-grade conversion without desktop software',
      features: [
        {
          title: 'Per-channel histogram stretch',
          desc: 'Naive RGB inversion floods color negatives with cyan. Independent R, G, and B percentile clipping removes the orange base automatically.',
        },
        {
          title: 'Dedicated C-41 and B&W presets',
          desc: 'Jump between color negative emulsions and monochrome silver-gelatin film with photographic gamma recovery.',
        },
        {
          title: 'Temperature and tint trim',
          desc: 'Compensate for warm tungsten bulbs or cool LED light pads in seconds.',
        },
      ],
      faqTitle: 'Film negative conversion FAQ',
      faqs: [
        {
          q: 'Why does a normal image inverter turn color film blue?',
          a: 'C-41 film stock has a deep orange masking base built into it. Invert orange directly and you get cyan-blue unless each RGB channel is stretched separately first.',
        },
        {
          q: 'Should I crop out the film border before converting?',
          a: 'Tight framing always helps auto-levels find cleaner shadow and highlight limits, though our percentile clipping ignores small sprocket borders already.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Color Code Inverter | HEX, RGB, HSL & OKLCH',
      metaDescription: 'Invert HEX, RGB, HSL, or OKLCH colors instantly. Compare RGB inverse (255 - C), OKLCH dark-mode lightness inverse, and 180° hue complements.',
      h1: 'Color code inverter',
      subtitle: 'Paste any HEX, RGB, HSL, or OKLCH color to compare its RGB negative, OKLCH dark-mode flip, and 180° complement side by side.',
      howToTitle: 'Three ways to invert a color code',
      steps: [
        {
          title: 'Type or pick a color',
          desc: 'Enter HEX (#1E40FF), RGB, HSL, or OKLCH, or click the swatch picker.',
        },
        {
          title: 'Compare all three formulas',
          desc: 'Inspect the mathematical RGB negative, the OKLCH dark-mode lightness flip, and the 180° hue complement at once.',
        },
        {
          title: 'Copy tokens or invert a full CSS block',
          desc: 'Click any format to copy, or paste a whole list of CSS custom properties into the bulk palette inverter below.',
        },
      ],
      featuresTitle: 'Choosing the right color inversion model',
      features: [
        {
          title: 'RGB mathematical inverse (255 - C)',
          desc: 'Subtracts each sRGB channel from 255. Pure photographic negative math (#1E40FF flips to #E1BF00).',
        },
        {
          title: 'OKLCH lightness inverse (1 - L)',
          desc: 'Flips perceived brightness while keeping hue steady. Ideal for deriving dark-mode tokens from a light palette.',
        },
        {
          title: '180° complementary hue',
          desc: 'Spins hue halfway around the wheel without changing lightness, giving high-energy accent pairs.',
        },
      ],
      faqTitle: 'Color code inversion FAQ',
      faqs: [
        {
          q: 'How does RGB inverse differ from OKLCH lightness inverse?',
          a: 'RGB inverse flips brightness and hue together, so dark blue turns bright yellow. OKLCH flips only lightness, turning dark blue into light sky blue so dark themes stay on brand.',
        },
        {
          q: 'Can I invert a whole list of CSS variables at once?',
          a: 'Yes. Drop your CSS block or list of HEX codes into the bulk palette box below.',
        },
      ],
    },
    contrast: {
      metaTitle: 'WCAG Contrast Checker & Auto-Fixer (AA / AAA)',
      metaDescription: 'Check WCAG 2.1 AA and AAA color contrast ratios in real time and auto-adjust foreground colors in OKLCH to reach 4.5:1 or 7:1 while preserving hue.',
      h1: 'WCAG contrast checker',
      subtitle: 'Test foreground and background luminance against WCAG 2.1 AA and AAA rules, and fix failing pairs in OKLCH without losing your brand hue.',
      howToTitle: 'How to verify and fix color contrast',
      steps: [
        {
          title: 'Pick foreground and background colors',
          desc: 'Type HEX, RGB, or OKLCH values. Swap or invert the whole pair in one click to audit dark mode.',
        },
        {
          title: 'Read exact WCAG 2.1 ratios',
          desc: 'Check live ratios from 1:1 to 21:1 across Normal Text (4.5:1 / 7:1) and Large Text or UI controls (3:1 / 4.5:1).',
        },
        {
          title: 'Auto-fix in OKLCH',
          desc: 'Click Auto-fix to AA or AAA to find the nearest passing lightness while keeping your hue intact.',
        },
      ],
      featuresTitle: 'Practical accessibility checks for real interfaces',
      features: [
        {
          title: 'Official WCAG 2.1 luminance math',
          desc: 'Linearizes sRGB channels using the IEC 61966-2-1 transfer curve before calculating (L1 + 0.05) / (L2 + 0.05).',
        },
        {
          title: 'Hue-preserving OKLCH auto-fix',
          desc: 'Instead of forcing plain black or white, binary search nudges OKLCH lightness just enough to pass 4.5:1 or 7:1.',
        },
        {
          title: 'Live typography & button preview',
          desc: 'Test real headings, body copy, and interactive buttons before touching your CSS.',
        },
      ],
      faqTitle: 'WCAG contrast FAQ',
      faqs: [
        {
          q: 'What ratio does WCAG AA require?',
          a: 'At least 4.5:1 for normal body text, and 3:1 for large text (24px regular or 18.67px bold) and interactive borders.',
        },
        {
          q: 'Does inverting a passing pair always keep the same ratio?',
          a: 'Not always. Because sRGB gamma is non-linear (~2.2), flipping a 4.6:1 light pair can dip below 4.5:1 in dark mode. Always re-check inverted themes.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Color Blindness Simulator | 8 Vision Profiles Free',
      metaDescription: 'Simulate 8 types of color vision deficiency (Protanopia, Deuteranopia, Tritanopia, Achromatopsia) on your images and UI screenshots locally in the browser.',
      h1: 'Color blindness simulator',
      subtitle: 'Audit photos, charts, and UI screens across 8 calibrated color vision profiles using Machado (2009) linear-RGB matrices.',
      howToTitle: 'How to test images for color blindness',
      steps: [
        {
          title: 'Drop a UI screen, chart, or photo',
          desc: 'Load any PNG, JPG, or WebP, or inspect our colorful flat-lay sample right away.',
        },
        {
          title: 'Switch profiles or view all 8 at once',
          desc: 'Check Protanopia, Protanomaly, Deuteranopia, Deuteranomaly, Tritanopia, Tritanomaly, and Achromatopsia with adjustable severity.',
        },
        {
          title: 'Export simulated PNGs',
          desc: 'Save any simulated frame for design reviews or accessibility tickets.',
        },
      ],
      featuresTitle: 'Scientifically grounded linear-RGB simulation',
      features: [
        {
          title: 'Linearized sRGB matrix math',
          desc: 'Pixels convert to linear light before applying Machado (2009) cone-response matrices, preventing gamma distortion.',
        },
        {
          title: '8-up comparison sheet',
          desc: 'Catch colliding red/green chart lines and muddy status badges across all major profiles in one glance.',
        },
        {
          title: '100% local testing',
          desc: 'Audit unreleased products, maps, and packaging without uploading screenshots anywhere.',
        },
      ],
      faqTitle: 'Color blindness simulation FAQ',
      faqs: [
        {
          q: 'Which form of color blindness is most common?',
          a: 'Red-green deficiencies (Deuteranomaly and Deuteranopia, followed by Protanomaly and Protanopia). Together they affect roughly 1 in 12 men and 1 in 200 women.',
        },
        {
          q: 'How do I fix charts where two series look identical?',
          a: 'Never rely on hue alone. Separate series by brightness, add dash styles or shapes, and pair badges with icons or direct text.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Privacy & Local-Only Processing | Color Invert',
      metaDescription: 'Color Invert processes all images, film scans, and color palettes 100% locally in your browser using HTML5 Canvas. Zero file uploads, zero tracking cookies.',
      h1: 'Privacy and local-only processing',
      subtitle: 'Every image and color calculation runs inside your browser tab. Your files stay on your device.',
      paragraphs: [
        'Color Invert is a static web app. Drop, select, or paste an image and your browser reads it directly into memory with the File API, then transforms pixels through HTML5 Canvas 2D.',
        'Nothing is uploaded. No server, no cloud bucket, no third-party API ever sees your photos, film scans, screenshots, or palettes. Open your DevTools Network tab while inverting a photo or building a batch ZIP and watch zero outbound requests fire.',
        'We store only one optional preference locally in localStorage: your light or darkroom theme toggle. No ad trackers, no accounts, no retention.',
      ],
    },
  },
};
