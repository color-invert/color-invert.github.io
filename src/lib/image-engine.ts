import { CVD_MATRICES, clamp, linearToSrgb, parseColor, rgbToHex, srgbToLinear, type CvdType } from './color-math';

export type InvertMode =
  | 'rgb'
  | 'hue-preserve'
  | 'grayscale'
  | 'film-c41'
  | 'film-bw'
  | 'solarize'
  | 'cyanotype'
  | 'thermal'
  | 'duotone';

export interface InvertOptions {
  mode: InvertMode;
  strength: number; // 0..100
  brightness: number; // -100..100
  contrast: number; // -100..100
  saturation: number; // -100..100
  temperature: number; // -100..100 (warm/cool)
  tint: number; // -100..100 (green/magenta)
  solarizeThreshold: number; // 0..255
  duotoneDark: string; // HEX
  duotoneLight: string; // HEX
  autoContrast: boolean;
  invertR: boolean;
  invertG: boolean;
  invertB: boolean;
  preserveAlpha: boolean;
}

export const DEFAULT_INVERT_OPTIONS: InvertOptions = {
  mode: 'rgb',
  strength: 100,
  brightness: 0,
  contrast: 0,
  saturation: 0,
  temperature: 0,
  tint: 0,
  solarizeThreshold: 128,
  duotoneDark: '#0E1226',
  duotoneLight: '#FF5A36',
  autoContrast: false,
  invertR: true,
  invertG: true,
  invertB: true,
  preserveAlpha: true,
};

function computeChannelBounds(
  data: Uint8ClampedArray,
  clipFraction = 0.005
): { min: [number, number, number]; max: [number, number, number] } {
  const histR = new Uint32Array(256);
  const histG = new Uint32Array(256);
  const histB = new Uint32Array(256);
  let total = 0;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 8) continue;
    histR[data[i]]++;
    histG[data[i + 1]]++;
    histB[data[i + 2]]++;
    total++;
  }

  if (total === 0) {
    return { min: [0, 0, 0], max: [255, 255, 255] };
  }

  const findBounds = (hist: Uint32Array): [number, number] => {
    const lowTarget = Math.floor(total * clipFraction);
    const highTarget = Math.floor(total * (1 - clipFraction));
    let acc = 0;
    let minV = 0;
    let maxV = 255;
    let foundMin = false;

    for (let v = 0; v < 256; v++) {
      acc += hist[v];
      if (!foundMin && acc >= lowTarget) {
        minV = v;
        foundMin = true;
      }
      if (acc >= highTarget) {
        maxV = v;
        break;
      }
    }
    if (maxV <= minV) maxV = Math.min(255, minV + 1);
    return [minV, maxV];
  };

  const [rMin, rMax] = findBounds(histR);
  const [gMin, gMax] = findBounds(histG);
  const [bMin, bMax] = findBounds(histB);
  return { min: [rMin, gMin, bMin], max: [rMax, gMax, bMax] };
}

/**
 * Smooth 5-stop scientific thermal infrared LUT mapped from t in [0, 1].
 */
function thermalRamp(t: number): [number, number, number] {
  const stops: Array<[number, number, number, number]> = [
    [0.0, 11, 12, 34],
    [0.25, 86, 18, 124],
    [0.52, 206, 46, 86],
    [0.78, 252, 166, 26],
    [1.0, 254, 250, 224],
  ];
  const u = clamp(t, 0, 1);
  for (let s = 0; s < stops.length - 1; s++) {
    const a = stops[s];
    const b = stops[s + 1];
    if (u <= b[0]) {
      const f = (u - a[0]) / Math.max(0.0001, b[0] - a[0]);
      return [
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
        a[3] + (b[3] - a[3]) * f,
      ];
    }
  }
  return [254, 250, 224];
}

/**
 * Pure pixel-level inversion, darkroom, and creative art pipeline.
 */
