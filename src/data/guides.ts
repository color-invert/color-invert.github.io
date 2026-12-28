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
    metaDescription: 'Exact formulas behind RGB color inversion (255 - C), OKLCH perceptual lightness inversion for dark mode, and 180-degree complementary hues.',
    h1: 'How color inversion works: RGB vs OKLCH vs 180° hue complement',
    summary: 'Inverting a color is not one formula. Depending on whether you need a photo negative, a dark UI token, or a bold accent pair, the math changes completely.',
    datePublished: '2026-12-20',
    dateModified: '2026-12-28',
    readingTime: '5 min read',
    relatedToolPath: '/color-code-inverter/',
    relatedToolLabel: 'Open the Color Code Inverter',
    sections: [
      {
        heading: '1. Mathematical RGB Inversion (255 - C)',
        paragraphs: [
          'This is the classic digital negative. Take an 8-bit sRGB pixel and subtract Red, Green, and Blue from 255. Black (0, 0, 0) jumps straight to white (255, 255, 255). Red turns cyan, and deep cobalt (#1E40FF) flips into bright yellow (#E1BF00).',
          'Because RGB subtraction mirrors brightness and hue together, it behaves exactly like CSS filter: invert(100%).',
        ],
        codeBlock: `R' = 255 - R\nG' = 255 - G\nB' = 255 - B\nAlpha' = Alpha (preserved)`,
      },
      {
        heading: '2. Perceptual OKLCH Lightness Inversion (1 - L)',
        paragraphs: [
          'Try raw RGB inversion on a dashboard and everything breaks visually. Green "Saved" pills turn magenta. Blue buttons turn orange. Users lose every visual cue they rely on.',
          'OKLCH fixes that by separating perceived brightness (L) from chroma (C) and hue (H). You convert the color to OKLCH, replace L with 1 - L, and clamp chroma back inside the sRGB gamut so the hue never drifts.',
          'Why OKLCH instead of HSL? In HSL, pure yellow and pure blue both report L = 50%, even though yellow looks far brighter to human eyes. OKLCH accounts for real luminance perception, so dark-mode tokens keep even visual weight across the whole palette.',
        ],
      },
      {
        heading: '3. 180° Complementary Hue Rotation',
        paragraphs: [
          'Complementary rotation leaves lightness alone and spins hue halfway around the wheel, matching CSS filter: hue-rotate(180deg). Dark navy stays dark, shifting to deep olive-ochre instead of blowing out into bright yellow.',
        ],
        table: {
          headers: ['Method', 'Formula', 'Effect on #1632A6 (Deep Cobalt)', 'Best Use Case'],
          rows: [
            ['RGB Inverse', '255 - R, G, B', '#E9CD59 (Warm Gold)', 'Photo negatives, monochrome stencils'],
            ['OKLCH Lightness Flip', 'L\' = 1 - L (keep C, H)', '#4F7AF3 (Light Sky Blue)', 'Dark mode UI tokens, screenshots'],
            ['180° Hue Complement', 'H\' = (H + 180°) mod 360°', '#A68A16 (Deep Ochre)', 'High-contrast accent pairing'],
          ],
        },
      },
    ],
  },
  {
    slug: 'film-negative-scanning-guide',
    metaTitle: 'Convert C-41 Color & B&W Film Negatives to Positives',
    metaDescription: 'Why color film negatives turn cyan under simple inversion, how per-channel normalization removes the C-41 orange mask, and how to scan cleanly.',
    h1: 'Film negative scanning and C-41 orange mask removal guide',
    summary: 'Color negative film carries a built-in orange base dye for darkroom printing. To convert scans cleanly in software, you have to balance each channel before inverting.',
    datePublished: '2026-12-20',
    dateModified: '2026-12-28',
    readingTime: '4 min read',
    relatedToolPath: '/film-negative-converter/',
    relatedToolLabel: 'Open the Film Negative Converter',
    sections: [
      {
        heading: 'Why simple inversion makes color film look cyan',
        paragraphs: [
          'Photograph a strip of Kodak Portra or Fujifilm Superia over a white light pad and hit standard RGB invert. The result looks awful: murky cyan shadows, flat contrast, and blue skin tones.',
          'The culprit is the orange film base itself. That masking dye passes roughly 85% of red light, half of green, and barely 20% of blue. Subtract those lopsided ranges from 255 without balancing them first, and the blue channel dominates the whole frame.',
        ],
      },
      {
        heading: 'How per-channel histogram normalization removes the mask',
        paragraphs: [
          'Proper C-41 conversion inspects Red, Green, and Blue histograms separately. It trims dust and sprocket-hole outliers at roughly the 0.8% and 99.2% percentiles, then stretches each channel across the full 0 to 1 range before flipping polarity.',
          'Neutral grays snap back into alignment automatically.',
        ],
        table: {
          headers: ['Step', 'Action', 'Why It Matters'],
          rows: [
            ['1. Diffuse Backlight', 'Hold film 2 to 3 cm above a high-CRI light pad or neutral white OLED screen', 'Eliminates pixel-grid moire and color banding'],
            ['2. Tight Framing', 'Crop out bare white backlight around the sprockets', 'Stops bright borders from skewing the black point'],
            ['3. Per-Channel Stretch', 'Normalize R, G, B separately before inverting', 'Cancels the C-41 orange base mask cleanly'],
            ['4. Fine Trim', 'Nudge Temperature and Tint slightly', 'Removes LED or daylight backlight cast'],
          ],
        },
      },
    ],
  },
  {
    slug: 'wcag-contrast-dark-mode',
    metaTitle: 'WCAG 2.1 Contrast, Dark Mode Inversion & CVD Guide',
    metaDescription: 'Engineering guide to WCAG 2.1 AA/AAA luminance ratios, why inverting a passing palette can fail contrast, and how to verify Machado CVD simulations.',
    h1: 'WCAG contrast, dark mode inversion, and color vision accessibility',
    summary: 'A palette that passes WCAG AA in light mode can silently fail after inversion. Non-linear sRGB gamma and red-green confusion lines both catch teams off guard.',
    datePublished: '2026-12-20',
    dateModified: '2026-12-28',
    readingTime: '5 min read',
    relatedToolPath: '/contrast-checker/',
    relatedToolLabel: 'Open the WCAG Contrast Checker',
    sections: [
      {
        heading: 'Why sRGB gamma shifts inverted contrast pairs',
        paragraphs: [
          'WCAG 2.1 computes contrast as (L1 + 0.05) / (L2 + 0.05) after linearizing sRGB channels. Because sRGB uses a curved gamma (~2.2), pixel value 128 does not emit 50% physical light. It emits only 21.6%.',
          'That asymmetry bites during dark mode ports. Flip a 4.6:1 light-mode text pair and the inverted dark version can drop to 4.2:1, failing AA quietly. Always re-measure dark pairs, or let OKLCH auto-fix adjust lightness until the ratio clears 4.5:1.',
        ],
        table: {
          headers: ['WCAG 2.1 Criterion', 'Minimum Ratio', 'Applies To'],
          rows: [
            ['Level AA Normal Text', '4.5 : 1', 'Body copy under 18pt (24px) regular or 14pt (18.67px) bold'],
            ['Level AA Large Text & UI', '3.0 : 1', 'Headings >= 24px, bold >= 18.67px, input borders, icons'],
            ['Level AAA Normal Text', '7.0 : 1', 'Enhanced readability for long-form and low-vision reading'],
            ['Level AAA Large Text', '4.5 : 1', 'Enhanced large headings'],
          ],
        },
      },
      {
        heading: 'Designing beyond hue for color vision deficiency (CVD)',
        paragraphs: [
          'About 1 in 12 men and 1 in 200 women have some form of color vision deficiency. Deuteranomaly and protanomaly are by far the most common, squeezing red and green together along a shared confusion axis.',
          'If your error pill and success pill share the same brightness, deuteranopia collapses both into nearly identical olive gray.',
          'Fix it early: separate states by lightness, add icons or text labels, and drop a screenshot into our Color Blindness Simulator before shipping.',
        ],
      },
    ],
  },
];

export function getGuide(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
