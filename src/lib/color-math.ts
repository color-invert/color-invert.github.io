export interface RGB {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
}

export interface HSL {
  h: number; // 0..360
  s: number; // 0..100
  l: number; // 0..100
}

export interface OKLCH {
  l: number; // 0..1
  c: number; // 0..0.4
  h: number; // 0..360
}

export type CvdType =
  | 'normal'
  | 'protanopia'
  | 'protanomaly'
  | 'deuteranopia'
  | 'deuteranomaly'
  | 'tritanopia'
  | 'tritanomaly'
  | 'achromatopsia';

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) =>
    clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function parseColor(input: string): RGB | null {
  const s = input.trim();
  if (!s) return null;

  // HEX (#RGB, #RRGGBB, RGB, RRGGBB)
  const hexMatch = s.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }

  // rgb(r, g, b) or r, g, b
  const rgbMatch = s.match(
    /^(?:rgba?\s*\(\s*)?(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})(?:\s*[,/]\s*[\d.%]+)?\s*\)?$/i
  );
  if (rgbMatch) {
    return {
      r: clamp(Number(rgbMatch[1]), 0, 255),
      g: clamp(Number(rgbMatch[2]), 0, 255),
      b: clamp(Number(rgbMatch[3]), 0, 255),
    };
  }

  // hsl(h, s%, l%)
  const hslMatch = s.match(
    /^hsla?\s*\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%(?:\s*[,/]\s*[\d.%]+)?\s*\)$/i
  );
  if (hslMatch) {
    return hslToRgb({
      h: ((Number(hslMatch[1]) % 360) + 360) % 360,
      s: clamp(Number(hslMatch[2]), 0, 100),
      l: clamp(Number(hslMatch[3]), 0, 100),
    });
  }

  // oklch(L C H)
  const oklchMatch = s.match(
    /^oklch\s*\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*[\d.%]+)?\s*\)$/i
  );
  if (oklchMatch) {
    const rawL = Number(oklchMatch[1]);
    const l = oklchMatch[2] === '%' ? rawL / 100 : rawL;
    return oklchToRgb({
      l: clamp(l, 0, 1),
      c: clamp(Number(oklchMatch[3]), 0, 0.4),
      h: ((Number(oklchMatch[4]) % 360) + 360) % 360,
    });
  }

  return null;
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h *= 60;
  }

  return {
    h: Math.round(h * 10) / 10,
    s: Math.round(s * 1000) / 10,
    l: Math.round(l * 1000) / 10,
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h < 180) [r1, g1, b1] = [0, c, x];
  else if (h < 240) [r1, g1, b1] = [0, x, c];
  else if (h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function srgbToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export function linearToSrgb(v: number): number {
  const c = clamp(v, 0, 1);
  const s = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  return Math.round(clamp(s * 255, 0, 255));
}

export function rgbToOklch(rgb: RGB): OKLCH {
  const r = srgbToLinear(rgb.r);
  const g = srgbToLinear(rgb.g);
  const b = srgbToLinear(rgb.b);

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bOk = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const C = Math.sqrt(a * a + bOk * bOk);
  let H = (Math.atan2(bOk, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    l: Math.round(clamp(L, 0, 1) * 1000) / 1000,
    c: Math.round(C * 1000) / 1000,
    h: C < 0.0001 ? 0 : Math.round(H * 10) / 10,
  };
}

function oklchToLinearRgbRaw(l: number, c: number, h: number): [number, number, number] {
  const hRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

  return [r, g, bl];
}

export function oklchToRgb({ l, c, h }: OKLCH): RGB {
  // Gamut-map chroma via binary search if out of sRGB gamut
  let [r, g, b] = oklchToLinearRgbRaw(l, c, h);
  const inGamut = (x: number, y: number, z: number) =>
    x >= -0.001 && x <= 1.001 && y >= -0.001 && y <= 1.001 && z >= -0.001 && z <= 1.001;

  if (!inGamut(r, g, b) && c > 0) {
    let lo = 0;
    let hi = c;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      const [tr, tg, tb] = oklchToLinearRgbRaw(l, mid, h);
      if (inGamut(tr, tg, tb)) {
        lo = mid;
        r = tr;
        g = tg;
        b = tb;
      } else {
        hi = mid;
      }
    }
  }

  return {
    r: linearToSrgb(r),
    g: linearToSrgb(g),
    b: linearToSrgb(b),
  };
}

export function invertRgbMath(rgb: RGB): RGB {
  return { r: 255 - rgb.r, g: 255 - rgb.g, b: 255 - rgb.b };
}

export function invertOklchLightness(rgb: RGB): RGB {
  const ok = rgbToOklch(rgb);
  return oklchToRgb({ l: clamp(1 - ok.l, 0, 1), c: ok.c, h: ok.h });
}

export function invertHueComplement(rgb: RGB): RGB {
  const hsl = rgbToHsl(rgb);
  return hslToRgb({ h: (hsl.h + 180) % 360, s: hsl.s, l: hsl.l });
}

export function relativeLuminance(rgb: RGB): number {
  const r = srgbToLinear(rgb.r);
  const g = srgbToLinear(rgb.g);
  const b = srgbToLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(c1: RGB, c2: RGB): number {
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function formatHsl(rgb: RGB): string {
  const hsl = rgbToHsl(rgb);
  return `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`;
}

export function formatOklch(rgb: RGB): string {
  const ok = rgbToOklch(rgb);
  return `oklch(${(ok.l * 100).toFixed(1)}% ${ok.c.toFixed(3)} ${ok.h.toFixed(1)})`;
}

/**
 * Finds the nearest OKLCH lightness for `targetColor` against `fixedColor`
 * that achieves at least `minRatio` (e.g. 4.5 or 7.0) while preserving hue.
 */
export function findAccessibleColor(
  targetColor: RGB,
  fixedColor: RGB,
  minRatio: number
): RGB {
  if (contrastRatio(targetColor, fixedColor) >= minRatio) {
    return targetColor;
  }
  const ok = rgbToOklch(targetColor);
  const fixedLum = relativeLuminance(fixedColor);

  const searchDirection = (goDarker: boolean): RGB | null => {
    let lo = goDarker ? 0 : ok.l;
    let hi = goDarker ? ok.l : 1;
    let best: RGB | null = null;

    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      const cand = oklchToRgb({ l: mid, c: ok.c, h: ok.h });
      const ratio = contrastRatio(cand, fixedColor);
      if (ratio >= minRatio) {
        best = cand;
        if (goDarker) lo = mid;
        else hi = mid;
      } else {
        if (goDarker) hi = mid;
        else lo = mid;
      }
    }
    return best;
  };

  const preferred = fixedLum > 0.4 ? searchDirection(true) : searchDirection(false);
  if (preferred) return preferred;
  const fallback = fixedLum > 0.4 ? searchDirection(false) : searchDirection(true);
  if (fallback) return fallback;
  return fixedLum > 0.179 ? { r: 0, g: 0, b: 0 } : { r: 255, g: 255, b: 255 };
}

/**
 * Machado (2009) & Viénot (1999) linear-RGB color vision deficiency simulation matrices.
 */
export const CVD_MATRICES: Record<CvdType, readonly number[]> = {
  normal: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  protanomaly: [0.458064, 0.679578, -0.137642, 0.092785, 0.846313, 0.060902, -0.007494, -0.016807, 1.024301],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  deuteranomaly: [0.547494, 0.607765, -0.155259, 0.181692, 0.781742, 0.036566, -0.01041, 0.027275, 0.983136],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
  tritanomaly: [1.017277, 0.027029, -0.044306, -0.006113, 0.958479, 0.047634, 0.006379, 0.248708, 0.744913],
  achromatopsia: [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722],
};

export function simulateCvdColor(rgb: RGB, type: CvdType): RGB {
  if (type === 'normal') return rgb;
  const m = CVD_MATRICES[type];
  const r = srgbToLinear(rgb.r);
  const g = srgbToLinear(rgb.g);
  const b = srgbToLinear(rgb.b);
  return {
    r: linearToSrgb(m[0] * r + m[1] * g + m[2] * b),
    g: linearToSrgb(m[3] * r + m[4] * g + m[5] * b),
    b: linearToSrgb(m[6] * r + m[7] * g + m[8] * b),
  };
}
