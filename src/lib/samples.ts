export type SampleKind = 'photo' | 'ui' | 'film' | 'diagram' | 'cvd';

const SAMPLE_URLS: Record<SampleKind, string> = {
  photo: '/samples/hero-photo.jpg',
  ui: '/samples/ui-dashboard.jpg',
  film: '/samples/film-negative.jpg',
  diagram: '/samples/blueprint-diagram.jpg',
  cvd: '/samples/cvd-test.jpg',
};

/**
 * Loads the rich photorealistic / high-DPI sample image for any SampleKind,
 * falling back seamlessly to the procedural canvas if offline or unavailable.
 */
export function loadSampleCanvas(kind: SampleKind): Promise<HTMLCanvasElement> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || 960;
      c.height = img.naturalHeight || 600;
      c.getContext('2d')?.drawImage(img, 0, 0);
      resolve(c);
    };
    img.onerror = () => resolve(renderSampleCanvas(kind));
    img.src = SAMPLE_URLS[kind];
  });
}

/**
 * Generates crisp, zero-network high-DPI procedural test images on an HTMLCanvasElement
 * so every tool works instantly on first load with zero broken external assets.
 */
export function renderSampleCanvas(kind: SampleKind, width = 960, height = 600): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  if (kind === 'photo') {
    // Rich alpine twilight sunset landscape with distinct warm/cool hues & highlights
    const sky = ctx.createLinearGradient(0, 0, 0, height * 0.68);
    sky.addColorStop(0, '#102542');
    sky.addColorStop(0.45, '#2E5B9A');
    sky.addColorStop(0.78, '#F27D52');
    sky.addColorStop(1, '#FFD166');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Sun disc + glow
    const sunGlow = ctx.createRadialGradient(width * 0.62, height * 0.48, 8, width * 0.62, height * 0.48, 170);
    sunGlow.addColorStop(0, 'rgba(255, 248, 220, 1)');
    sunGlow.addColorStop(0.28, 'rgba(255, 209, 102, 0.72)');
    sunGlow.addColorStop(1, 'rgba(242, 125, 82, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(width * 0.62, height * 0.48, 170, 0, Math.PI * 2);
    ctx.fill();

    // Distant mountain ridge
    ctx.fillStyle = '#31456A';
    ctx.beginPath();
    ctx.moveTo(0, height * 0.65);
    ctx.lineTo(width * 0.16, height * 0.42);
    ctx.lineTo(width * 0.34, height * 0.56);
    ctx.lineTo(width * 0.52, height * 0.36);
    ctx.lineTo(width * 0.74, height * 0.54);
    ctx.lineTo(width * 0.9, height * 0.44);
    ctx.lineTo(width, height * 0.56);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Near mountain ridge
    ctx.fillStyle = '#1B2A44';
    ctx.beginPath();
    ctx.moveTo(0, height * 0.72);
    ctx.lineTo(width * 0.24, height * 0.52);
    ctx.lineTo(width * 0.45, height * 0.67);
    ctx.lineTo(width * 0.68, height * 0.5);
    ctx.lineTo(width * 0.88, height * 0.66);
    ctx.lineTo(width, height * 0.6);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Calm lake reflection
    const lake = ctx.createLinearGradient(0, height * 0.68, 0, height);
    lake.addColorStop(0, '#D96B43');
    lake.addColorStop(0.4, '#243B64');
    lake.addColorStop(1, '#0F1B33');
    ctx.fillStyle = lake;
    ctx.fillRect(0, height * 0.68, width, height * 0.32);

    // Sun reflection ripples
    ctx.fillStyle = 'rgba(255, 224, 130, 0.55)';
    for (let i = 0; i < 12; i++) {
      const y = height * 0.7 + i * 14;
      const w = 130 - i * 8;
      ctx.fillRect(width * 0.62 - w / 2, y, w, 4);
    }

    // Color checker calibration bar in bottom-left corner
    const swatches = ['#D93829', '#F29F05', '#2FA84F', '#1E64F0', '#7B3FE4', '#FFFFFF', '#14171F'];
    swatches.forEach((hex, idx) => {
      ctx.fillStyle = hex;
      ctx.fillRect(28 + idx * 34, height - 48, 28, 22);
    });
  } else if (kind === 'ui') {
    // Crisp light-mode dashboard screenshot (demonstrates Smart Hue-Preserving dark-mode inversion!)
    ctx.fillStyle = '#F7F8FA';
    ctx.fillRect(0, 0, width, height);

    // Sidebar
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 210, height);
    ctx.fillStyle = '#E3E7EE';
    ctx.fillRect(210, 0, 1, height);

    ctx.fillStyle = '#14171F';
    ctx.font = '700 20px system-ui, sans-serif';
    ctx.fillText('Analytics', 28, 48);

    const navItems = ['Overview', 'Performance', 'Conversions', 'Reports', 'Settings'];
    navItems.forEach((label, idx) => {
      if (idx === 0) {
        ctx.fillStyle = '#EEF2FF';
        ctx.fillRect(16, 74, 178, 38);
        ctx.fillStyle = '#1E40FF';
      } else {
        ctx.fillStyle = '#525B6C';
      }
      ctx.font = '600 15px system-ui, sans-serif';
      ctx.fillText(label, 30, 98 + idx * 46);
    });

    // Top bar
    ctx.fillStyle = '#14171F';
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText('Quarterly Revenue', 246, 54);

    // Metric cards
    const metrics = [
      { label: 'Active Users', value: '48,920', delta: '+14.2%', color: '#16A34A' },
      { label: 'Conversion', value: '4.86%', delta: '+0.9%', color: '#1E40FF' },
      { label: 'Avg. Latency', value: '118 ms', delta: '-22 ms', color: '#D97706' },
    ];
    metrics.forEach((m, idx) => {
      const x = 246 + idx * 230;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, 82, 212, 114);
      ctx.strokeStyle = '#E2E6EE';
      ctx.strokeRect(x + 0.5, 82.5, 211, 113);

      ctx.fillStyle = '#5A6475';
      ctx.font = '500 13px system-ui, sans-serif';
      ctx.fillText(m.label, x + 18, 112);

      ctx.fillStyle = '#14171F';
      ctx.font = '700 28px system-ui, sans-serif';
      ctx.fillText(m.value, x + 18, 152);

      ctx.fillStyle = m.color;
      ctx.font = '600 13px system-ui, sans-serif';
      ctx.fillText(m.delta, x + 18, 178);
    });

    // Chart card
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(246, 222, 672, 340);
    ctx.strokeStyle = '#E2E6EE';
    ctx.strokeRect(246.5, 222.5, 671, 339);

    ctx.fillStyle = '#14171F';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText('Weekly Traffic by Channel', 270, 260);

    const bars = [140, 185, 160, 220, 205, 245, 215, 260, 235];
    bars.forEach((h, i) => {
      const bx = 282 + i * 68;
      ctx.fillStyle = i % 2 === 0 ? '#1E40FF' : '#0EA5E9';
      ctx.fillRect(bx, 520 - h, 36, h);
    });
  } else if (kind === 'film') {
    // Realistic synthetic C-41 35mm color negative with authentic orange base mask!
    // First paint positive scene on an offscreen canvas, then convert to C-41 orange-mask negative.
    const pos = renderSampleCanvas('photo', width, height);
    const pctx = pos.getContext('2d');
    if (pctx) {
      const img = pctx.getImageData(0, 0, width, height);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const invR = 1 - d[i] / 255;
        const invG = 1 - d[i + 1] / 255;
        const invB = 1 - d[i + 2] / 255;
        // Simulate Kodak C-41 orange mask: heavy red transmission, medium green, low blue
        d[i] = Math.round((0.36 + invR * 0.56) * 255);
        d[i + 1] = Math.round((0.18 + invG * 0.42) * 255);
        d[i + 2] = Math.round((0.06 + invB * 0.25) * 255);
      }
      ctx.putImageData(img, 0, 0);
    }

    // Add film sprocket border bars top & bottom
    ctx.fillStyle = '#8A461C';
    ctx.fillRect(0, 0, width, 44);
    ctx.fillRect(0, height - 44, width, 44);
    ctx.fillStyle = '#1E1109';
    for (let x = 22; x < width - 20; x += 64) {
      ctx.fillRect(x, 10, 32, 24);
      ctx.fillRect(x, height - 34, 32, 24);
    }
  } else if (kind === 'diagram') {
    // Crisp black-on-white architectural / optical schematic (ideal for grayscale & B&W inversion)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(80, 76, width - 160, height - 152);

    // Optical lens diagram
    ctx.beginPath();
    ctx.arc(width * 0.42, height * 0.5, 130, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width * 0.56, height * 0.5, 92, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(110, height * 0.5);
    ctx.lineTo(width - 110, height * 0.5);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(150, height * 0.34);
    ctx.lineTo(width * 0.42, height * 0.34);
    ctx.lineTo(width * 0.78, height * 0.5);
    ctx.moveTo(150, height * 0.66);
    ctx.lineTo(width * 0.42, height * 0.66);
    ctx.lineTo(width * 0.78, height * 0.5);
    ctx.stroke();

    ctx.fillStyle = '#111827';
    ctx.font = '700 22px ui-monospace, monospace';
    ctx.fillText('OPTICAL SCHEMATIC // REV 4.2', 104, 122);
    ctx.font = '500 15px ui-monospace, monospace';
    ctx.fillText('f = 50.0mm   N = 1.4   ISO 100', 104, height - 104);
  } else if (kind === 'cvd') {
    // Rich color-vision diagnostic chart: red/green/blue/yellow status UI + Ishihara-inspired dot cluster
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Left: Traffic / Status indicators & Chart (where red/green collisions occur!)
    ctx.fillStyle = '#14171F';
    ctx.font = '700 20px system-ui, sans-serif';
    ctx.fillText('Status & Chart Palette Test', 40, 56);

    const pills = [
      { label: 'Error / Critical', bg: '#DC2626', fg: '#FFFFFF' },
      { label: 'Success / Healthy', bg: '#16A34A', fg: '#FFFFFF' },
      { label: 'Warning / Pending', bg: '#EAB308', fg: '#14171F' },
      { label: 'Info / Active', bg: '#2563EB', fg: '#FFFFFF' },
      { label: 'Accent / Violet', bg: '#9333EA', fg: '#FFFFFF' },
    ];
    pills.forEach((p, i) => {
      const y = 84 + i * 54;
      ctx.fillStyle = p.bg;
      ctx.fillRect(40, y, 240, 38);
      ctx.fillStyle = p.fg;
      ctx.font = '600 15px system-ui, sans-serif';
      ctx.fillText(p.label, 58, y + 24);
    });

    // Line chart with red, green, orange, blue series
    const series = [
      { color: '#DC2626', pts: [490, 460, 470, 420, 435, 390] },
      { color: '#16A34A', pts: [520, 495, 450, 465, 410, 370] },
      { color: '#2563EB', pts: [535, 520, 500, 480, 460, 445] },
      { color: '#EA580C', pts: [470, 485, 440, 445, 425, 415] },
    ];
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 360, 380, 195);
    series.forEach((s) => {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      s.pts.forEach((py, idx) => {
        const px = 60 + idx * 68;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    });

    // Right: Crisp chromatic wheel + high-contrast color bands
    const cx = width * 0.72;
    const cy = height * 0.5;
    for (let deg = 0; deg < 360; deg += 3) {
      const a0 = ((deg - 1) * Math.PI) / 180;
      const a1 = ((deg + 3) * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 190, a0, a1);
      ctx.closePath();
      ctx.fillStyle = `hsl(${deg}, 85%, 50%)`;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Red-on-green test numeral inside wheel center
    ctx.fillStyle = '#16A34A';
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.font = '800 54px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('74', cx, cy + 2);
    ctx.textAlign = 'start';
    ctx.textBaseline = 'alphabetic';
  }

  return canvas;
}