export function processImageData(
  source: ImageData,
  opts: InvertOptions
): ImageData {
  const src = source.data;
  const out = new ImageData(source.width, source.height);
  const dst = out.data;

  const strength = clamp(opts.strength, 0, 100) / 100;
  const contrastFactor =
    (259 * (opts.contrast * 1.2 + 255)) / (255 * (259 - opts.contrast * 1.2));
  const brightOffset = opts.brightness * 1.6;
  const satFactor = 1 + opts.saturation / 100;
  const tempShift = opts.temperature * 0.45;
  const tintShift = opts.tint * 0.35;
  const solThresh = clamp(opts.solarizeThreshold ?? 128, 0, 255);

  const duoDark = parseColor(opts.duotoneDark) ?? { r: 14, g: 18, b: 38 };
  const duoLight = parseColor(opts.duotoneLight) ?? { r: 255, g: 90, b: 54 };

  let filmBounds: { min: [number, number, number]; max: [number, number, number] } | null =
    null;
  if (opts.mode === 'film-c41' || opts.mode === 'film-bw') {
    filmBounds = computeChannelBounds(src, 0.008);
  }

  for (let i = 0; i < src.length; i += 4) {
    const r0 = src[i];
    const g0 = src[i + 1];
    const b0 = src[i + 2];
    const a0 = src[i + 3];

    let r = r0;
    let g = g0;
    let b = b0;

    if (opts.mode === 'rgb') {
      r = opts.invertR ? 255 - r0 : r0;
      g = opts.invertG ? 255 - g0 : g0;
      b = opts.invertB ? 255 - b0 : b0;
    } else if (opts.mode === 'hue-preserve') {
      const rn = r0 / 255;
      const gn = g0 / 255;
      const bn = b0 / 255;
      const max = Math.max(rn, gn, bn);
      const min = Math.min(rn, gn, bn);
      const sum = max + min;
      const newL = 1 - sum / 2;
      const d = max - min;
      if (d < 0.0001) {
        const v = newL * 255;
        r = v;
        g = v;
        b = v;
      } else {
        const oldL = sum / 2;
        const oldS = oldL > 0.5 ? d / (2 - sum) : d / sum;
        const c = (1 - Math.abs(2 * newL - 1)) * oldS;
        const scale = c / d;
        const offset = newL - (max + min) * 0.5 * scale;
        r = (rn * scale + offset) * 255;
        g = (gn * scale + offset) * 255;
        b = (bn * scale + offset) * 255;
      }
    } else if (opts.mode === 'grayscale') {
      const luma = 0.2126 * r0 + 0.7152 * g0 + 0.0722 * b0;
      const inv = 255 - luma;
      r = inv;
      g = inv;
      b = inv;
    } else if (opts.mode === 'film-c41' && filmBounds) {
      const nr = clamp((r0 - filmBounds.min[0]) / (filmBounds.max[0] - filmBounds.min[0]), 0, 1);
      const ng = clamp((g0 - filmBounds.min[1]) / (filmBounds.max[1] - filmBounds.min[1]), 0, 1);
      const nb = clamp((b0 - filmBounds.min[2]) / (filmBounds.max[2] - filmBounds.min[2]), 0, 1);
      r = Math.pow(1 - nr, 0.92) * 255;
      g = Math.pow(1 - ng, 0.95) * 255;
      b = Math.pow(1 - nb, 1.0) * 255;
    } else if (opts.mode === 'film-bw' && filmBounds) {
      const luma = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;
      const minL = Math.min(filmBounds.min[0], filmBounds.min[1], filmBounds.min[2]);
      const maxL = Math.max(filmBounds.max[0], filmBounds.max[1], filmBounds.max[2]);
      const norm = clamp((luma - minL) / Math.max(1, maxL - minL), 0, 1);
      const inv = Math.pow(1 - norm, 0.95) * 255;
      r = inv;
      g = inv;
      b = inv;
    } else if (opts.mode === 'solarize') {
      // Sabattier darkroom solarization: invert channel intensities above threshold
      r = opts.invertR && r0 >= solThresh ? 255 - r0 : r0;
      g = opts.invertG && g0 >= solThresh ? 255 - g0 : g0;
      b = opts.invertB && b0 >= solThresh ? 255 - b0 : b0;
    } else if (opts.mode === 'cyanotype') {
      // Classic Prussian-blue architectural cyanotype negative
      const luma = (0.2126 * r0 + 0.7152 * g0 + 0.0722 * b0) / 255;
      const invT = Math.pow(1 - luma, 0.92);
      // Deep Prussian blue (#08204D) -> luminous cyan-white paper (#F1F7FF)
      r = 8 + (241 - 8) * invT;
      g = 32 + (247 - 32) * invT;
      b = 77 + (255 - 77) * invT;
    } else if (opts.mode === 'thermal') {
      // Inverted false-color thermal infrared spectrum
      const luma = (0.2126 * r0 + 0.7152 * g0 + 0.0722 * b0) / 255;
      const [tr, tg, tb] = thermalRamp(1 - luma);
      r = tr;
      g = tg;
      b = tb;
    } else if (opts.mode === 'duotone') {
      // Inverted luminance mapped between custom dark & light duotone inks
      const luma = (0.2126 * r0 + 0.7152 * g0 + 0.0722 * b0) / 255;
      const invT = 1 - luma;
      r = duoDark.r + (duoLight.r - duoDark.r) * invT;
      g = duoDark.g + (duoLight.g - duoDark.g) * invT;
      b = duoDark.b + (duoLight.b - duoDark.b) * invT;
    }

    // Blend by inversion strength
    if (strength < 1) {
      r = r0 + (r - r0) * strength;
      g = g0 + (g - g0) * strength;
      b = b0 + (b - b0) * strength;
    }

    // Temperature & tint
    if (tempShift !== 0 || tintShift !== 0) {
      r += tempShift + tintShift * 0.5;
      g -= tintShift;
      b += -tempShift + tintShift * 0.5;
    }

    // Brightness & contrast
    if (opts.brightness !== 0 || opts.contrast !== 0) {
      r = contrastFactor * (r - 128) + 128 + brightOffset;
      g = contrastFactor * (g - 128) + 128 + brightOffset;
      b = contrastFactor * (b - 128) + 128 + brightOffset;
    }

    // Saturation
    if (opts.saturation !== 0) {
      const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      r = gray + (r - gray) * satFactor;
      g = gray + (g - gray) * satFactor;
      b = gray + (b - gray) * satFactor;
    }

    dst[i] = clamp(Math.round(r), 0, 255);
    dst[i + 1] = clamp(Math.round(g), 0, 255);
    dst[i + 2] = clamp(Math.round(b), 0, 255);
    dst[i + 3] = opts.preserveAlpha ? a0 : 255;
  }

  if (opts.autoContrast && opts.mode !== 'film-c41' && opts.mode !== 'film-bw') {
    const b = computeChannelBounds(dst, 0.005);
    const scaleR = 255 / Math.max(1, b.max[0] - b.min[0]);
    const scaleG = 255 / Math.max(1, b.max[1] - b.min[1]);
    const scaleB = 255 / Math.max(1, b.max[2] - b.min[2]);
    for (let i = 0; i < dst.length; i += 4) {
      dst[i] = clamp(Math.round((dst[i] - b.min[0]) * scaleR), 0, 255);
      dst[i + 1] = clamp(Math.round((dst[i + 1] - b.min[1]) * scaleG), 0, 255);
      dst[i + 2] = clamp(Math.round((dst[i + 2] - b.min[2]) * scaleB), 0, 255);
    }
  }

  return out;
}

