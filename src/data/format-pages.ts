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
    metaTitle: 'Invert PNG Colors Online | Keep Transparent Background',
    metaDescription: 'Invert PNG colors locally in your browser while preserving full 8-bit alpha transparency. Instant lossless PNG export with zero server uploads.',
    h1: 'Invert PNG colors online',
    subtitle: 'Flip PNG icons, UI assets, signatures, and diagrams while every transparent pixel stays untouched.',
    defaultMode: 'rgb',
    defaultExport: 'image/png',
    defaultSample: 'diagram',
    preserveAlphaDefault: true,
    introHeading: 'Why alpha-safe PNG inversion matters',
    introParagraphs: [
      'Most quick editors flatten transparent PNGs onto a white canvas before inverting. That turns clear backgrounds into solid black boxes.',
      'Color Invert modifies raw RGBA ImageData directly and leaves the alpha channel locked by default. Semi-transparent drop shadows, anti-aliased text, and clean edges stay smooth when you place the asset on a dark slide or header.',
      'Drop in black logos, hand-drawn signatures, or exported Figma icons and flip them to crisp white in seconds.',
    ],
    comparisonHeading: 'PNG inversion technical specifications',
    comparisonRows: [
      { label: 'Alpha channel handling', value: '8-bit RGBA preserved', note: 'Anti-aliased edges stay clean' },
      { label: 'Compression', value: 'Lossless PNG', note: 'Zero JPEG ringing around sharp lines' },
      { label: 'Best mode for colored UI PNGs', value: 'Hue-Preserving', note: 'Flips lightness without breaking brand hues' },
      { label: 'Best mode for icons & line art', value: 'Full RGB or Grayscale', note: 'Clean #000000 to #FFFFFF flip' },
    ],
    steps: [
      { title: 'Drop your transparent PNG', desc: 'Load from disk or paste straight from Figma with Ctrl+V.' },
      { title: 'Check Preserve Alpha', desc: 'Transparent regions show over the checkerboard so you can verify edge quality before exporting.' },
      { title: 'Export lossless PNG', desc: 'Download a crisp RGBA PNG.' },
    ],
    faqs: [
      {
        q: 'Will semi-transparent drop shadows break when I invert a PNG?',
        a: 'No. Only R, G, and B change while alpha stays untouched, so feathered edges blend smoothly on any background.',
      },
      {
        q: 'Can I turn a black logo PNG into pure white in one click?',
        a: 'Yes. Keep Full RGB mode and Preserve Alpha enabled. Black pixels flip to #FFFFFF while transparent space stays clear.',
      },
    ],
  },
  {
    slug: 'invert-jpg',
    navLabel: 'Invert JPG',
    metaTitle: 'Invert JPG / JPEG Photos Online | Fast Local Inverter',
    metaDescription: 'Invert JPG and JPEG photo colors directly in your browser with split comparison, brightness/contrast tuning, and adjustable JPEG export quality.',
    h1: 'Invert JPG photo colors online',
    subtitle: 'Create instant photo negatives or reverse dark scans from JPEG files with adjustable export quality.',
    defaultMode: 'rgb',
    defaultExport: 'image/jpeg',
    defaultSample: 'photo',
    preserveAlphaDefault: false,
    introHeading: 'Getting clean results from compressed JPEG photos',
    introParagraphs: [
      'JPEG compression hides tiny 8x8 macroblocks inside dark shadows where our eyes barely notice them. Flip that photo into a negative, and those shadowed blocks jump into bright highlights.',
      'To keep gradients smooth, leave the Quality slider around 92% to 95%, or switch output to lossless PNG or WebP if you plan to edit the file again. A slight touch of Contrast or Auto-Contrast on the split preview cleans up washed-out midtones fast.',
    ],
    comparisonHeading: 'JPEG inversion export options',
    comparisonRows: [
      { label: 'Default output', value: 'JPG (92% quality)', note: 'Compact size with minimal generational loss' },
      { label: 'Color depth', value: '24-bit sRGB', note: 'Full 255 - R/G/B or Hue-Preserving math' },
      { label: 'Metadata & privacy', value: 'EXIF stripped', note: 'Canvas export removes GPS and camera tags automatically' },
      { label: 'Best choice for further edits', value: 'Lossless PNG or WebP', note: 'Prevents stacked JPEG compression' },
    ],
    steps: [
      { title: 'Open any JPG photo', desc: 'High-resolution camera shots run at native pixel dimensions locally.' },
      { title: 'Dial in contrast and strength', desc: 'Stay at 100% for a true negative, or nudge brightness and saturation live.' },
      { title: 'Save as JPG or PNG', desc: 'Pick your export quality and download with zero watermarks.' },
    ],
    faqs: [
      {
        q: 'Does inverting a JPG strip EXIF location metadata?',
        a: 'Yes. Re-encoding through HTML5 Canvas produces fresh pixels without carrying over GPS coordinates or camera serial tags.',
      },
      {
        q: 'Why can a compressed JPEG look noisier once inverted?',
        a: 'Dark compression blocks become bright highlights after inversion. Switching output to PNG avoids adding a second round of JPEG artifacts.',
      },
    ],
  },
  {
    slug: 'invert-webp',
    navLabel: 'Invert WebP',
    metaTitle: 'Invert WebP Image Colors Online | Lossy & Transparent',
    metaDescription: 'Invert WebP images online in your browser while preserving transparency and compact WebP compression. Convert inverted WebP to PNG or JPG too.',
    h1: 'Invert WebP images online',
    subtitle: 'Invert modern WebP graphics and photos with alpha support and native browser re-encoding.',
    defaultMode: 'rgb',
    defaultExport: 'image/webp',
    defaultSample: 'photo',
    preserveAlphaDefault: true,
    introHeading: 'Native WebP support without format detours',
    introParagraphs: [
      'Plenty of legacy web tools still reject WebP files or force a trip through a separate converter first. Color Invert decodes both lossy and transparent WebP directly through your browser.',
      'Save straight back to compact WebP (usually 30% to 50% smaller than PNG) or flip the format dropdown to PNG or JPG on the fly.',
    ],
    comparisonHeading: 'WebP inversion capabilities',
    comparisonRows: [
      { label: 'Transparency support', value: 'Full RGBA alpha', note: 'Works on both WebP input and WebP output' },
      { label: 'Typical file size vs PNG', value: '30% to 50% smaller', note: 'Great for dark-mode web assets' },
      { label: 'Format conversion', value: 'WebP to WebP, PNG, or JPG', note: 'Switch output format without reloading' },
    ],
    steps: [
      { title: 'Drop a WebP file', desc: 'Works with transparent UI sprites as well as full photos.' },
      { title: 'Pick RGB or Hue-Preserving', desc: 'Check the split divider or X-Ray lens before saving.' },
      { title: 'Export as WebP or PNG', desc: 'Set your quality level and save immediately.' },
    ],
    faqs: [
      {
        q: 'Does exporting an inverted WebP preserve transparency?',
        a: 'Yes. Modern Chromium, Firefox, and Safari Canvas encoders keep the alpha channel intact when Preserve Alpha is checked.',
      },
      {
        q: 'Can I convert a WebP into an inverted PNG?',
        a: 'Yes. Change Export Format from WebP to PNG and click Download.',
      },
    ],
  },
  {
    slug: 'invert-photo',
    navLabel: 'Invert Photo',
    metaTitle: 'Invert Photo Colors Online | Instant Photo Negative',
    metaDescription: 'Turn any photograph into a high-resolution negative or creative inverse color print directly in your browser. Adjust strength, channels, and contrast live.',
    h1: 'Invert photo colors online',
    subtitle: 'Make crisp photo negatives, test creative darkroom looks, or flip individual Red, Green, and Blue channels locally.',
    defaultMode: 'rgb',
    defaultExport: 'image/png',
    defaultSample: 'photo',
    preserveAlphaDefault: true,
    introHeading: 'Beyond basic 100% negatives',
    introParagraphs: [
      'A full photo negative turns blue skies deep amber and sunlit foliage into cool magenta. It is fast way to inspect hidden highlight detail or build striking editorial prints.',
      'Want something less predictable? Uncheck single R, G, or B channels for faux-infrared shifts. Drop inversion strength to 50% for muted solarized matte tones, or switch straight into Cyanotype, Thermal IR, and Sabattier Solarize inside the right panel.',
    ],
    comparisonHeading: 'Photo inversion modes compared',
    comparisonRows: [
      { label: 'Full RGB Negative (100%)', value: '255 - R, G, B', note: 'True optical negative across all hues' },
      { label: 'Partial Strength (40% to 75%)', value: 'Linear blend', note: 'Muted matte solarization look' },
      { label: 'Single-Channel Flip', value: 'Invert R, G, or B only', note: 'Infrared-like duotone color shifts' },
      { label: 'Grayscale Negative', value: '255 - Luminance', note: 'Dramatic monochrome silver-gelatin look' },
    ],
    steps: [
      { title: 'Load your photo', desc: 'Drop any full-resolution camera or phone shot. Nothing leaves your device.' },
      { title: 'Experiment with modes and channels', desc: 'Try Full RGB, toggle single channels, or switch to Solarize and Cyanotype.' },
      { title: 'Save at native resolution', desc: 'Export at exact original pixel dimensions.' },
    ],
    faqs: [
      {
        q: 'Does Color Invert shrink high-resolution camera photos?',
        a: 'No. Exports always match the exact pixel width and height of the photo you loaded.',
      },
      {
        q: 'What if I am inverting a scanned 35mm film negative?',
        a: 'Switch to C-41 Film mode (or open our dedicated Film Negative Converter) so the orange film base mask is removed automatically.',
      },
    ],
  },
  {
    slug: 'invert-screenshot-dark-mode',
    navLabel: 'Dark Mode Screenshots',
    metaTitle: 'Invert Screenshots to Dark Mode | Hue-Preserving',
    metaDescription: 'Convert blinding white screenshots, lecture slides, charts, and PDF captures into comfortable dark mode while preserving brand and chart colors.',
    h1: 'Invert screenshots to dark mode',
    subtitle: 'Turn bright white dashboards, slides, and docs into clean dark mode without turning blue buttons orange.',
    defaultMode: 'hue-preserve',
    defaultExport: 'image/png',
    defaultSample: 'ui',
    preserveAlphaDefault: true,
    introHeading: 'Why Hue-Preserving beats classic RGB on screenshots',
    introParagraphs: [
      'Run naive RGB inversion (255 - C) on a bright analytics dashboard and the background turns dark, sure. Every color signal breaks at the same time: cobalt buttons turn yellow, green growth bars turn pink, and red errors turn cyan.',
      'Hue-Preserving mode avoids that trap. It converts pixels to HSL, flips only Lightness (L\' = 1 - L), and leaves Hue untouched.',
      'White panels shift to dark slate while blue, green, and red UI accents still mean what they are supposed to mean.',
    ],
    comparisonHeading: 'RGB vs Hue-Preserving on UI screenshots',
    comparisonRows: [
      { label: 'White background (#FFFFFF)', value: 'RGB: #000000 | Hue-Preserving: #000000', note: 'Both invert bright surfaces cleanly' },
      { label: 'Cobalt blue button (#1E40FF)', value: 'RGB: #E1BF00 (Yellow) | Hue-Preserving: #4D6BFF (Blue)', note: 'Brand hue stays intact' },
      { label: 'Green chart series (#16A34A)', value: 'RGB: #E95CB5 (Pink) | Hue-Preserving: #5CE890 (Green)', note: 'Charts stay readable' },
      { label: 'Red error alert (#DC2626)', value: 'RGB: #23D9D9 (Cyan) | Hue-Preserving: #E85959 (Red)', note: 'Alerts still read as red' },
    ],
    steps: [
      { title: 'Paste directly with Ctrl+V', desc: 'Capture a screenshot on Windows, macOS, or Linux and press Ctrl+V right on this page.' },
      { title: 'Keep Hue-Preserving active', desc: 'It is pre-selected here so charts, code blocks, and buttons keep their real hues.' },
      { title: 'Copy back to clipboard', desc: 'Hit Copy Image and paste straight into Notion, Slack, Obsidian, or dark slides.' },
    ],
    faqs: [
      {
        q: 'Do I have to save a screenshot to disk before inverting it?',
        a: 'No. Press Ctrl+V (or Cmd+V on macOS) anywhere on the page to load straight from your clipboard.',
      },
      {
        q: 'How do I get a soft charcoal dark mode instead of pure black?',
        a: 'Pull Inversion Strength down to 90% or nudge Brightness to +6.',
      },
    ],
  },
  {
    slug: 'invert-black-and-white',
    navLabel: 'Black & White Invert',
    metaTitle: 'Invert Black and White Images | Stencils & Line Art',
    metaDescription: 'Invert black and white images, line art, blueprints, sheet music, and scanned text documents into crisp grayscale negatives locally in your browser.',
    h1: 'Invert black and white images',
    subtitle: 'Flip white scans to night-friendly black, or reverse dark blueprints and chalkboards into ink-saving printable pages.',
    defaultMode: 'grayscale',
    defaultExport: 'image/png',
    defaultSample: 'diagram',
    preserveAlphaDefault: true,
    introHeading: 'Clean monochrome inversion for print, stencils, and study',
    introParagraphs: [
      'Phone photos of chalkboards, aged sheet music, and scanned blueprints rarely start out purely neutral. Slight yellow lighting turns harsh blue if you run standard RGB inversion.',
      'Grayscale Negative computes perceptual Rec. 709 luminance (0.2126R + 0.7152G + 0.0722B) first, stripping color cast completely before flipping polarity. Pair it with Auto-Contrast to push dim scanner haze to clean white paper.',
    ],
    comparisonHeading: 'Common black-and-white inversion workflows',
    comparisonRows: [
      { label: 'Dark slides / chalkboard to print', value: 'Grayscale + Auto-Contrast', note: 'Cuts black printer ink use dramatically' },
      { label: 'White sheet music for OLED tablets', value: 'Grayscale (Strength 92%)', note: 'Reduces glare on stage or in dim rooms' },
      { label: 'Vinyl & laser stencil masks', value: 'Grayscale + High Contrast (+40)', note: 'Crisp binary edges for cutting' },
      { label: 'Optical & blueprint diagrams', value: 'Grayscale (100%)', note: 'Reverses polarity for easy detail checks' },
    ],
    steps: [
      { title: 'Drop a scan or diagram', desc: 'Load any line art, sheet music, or dark chalkboard photo.' },
      { title: 'Enable Auto-Contrast if needed', desc: 'Clears gray scanner haze by stretching black and white points cleanly.' },
      { title: 'Export crisp PNG', desc: 'Download a neutral monochrome PNG ready for print or tablets.' },
    ],
    faqs: [
      {
        q: 'How can I save printer ink on dark-background lecture slides?',
        a: 'Drop the slide here (or up to 50 slides in Batch Invert), pick Grayscale or Hue-Preserving, turn on Auto-Contrast, and print clean dark text on white paper.',
      },
      {
        q: 'Why does Grayscale Negative beat Full RGB on yellowed paper?',
        a: 'Yellow paper flips to distracting blue under Full RGB. Grayscale drops chroma first, leaving clean black and white.',
      },
    ],
  },
];

export function getFormatPage(slug: string): FormatPageSpec | undefined {
  return FORMAT_PAGES.find((p) => p.slug === slug);
}
