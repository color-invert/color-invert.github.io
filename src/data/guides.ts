export interface GuideSection {
  heading: string;
  paragraphs: string[];
  codeBlock?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideArticle {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  datePublished: string;
  dateModified: string;
  readingTime: string;
  relatedToolPath: string;
  relatedToolLabel: string;
  sections: GuideSection[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'how-color-inversion-works',
    metaTitle: 'How Color Inversion Works: RGB vs OKLCH vs 180° Hue',
    metaDescription: 'Learn the exact formulas behind RGB color inversion (255 - C), OKLCH perceptual lightness inversion for dark mode, and 180-degree complementary hues.',
    h1: 'How color inversion works: RGB vs OKLCH vs 180° hue complement',
    summary: 'Color inversion can mean three distinct mathematical operations depending on whether you are creating a photographic negative, building a dark-mode UI theme, or choosing a complementary accent color.',
    datePublished: '2026-12-20',
    dateModified: '2026-12-23',
    readingTime: '5 min read',
    relatedToolPath: '/color-code-inverter/',
    relatedToolLabel: 'Open the Color Code Inverter',
    sections: [
      {
        heading: '1. Mathematical RGB Inversion (255 − C)',
        paragraphs: [
          'Standard digital color inversion operates directly in 8-bit sRGB space by subtracting each channel from its maximum value of 255. Pure black (0, 0, 0) becomes pure white (255, 255, 255), pure red (255, 0, 0) becomes cyan (0, 255, 255), and cobalt blue (#1E40FF) becomes vivid yellow (#E1BF00).',
          'Because RGB inversion mirrors both luminance and hue simultaneously, it is the exact digital equivalent of an optical negative—and matches CSS filter: invert(100%).',
        ],
        codeBlock: `R' = 255 - R\nG' = 255 - G\nB' = 255 - B\nAlpha' = Alpha (preserved)`,
      },
      {
        heading: '2. Perceptual OKLCH Lightness Inversion (1 − L)',
        paragraphs: [
          'For dark mode design systems and UI screenshots, flipping hues destroys semantic meaning: green success indicators become magenta and blue links become orange. Perceptual lightness inversion solves this by transforming the color into OKLCH (Lightness, Chroma, Hue), replacing L with 1 − L, and gamut-mapping chroma back into sRGB.',
          'Unlike HSL lightness—where pure yellow and pure blue both sit at L = 50% despite vastly different perceived brightness—OKLCH is perceptually uniform, keeping visual weight balanced across every hue.',
        ],
      },
      {
        heading: '3. 180° Complementary Hue Rotation',
        paragraphs: [
          'A complementary color rotates hue by 180 degrees around the color wheel while keeping lightness and saturation fixed. In CSS, this equals filter: hue-rotate(180deg). A dark navy stays dark (becoming dark olive-brown) rather than turning bright yellow.',
        ],
        table: {
          headers: ['Method', 'Formula', 'Effect on #1632A6 (Deep Cobalt)', 'Best Use Case'],
          rows: [
            ['RGB Inverse', '255 − R, G, B', '#E9CD59 (Warm Gold)', 'Photo negatives, monochrome stencils'],
            ['OKLCH Lightness Flip', 'L′ = 1 − L (keep C, H)', '#4F7AF3 (Light Sky Blue)', 'Dark mode UI tokens, screenshots'],
            ['180° Hue Complement', 'H′ = (H + 180°) mod 360°', '#A68A16 (Deep Ochre)', 'High-contrast accent pairing'],
          ],
        },
      },
    ],
  },
  {
    slug: 'film-negative-scanning-guide',
    metaTitle: 'How to Convert C-41 Color & B&W Film Negatives to Positives',
    metaDescription: 'Learn why color film negatives turn cyan under simple inversion, how per-channel normalization removes the C-41 orange mask, and how to scan cleanly.',
    h1: 'Film negative scanning and C-41 orange mask removal guide',
    summary: 'Color negative films use an integral orange masking dye to correct dye-absorption errors during optical printing. Removing that mask digitally requires per-channel normalization before inversion.',
    datePublished: '2026-12-20',
    dateModified: '2026-12-23',
    readingTime: '4 min read',
    relatedToolPath: '/film-negative-converter/',
    relatedToolLabel: 'Open the Film Negative Converter',
    sections: [
      {
        heading: 'Why simple inversion makes color film look cyan',
        paragraphs: [
          'If you photograph a strip of Kodak Portra or Fujifilm Superia on a white backlight and run a simple RGB invert, the entire frame turns murky blue-cyan with crushed contrast. That happens because the film base itself is strongly orange—transmitting roughly 80–90% red light, 45–60% green light, and only 15–30% blue light.',
          'When you subtract those uneven channel ranges from 255 without balancing them first, the blue channel starts far higher than red, flooding every highlight and midtone with cyan.',
        ],
      },
      {
        heading: 'How per-channel histogram normalization removes the mask',
        paragraphs: [
          'Accurate C-41 digital inversion measures the active pixel histogram of Red, Green, and Blue independently, clips extreme dust or sprocket outliers (around the 0.8% and 99.2% percentiles), and stretches each channel to fill the full 0–1 range before inverting.',
          'Once each channel spans the full dynamic range, inverting them aligns neutral grays along the same curve, cancelling the orange base mask automatically.',
        ],
        table: {
          headers: ['Step', 'Action', 'Why It Matters'],
          rows: [
            ['1. Diffuse Backlight', 'Use a high-CRI light pad or neutral white OLED screen 2–3 cm behind the film', 'Eliminates pixel-grid moiré and color banding'],
            ['2. Tight Framing', 'Crop out bright bare backlight around the sprockets', 'Prevents artificial clipping of the true black point'],
            ['3. Per-Channel Stretch', 'Normalize R, G, B separately before inverting', 'Cancels the C-41 orange base mask cleanly'],
            ['4. Fine Trim', 'Adjust Temperature & Tint sliders slightly', 'Corrects LED or daylight backlight color cast'],
          ],
        },
      },
    ],
  },
  {
    slug: 'wcag-contrast-dark-mode',
    metaTitle: 'WCAG 2.1 Contrast, Dark Mode Inversion & CVD Guide',
    metaDescription: 'Engineering guide to WCAG 2.1 AA/AAA luminance ratios, why inverting a passing palette can fail contrast, and how to pass Machado CVD simulations.',
    h1: 'WCAG contrast, dark mode inversion, and color vision accessibility',
    summary: 'Inverting an accessible light-mode palette does not automatically guarantee an accessible dark mode. Non-linear sRGB gamma and red-green confusion lines require deliberate verification.',
    datePublished: '2026-12-20',
    dateModified: '2026-12-23',
    readingTime: '5 min read',
    relatedToolPath: '/contrast-checker/',
    relatedToolLabel: 'Open the WCAG Contrast Checker',
    sections: [
      {
        heading: 'The WCAG 2.1 luminance formula and why gamma shifts inverted pairs',
        paragraphs: [
          'WCAG 2.1 defines contrast ratio as (L1 + 0.05) / (L2 + 0.05), where L1 and L2 are relative luminances computed after linearizing gamma-encoded sRGB values (~γ 2.2). Because sRGB encoding is curved rather than linear, a mid-tone color at sRGB 128 only emits about 21.6% physical light.',
          'As a result, swapping or inverting an exact 4.6:1 light-mode text pair can shift its relative luminance ratio below 4.5:1 in dark mode. Checking both themes—or auto-adjusting foreground lightness in OKLCH—prevents silent accessibility regressions.',
        ],
        table: {
          headers: ['WCAG 2.1 Criterion', 'Minimum Ratio', 'Applies To'],
          rows: [
            ['Level AA Normal Text', '4.5 : 1', 'Body copy under 18pt (24px) regular or 14pt (18.67px) bold'],
            ['Level AA Large Text & UI', '3.0 : 1', 'Headings ≥ 24px, bold ≥ 18.67px, input borders, icons'],
            ['Level AAA Normal Text', '7.0 : 1', 'Enhanced readability for long-form and low-vision reading'],
            ['Level AAA Large Text', '4.5 : 1', 'Enhanced large headings'],
          ],
        },
      },
      {
        heading: 'Designing beyond hue for color vision deficiency (CVD)',
        paragraphs: [
          'Roughly 8% of men and 0.5% of women experience some form of color vision deficiency—most commonly deuteranomaly or protanomaly, which compress sensitivity between red and green wavelengths.',
          'When red error badges and green success badges share similar lightness, they collapse into nearly identical muddy olive tones under deuteranopia. Pair hue with distinct luminance steps, clear icons, and direct labels, then verify screenshots in our Color Blindness Simulator.',
        ],
      },
    ],
  },
];

export function getGuide(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