export interface PalettePair {
  origHex: string;
  invHex: string;
}

/**
 * Extracts 5 distinct dominant color pairs (Original -> Inverted) directly from ImageData in <3ms.
 */
export function extractDominantPalette(
  orig: ImageData,
  inv: ImageData,
  maxColors = 5
): PalettePair[] {
  const buckets = new Map<
    number,
    { count: number; or: number; og: number; ob: number; ir: number; ig: number; ib: number }
  >();
  const totalPixels = orig.width * orig.height;
  const stride = Math.max(1, Math.floor(totalPixels / 3600));
  const od = orig.data;
  const id = inv.data;

  for (let p = 0; p < totalPixels; p += stride) {
    const idx = p * 4;
    if (od[idx + 3] < 120) continue;
    const r = od[idx];
    const g = od[idx + 1];
    const b = od[idx + 2];
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    let entry = buckets.get(key);
    if (!entry) {
      entry = { count: 0, or: 0, og: 0, ob: 0, ir: 0, ig: 0, ib: 0 };
      buckets.set(key, entry);
    }
    entry.count++;
    entry.or += r;
    entry.og += g;
    entry.ob += b;
    entry.ir += id[idx];
    entry.ig += id[idx + 1];
    entry.ib += id[idx + 2];
  }

  const sorted = [...buckets.values()].sort((a, b) => b.count - a.count);
  const picked: Array<{ or: number; og: number; ob: number; ir: number; ig: number; ib: number }> = [];

  for (const b of sorted) {
    const cur = {
      or: Math.round(b.or / b.count),
      og: Math.round(b.og / b.count),
      ob: Math.round(b.ob / b.count),
      ir: Math.round(b.ir / b.count),
      ig: Math.round(b.ig / b.count),
      ib: Math.round(b.ib / b.count),
    };
    const tooClose = picked.some((p) => {
      const dr = p.or - cur.or;
      const dg = p.og - cur.og;
      const db = p.ob - cur.ob;
      return dr * dr + dg * dg + db * db < 2400;
    });
    if (!tooClose) {
      picked.push(cur);
      if (picked.length >= maxColors) break;
    }
  }

  return picked.map((p) => ({
    origHex: rgbToHex({ r: p.or, g: p.og, b: p.ob }),
    invHex: rgbToHex({ r: p.ir, g: p.ig, b: p.ib }),
  }));
}

