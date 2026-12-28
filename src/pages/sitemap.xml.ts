import type { APIRoute } from 'astro';
import {
  LOCALES,
  absoluteUrl,
  buildHreflangCluster,
  localizedPath,
} from '../i18n/locales';
import { FORMAT_PAGES } from '../data/format-pages';
import { GUIDES } from '../data/guides';

const MULTILINGUAL_ROUTES = [
  { route: '', priority: '1.0' },
  { route: 'svg-inverter', priority: '0.95' },
  { route: 'batch-invert', priority: '0.9' },
  { route: 'film-negative-converter', priority: '0.9' },
  { route: 'color-code-inverter', priority: '0.9' },
  { route: 'contrast-checker', priority: '0.85' },
  { route: 'color-blind-simulator', priority: '0.85' },
  { route: 'afterimage-illusion', priority: '0.85' },
  { route: 'privacy', priority: '0.5' },
];

const LASTMOD = '2026-12-28';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const urls: string[] = [];

  // 1. All 10-locale multilingual tool & privacy pages with reciprocal xhtml:link alternates
  for (const item of MULTILINGUAL_ROUTES) {
    const alternates = buildHreflangCluster(item.route);
    const altXml = alternates
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
      )
      .join('\n');

    for (const loc of LOCALES) {
      const locUrl = absoluteUrl(localizedPath(loc.code, item.route));
      urls.push(
        `  <url>\n    <loc>${escapeXml(locUrl)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${altXml}\n  </url>`
      );
    }
  }

  // 2. Programmatic SEO format & use-case landing pages (English canonicals)
  for (const fp of FORMAT_PAGES) {
    const locUrl = absoluteUrl(`/${fp.slug}/`);
    urls.push(`  <url>\n    <loc>${escapeXml(locUrl)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`);
  }

  // 3. Technical Guides Hub + Articles + Android Privacy Policy
  urls.push(
    `  <url>\n    <loc>${escapeXml(absoluteUrl('/guides/'))}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`
  );
  urls.push(
    `  <url>\n    <loc>${escapeXml(absoluteUrl('/android-privacy/'))}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`
  );
  for (const g of GUIDES) {
    urls.push(
      `  <url>\n    <loc>${escapeXml(absoluteUrl(`/guides/${g.slug}/`))}</loc>\n    <lastmod>${g.dateModified}</lastmod>\n  </url>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
