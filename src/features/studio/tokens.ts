import { apcaContrast, contrastGrade, contrastRatio, type Variant } from './model.ts';

export const TOKEN_FORMATS = ['tailwind', 'css', 'dtcg', 'svg'] as const;
export type TokenFormat = (typeof TOKEN_FORMATS)[number];

export interface ExportedTokens {
  format: TokenFormat;
  filename: string;
  mimeType: string;
  content: string;
  contrast: {
    wcagRatio: number;
    wcagGrade: ReturnType<typeof contrastGrade>;
    apcaLc: number;
  };
}

function fallbackFamily(category: Variant['fontCategory']): string {
  if (category === 'Serif' || category === 'Elegant') return 'serif';
  if (category === 'Tech/Mono') return 'monospace';
  return 'sans-serif';
}

function slugify(value: string): string {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'brand';
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function googleFontImportUrl(fontFamily: string, fontWeight: number): string {
  const family = encodeURIComponent(fontFamily).replace(/%20/g, '+');
  return `https://fonts.googleapis.com/css2?family=${family}:wght@${fontWeight}&display=swap`;
}

export function formatBrandTokens(
  variant: Variant,
  brandName: string,
  format: TokenFormat,
): ExportedTokens {
  const safeBrand = brandName.trim() || 'Brand';
  const slug = slugify(safeBrand);
  const ratio = Number(contrastRatio(variant.bgHex, variant.textHex).toFixed(2));
  const grade = contrastGrade(ratio);
  const apcaLc = apcaContrast(variant.textHex, variant.bgHex);
  const fontStack = `"${variant.fontFamily}", ${fallbackFamily(variant.fontCategory)}`;
  const fontUrl = googleFontImportUrl(variant.fontFamily, variant.fontWeight);
  const bg = variant.bgHex.toLowerCase();
  const ink = variant.textHex.toLowerCase();
  const tracking = variant.styles.letterSpacing ?? '0em';
  const textTransform = variant.styles.textTransform ?? 'none';

  const contrast = { wcagRatio: ratio, wcagGrade: grade, apcaLc };

  if (format === 'tailwind') {
    const lines = [
      `@import url("${fontUrl}");`,
      '@import "tailwindcss";',
      '',
      `/* Brand Variant Studio · ${safeBrand} · WCAG ${ratio}:1 (${grade}) · APCA Lc ${apcaLc} */`,
      '@theme {',
      `  --font-brand: ${fontStack};`,
      `  --font-weight-brand: ${variant.fontWeight};`,
      `  --color-brand-surface: ${bg};`,
      `  --color-brand-ink: ${ink};`,
      `  --tracking-brand: ${tracking};`,
      '}',
      '',
    ];
    return {
      format,
      filename: `${slug}-theme.css`,
      mimeType: 'text/css;charset=utf-8',
      content: lines.join('\n'),
      contrast,
    };
  }

  if (format === 'css') {
    const lines = [
      `@import url("${fontUrl}");`,
      '',
      `/* Brand Variant Studio · ${safeBrand} · WCAG ${ratio}:1 (${grade}) · APCA Lc ${apcaLc} */`,
      ':root {',
      `  --brand-font-family: ${fontStack};`,
      `  --brand-font-weight: ${variant.fontWeight};`,
      `  --brand-bg: ${bg};`,
      `  --brand-ink: ${ink};`,
      `  --brand-letter-spacing: ${tracking};`,
      `  --brand-text-transform: ${textTransform};`,
      '}',
      '',
      '.brand-wordmark {',
      '  font-family: var(--brand-font-family);',
      '  font-weight: var(--brand-font-weight);',
      '  background-color: var(--brand-bg);',
      '  color: var(--brand-ink);',
      '  letter-spacing: var(--brand-letter-spacing);',
      '  text-transform: var(--brand-text-transform);',
      '}',
      '',
    ];
    return {
      format,
      filename: `${slug}-tokens.css`,
      mimeType: 'text/css;charset=utf-8',
      content: lines.join('\n'),
      contrast,
    };
  }

  if (format === 'dtcg') {
    const dtcg = {
      color: {
        $type: 'color',
        brand: {
          surface: { $value: bg },
          ink: { $value: ink },
        },
      },
      typography: {
        brand: {
          fontFamily: { $type: 'fontFamily', $value: [variant.fontFamily, fallbackFamily(variant.fontCategory)] },
          fontWeight: { $type: 'fontWeight', $value: variant.fontWeight },
          letterSpacing: { $type: 'dimension', $value: tracking },
          textTransform: { $type: 'string', $value: textTransform },
        },
      },
      $extensions: {
        'com.beydahsaglam.brand-variant-studio': {
          brandName: safeBrand,
          fontCategory: variant.fontCategory,
          googleFontsUrl: fontUrl,
          wcagRatio: ratio,
          wcagGrade: grade,
          apcaLc,
        },
      },
    };
    return {
      format,
      filename: `${slug}-tokens.json`,
      mimeType: 'application/json;charset=utf-8',
      content: `${JSON.stringify(dtcg, null, 2)}\n`,
      contrast,
    };
  }

  // format === 'svg'
  const displayBrand =
    variant.styles.textTransform === 'uppercase'
      ? safeBrand.toUpperCase()
      : variant.styles.textTransform === 'lowercase'
        ? safeBrand.toLowerCase()
        : safeBrand;
  const wordSize = displayBrand.length <= 12 ? 96 : displayBrand.length <= 20 ? 72 : 52;
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${escapeXml(safeBrand)} brand variant">`,
    `  <rect width="1200" height="630" fill="${bg}"/>`,
    `  <text x="600" y="330" text-anchor="middle" fill="${ink}" font-family="${escapeXml(fontStack)}" font-weight="${variant.fontWeight}" font-size="${wordSize}" letter-spacing="${escapeXml(tracking)}">${escapeXml(displayBrand)}</text>`,
    `  <text x="56" y="578" fill="${ink}" fill-opacity="0.65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="16">${escapeXml(variant.fontFamily)} · ${variant.fontWeight} · ${bg.toUpperCase()} / ${ink.toUpperCase()}</text>`,
    `  <text x="1144" y="578" text-anchor="end" fill="${ink}" fill-opacity="0.65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="16">WCAG ${ratio}:1 (${grade}) · APCA Lc ${apcaLc}</text>`,
    '</svg>',
    '',
  ].join('\n');

  return {
    format,
    filename: `${slug}-card.svg`,
    mimeType: 'image/svg+xml;charset=utf-8',
    content: svg,
    contrast,
  };
}