/**
 * Computes 64-bin normalized R, G, B histograms for the live optical inspector.
 */
export function computeRgbHistogram(img: ImageData): {
  r: Float32Array;
  g: Float32Array;
  b: Float32Array;
} {
  const bins = 64;
  const r = new Float32Array(bins);
  const g = new Float32Array(bins);
  const b = new Float32Array(bins);
  const d = img.data;
  const totalPixels = img.width * img.height;
  const stride = Math.max(1, Math.floor(totalPixels / 12000));

  for (let p = 0; p < totalPixels; p += stride) {
    const idx = p * 4;
    if (d[idx + 3] < 8) continue;
    r[d[idx] >> 2]++;
    g[d[idx + 1] >> 2]++;
    b[d[idx + 2] >> 2]++;
  }

  let peak = 1;
  for (let i = 1; i < bins - 1; i++) {
    if (r[i] > peak) peak = r[i];
    if (g[i] > peak) peak = g[i];
    if (b[i] > peak) peak = b[i];
  }

  for (let i = 0; i < bins; i++) {
    r[i] = Math.min(1, r[i] / peak);
    g[i] = Math.min(1, g[i] / peak);
    b[i] = Math.min(1, b[i] / peak);
  }

  return { r, g, b };
}

const SRGB_TO_LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  SRGB_TO_LIN[i] = srgbToLinear(i);
}

export function simulateCvdImageData(source: ImageData, type: CvdType): ImageData {
  if (type === 'normal') {
    return new ImageData(new Uint8ClampedArray(source.data), source.width, source.height);
  }
  const src = source.data;
  const out = new ImageData(source.width, source.height);
  const dst = out.data;
  const m = CVD_MATRICES[type];

  for (let i = 0; i < src.length; i += 4) {
    const r = SRGB_TO_LIN[src[i]];
    const g = SRGB_TO_LIN[src[i + 1]];
    const b = SRGB_TO_LIN[src[i + 2]];

    dst[i] = linearToSrgb(m[0] * r + m[1] * g + m[2] * b);
    dst[i + 1] = linearToSrgb(m[3] * r + m[4] * g + m[5] * b);
    dst[i + 2] = linearToSrgb(m[6] * r + m[7] * g + m[8] * b);
    dst[i + 3] = src[i + 3];
  }

  return out;
}
