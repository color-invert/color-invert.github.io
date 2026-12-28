import type { InvertMode } from '../lib/image-engine';
import type { SampleKind } from '../lib/samples';
import type { FaqEntry, StepEntry } from '../i18n/types';

export interface FormatPageSpec {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  defaultMode: InvertMode;
  defaultExport: 'image/png' | 'image/jpeg' | 'image/webp';
  defaultSample: SampleKind;
  preserveAlphaDefault: boolean;
  introHeading: string;
  introParagraphs: string[];
  comparisonHeading: string;
  comparisonRows: Array<{ label: string; value: string; note: string }>;
  steps: [StepEntry, StepEntry, StepEntry];
  faqs: FaqEntry[];
}

export const FORMAT_PAGES: FormatPageSpec[] = [
  {
    slug: 'invert-png',
    navLabel: 'Invert PNG',
    metaTitle: 'Invert PNG Colors Online — Keep Transparent Background Free',
    metaDescription: 'Invert PNG colors locally in your browser while preserving full 8-bit alpha transparency. Instant lossless PNG export with zero server uploads.',
    h1: 'Invert PNG colors online',
    subtitle: 'Flip PNG icons, UI assets, diagrams, and transparent graphics while keeping every transparent pixel untouched.',
    defaultMode: 'rgb',
    defaultExport: 'image/png',
    defaultSample: 'diagram',
    preserveAlphaDefault: true,
    introHeading: 'Why alpha-safe PNG inversion matters',
    introParagraphs: [
      'Standard image editors often flatten PNG transparency onto a solid white canvas before inverting, which turns transparent backgrounds pitch black. Color Invert operates directly on raw RGBA ImageData arrays and leaves the alpha channel untouched by default.',
      'This makes it reliable for converting light-mode SVG-exported PNG icons, logos, stamps, signatures, and technical diagrams into crisp dark-mode assets without jagged halos or semi-transparent edge artifacts.',
    ],
    comparisonHeading: 'PNG inversion technical specifications',
    comparisonRows: [
      { label: 'Alpha channel handling', value: '8-bit RGBA preserved', note: 'Anti-aliased semi-transparent edges stay clean' },
      { label: 'Compression', value: 'Lossless PNG', note: 'No JPEG ringing around sharp lines or text' },
      { label: 'Recommended mode for colored UI PNGs', value: 'Hue-Preserving', note: 'Flips lightness without distorting brand hues' },
      { label: 'Recommended mode for icons & line art', value: 'Full RGB or Grayscale', note: 'Clean #000000 to #FFFFFF polarity flip' },
    ],
    steps: [
      { title: 'Drop your transparent PNG', desc: 'Load any PNG from disk or paste directly from Figma, Sketch, or your clipboard.' },
      { title: 'Confirm Preserve Alpha is checked', desc: 'Transparent regions remain visible over the optical checkerboard so you can verify clean edges.' },
      { title: 'Export lossless PNG', desc: 'Download a crisp RGBA PNG ready for dark themes, slides, or print.' },
    ],
    faqs: [
      {
        q: 'Will semi-transparent drop shadows and anti-aliased edges break when I invert a PNG?',
        a: 'No. Because only the R, G, and B channels are inverted while alpha stays intact, anti-aliased pixels blend cleanly on dark or colored backgrounds.',
      },
      {
        q: 'Can I invert a black logo PNG to white in one click?',
        a: 'Yes. Drop the black transparent PNG onto the workbench with Full RGB mode and Preserve Alpha enabled—black becomes pure white while the background stays transparent.',
      },
    ],
  },
  {
    slug: 'invert-jpg',
    navLabel: 'Invert JPG',
    metaTitle: 'Invert JPG / JPEG Photos Online — Fast Local Color Inverter',
    metaDescription: 'Invert JPG and JPEG photo colors directly in your browser with split comparison, brightness/contrast tuning, and adjustable JPEG export quality.',
    h1: 'Invert JPG photo colors online',
    subtitle: 'Create instant photo negatives or reverse dark scans from JPEG files with adjustable export quality and zero uploads.',
    defaultMode: 'rgb',
    defaultExport: 'image/jpeg',
    defaultSample: 'photo',
    preserveAlphaDefault: false,
    introHeading: 'Getting clean results when inverting JPEG photos',
    introParagraphs: [
      'JPEG uses 8x8 block chroma subsampling to compress photographs. When you invert a heavily compressed JPG, subtle shadow compression blocks suddenly move into bright highlights where human eyes notice them more easily.',
      'Use our built-in Quality slider at 92%–95% (or switch export to lossless PNG/WebP) and fine-tune Contrast and Auto-Contrast on the split preview to keep tonal transitions smooth.',
    ],
    comparisonHeading: 'JPEG inversion export options',
    comparisonRows: [
      { label: 'Default output', value: 'JPG (92% quality)', note: 'Compact file size with minimal re-compression loss' },
      { label: 'Color depth', value: '24-bit sRGB', note: 'Full per-channel 255 − R/G/B or Hue-Preserving math' },
      { label: 'Metadata & privacy', value: 'EXIF stripped on export', note: 'Canvas re-encoding removes GPS and camera EXIF automatically' },
      { label: 'Best alternative for repeated edits', value: 'Lossless PNG or WebP', note: 'Avoids generational JPEG artifacts' },
    ],
    steps: [
      { title: 'Open any JPG or JPEG photo', desc: 'Drag from desktop or phone gallery; high-resolution photos run locally at native pixel dimensions.' },
      { title: 'Tune inversion strength & contrast', desc: 'Keep 100% for a classic photo negative or dial in brightness and saturation in real time.' },
      { title: 'Save as clean JPG or PNG', desc: 'Pick your target quality and download instantly without watermarks.' },
    ],
    faqs: [
      {
        q: 'Does inverting a JPG remove EXIF location metadata?',
        a: 'Yes. Exporting through HTML5 Canvas generates fresh pixel data without copying private GPS or camera EXIF tags.',
      },
      {
        q: 'Why does a JPEG sometimes look noisier after inversion?',
        a: 'Dark compression artifacts become bright when inverted. Using Auto-Contrast or exporting as PNG prevents adding second-generation JPEG artifacts.',
      },
    ],
  },
  {
    slug: 'invert-webp',
    navLabel: 'Invert WebP',
    metaTitle: 'Invert WebP Image Colors Online — Lossy & Transparent WebP',
    metaDescription: 'Invert WebP images online in your browser while preserving transparency and compact WebP compression. Convert inverted WebP to PNG or JPG too.',
    h1: 'Invert WebP images online',
    subtitle: 'Invert modern WebP graphics and photos with alpha transparency support and native WebP re-encoding right in your browser.',
    defaultMode: 'rgb',
    defaultExport: 'image/webp',
    defaultSample: 'photo',
    preserveAlphaDefault: true,
    introHeading: 'Native WebP decoding and export without format detours',
    introParagraphs: [
      'Many older online image inverters reject WebP files or force you to convert them to PNG first. Because Color Invert runs natively on modern browser codecs and HTML5 Canvas, it opens both lossy and transparent WebP files directly.',
      'You can export straight back to compact WebP (often 30%–50% smaller than equivalent PNGs) or switch formats to PNG/JPG in a single dropdown.',
    ],
    comparisonHeading: 'WebP inversion capabilities',
    comparisonRows: [
      { label: 'Transparency support', value: 'Full RGBA alpha', note: 'Supported in both WebP input and WebP output' },
      { label: 'Typical file size vs PNG', value: '30%–50% smaller', note: 'Ideal for dark-mode web assets and Core Web Vitals' },
      { label: 'Format conversion', value: 'WebP → WebP, PNG, or JPG', note: 'Switch output format without reloading the file' },
    ],
    steps: [
      { title: 'Drop a WebP image', desc: 'Works with transparent WebP UI icons as well as photographic WebP files.' },
      { title: 'Select RGB or Hue-Preserving mode', desc: 'Preview the split curtain before committing to export.' },
      { title: 'Export as WebP or PNG', desc: 'Adjust the quality slider and save immediately.' },
    ],
    faqs: [
      {
        q: 'Does exporting an inverted WebP keep transparency?',
        a: 'Yes. Modern Chromium, Firefox, and Safari Canvas encoders preserve the alpha channel in WebP exports when Preserve Alpha is enabled.',
      },
      {
        q: 'Can I convert a WebP to an inverted PNG?',
        a: 'Yes—simply switch the Export Format selector from WebP to PNG before clicking Download.',
      },
    ],
  },
  {
    slug: 'invert-photo',
    navLabel: 'Invert Photo',
    metaTitle: 'Invert Photo Colors Online — Instant Photo Negative Effect',
    metaDescription: 'Turn any photograph into a high-resolution negative or creative inverse color print directly in your browser. Adjust strength, channels, and contrast live.',
    h1: 'Invert photo colors online',
    subtitle: 'Create crisp photographic negatives, reverse creative lighting studies, or isolate individual Red, Green, and Blue color channels locally.',
    defaultMode: 'rgb',
    defaultExport: 'image/png',
    defaultSample: 'photo',
    preserveAlphaDefault: true,
    introHeading: 'Creative and analytical photo inversion',
    introParagraphs: [
      'Inverting a photograph flips bright skies into deep obsidian, turns warm sunlit skin and sunsets into cool electric cyan, and reveals hidden tonal distribution across highlights and shadows.',
      'Beyond full 100% negatives, toggling individual R, G, or B channels or blending inversion strength between 30% and 70% creates solarized Sabattier-style darkroom effects without complex curve editors.',
    ],
    comparisonHeading: 'Photo inversion modes compared',
    comparisonRows: [
      { label: 'Full RGB Negative (100%)', value: '255 − R, G, B', note: 'True photographic negative complement across all hues' },
      { label: 'Partial Strength (40%–75%)', value: 'Linear blend', note: 'Muted matte solarization and editorial poster look' },
      { label: 'Single-Channel Flip', value: 'Invert R, G, or B only', note: 'Infrared-like duotone color shifts' },
      { label: 'Grayscale Negative', value: '255 − Luminance', note: 'High-drama monochrome silver-gelatin negative' },
    ],
    steps: [
      { title: 'Load your photo', desc: 'Drop any full-resolution camera or phone photo—processing stays 100% local.' },
      { title: 'Explore modes and channels', desc: 'Try Full RGB, toggle individual channels, or dial Contrast and Saturation.' },
      { title: 'Download full resolution', desc: 'Export at original dimensions with zero compression watermarks.' },
    ],
    faqs: [
      {
        q: 'Does Color Invert shrink or downscale high-resolution photos?',
        a: 'No. Your exported file preserves the exact original pixel width and height of the photo you loaded.',
      },
      {
        q: 'What if I am inverting an actual scanned 35mm film negative?',
        a: 'Use our dedicated Film Negative Converter (or switch to C-41 Film mode here) so the orange film base mask is neutralized automatically.',
      },
    ],
  },
  {
    slug: 'invert-screenshot-dark-mode',
    navLabel: 'Dark Mode Screenshots',
    metaTitle: 'Invert Screenshots & Documents to Dark Mode — Hue-Preserving',
    metaDescription: 'Convert blinding white screenshots, lecture slides, charts, and PDF page captures into comfortable dark mode while preserving brand and chart colors.',
    h1: 'Invert screenshots to dark mode',
    subtitle: 'Turn white dashboards, slides, and documentation captures into clean dark mode without turning blue links orange or green charts pink.',
    defaultMode: 'hue-preserve',
    defaultExport: 'image/png',
    defaultSample: 'ui',
    preserveAlphaDefault: true,
    introHeading: 'Why Hue-Preserving inversion beats classic RGB for screenshots',
    introParagraphs: [
      'If you apply naive RGB inversion (255 − C) to a light-mode dashboard or slide deck, white backgrounds become dark—but blue brand buttons turn harsh orange, green success badges turn magenta, and red alerts turn cyan.',
      'Our Hue-Preserving mode converts every pixel to HSL, mirrors only Lightness (L′ = 1 − L), and leaves Hue intact. White panels turn sleek dark slate while blue, green, and red UI accents remain instantly recognizable.',
    ],
    comparisonHeading: 'RGB vs Hue-Preserving on UI screenshots',
    comparisonRows: [
      { label: 'White page background (#FFFFFF)', value: 'RGB: #000000 | Hue-Preserving: #000000', note: 'Both invert bright surfaces cleanly' },
      { label: 'Cobalt blue button (#1E40FF)', value: 'RGB: #E1BF00 (Yellow) | Hue-Preserving: #4D6BFF (Blue)', note: 'Hue-Preserving keeps brand identity' },
      { label: 'Green chart series (#16A34A)', value: 'RGB: #E95CB5 (Pink) | Hue-Preserving: #5CE890 (Green)', note: 'Status meanings stay accurate' },
      { label: 'Red error alert (#DC2626)', value: 'RGB: #23D9D9 (Cyan) | Hue-Preserving: #E85959 (Red)', note: 'Alerts still read as alerts' },
    ],
    steps: [
      { title: 'Paste your screenshot with Ctrl+V', desc: 'Take a screenshot on Windows, macOS, or Linux and press Ctrl+V directly anywhere on this page.' },
      { title: 'Use Hue-Preserving mode (pre-selected)', desc: 'Backgrounds turn dark automatically while charts, code highlights, and buttons keep their hues.' },
      { title: 'Copy back to clipboard or save PNG', desc: 'Click Copy Image to paste straight into Notion, Slack, Obsidian, or dark slide decks.' },
    ],
    faqs: [
      {
        q: 'Can I paste screenshots directly without saving them as files first?',
        a: 'Yes. Press Ctrl+V (or Cmd+V on macOS) anywhere on the page and the image loads straight from your clipboard.',
      },
      {
        q: 'How do I make the inverted dark background slightly softer than pure black?',
        a: 'Set Inversion Strength to 88%–94% or nudge Brightness slightly to +6 to turn pure black into a comfortable charcoal dark mode.',
      },
    ],
  },
  {
    slug: 'invert-black-and-white',
    navLabel: 'Black & White Invert',
    metaTitle: 'Invert Black and White Images — Stencils & Line Art',
    metaDescription: 'Invert black and white images, line art, blueprints, sheet music, and scanned text documents into crisp grayscale negatives locally in your browser.',
    h1: 'Invert black and white images',
    subtitle: 'Flip white backgrounds to black (or black blueprints to printable white pages) with clean luminance grayscale inversion and auto-contrast.',
    defaultMode: 'grayscale',
    defaultExport: 'image/png',
    defaultSample: 'diagram',
    preserveAlphaDefault: true,
    introHeading: 'Clean monochrome inversion for print, laser cutting, and study',
    introParagraphs: [
      'Black-and-white scans, chalkboard photos, dark terminal printouts, stencils, and architectural blueprints often have slight yellowing or uneven lighting. Grayscale Negative mode computes perceptual Rec. 709 luminance (0.2126R + 0.7152G + 0.0722B) before inverting, stripping away unwanted color cast completely.',
      'Combine Grayscale mode with Auto-Contrast and a modest Contrast boost to turn dark chalkboard notes into crisp black-on-white printable sheets that save printer ink.',
    ],
    comparisonHeading: 'Common black-and-white inversion workflows',
    comparisonRows: [
      { label: 'Dark slides / chalkboard → Print', value: 'Grayscale + Auto-Contrast', note: 'Saves up to 90% black ink when printing' },
      { label: 'White sheet music / notes → Tablet', value: 'Grayscale (Strength 92%)', note: 'Reduces glare on OLED screens in dim rooms' },
      { label: 'Vinyl / laser stencil masks', value: 'Grayscale + High Contrast (+40)', note: 'Sharp binary cut masks with clean edges' },
      { label: 'X-ray & optical diagrams', value: 'Grayscale (100%)', note: 'Reverses tonal polarity for detail inspection' },
    ],
    steps: [
      { title: 'Load a scan, diagram, or stencil', desc: 'Drop any monochrome or tinted scan onto the light table.' },
      { title: 'Toggle Auto-Contrast if the background is gray', desc: 'Stretches the black and white points cleanly to remove scanner haze.' },
      { title: 'Export crisp PNG', desc: 'Download a sharp, color-cast-free monochrome PNG ready for printing or tablets.' },
    ],
    faqs: [
      {
        q: 'How can I save printer ink on dark-background lecture slides?',
        a: 'Load the slide here (or up to 50 slides in Batch Invert), choose Grayscale or Hue-Preserving mode, enable Auto-Contrast, and print clean dark text on white paper.',
      },
      {
        q: 'Why does Grayscale Negative look cleaner than Full RGB on scanned paper?',
        a: 'Yellowed paper turns distracting blue under RGB inversion. Grayscale Negative converts to neutral luminance first so paper becomes pure neutral black or white.',
      },
    ],
  },
];

export function getFormatPage(slug: string): FormatPageSpec | undefined {
  return FORMAT_PAGES.find((p) => p.slug === slug);
}
