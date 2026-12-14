import assert from 'node:assert/strict';
import test from 'node:test';
import { formatBrandTokens, googleFontImportUrl, TOKEN_FORMATS } from '../src/features/studio/tokens.ts';

const sampleVariant = {
  id: 'v-1',
  fontFamily: 'Space Grotesk',
  fontCategory: 'Display',
  fontWeight: 700,
  bgHex: '#09090b',
  textHex: '#fafafa',
  contrastScore: 19.56,
  styles: { textTransform: 'uppercase', letterSpacing: '0.08em' },
};

test('formats Tailwind v4 @theme, CSS custom properties, and W3C DTCG JSON cleanly', () => {
  assert.deepEqual([...TOKEN_FORMATS], ['tailwind', 'css', 'dtcg', 'svg']);
  assert.equal(
    googleFontImportUrl('Space Grotesk', 700),
    'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap',
  );

  const tw = formatBrandTokens(sampleVariant, 'Acme Studio', 'tailwind');
  assert.equal(tw.filename, 'acme-studio-theme.css');
  assert.match(tw.content, /@import "tailwindcss";/);
  assert.match(tw.content, /--font-brand: "Space Grotesk", sans-serif;/);
  assert.match(tw.content, /--color-brand-surface: #09090b;/);
  assert.match(tw.content, /--tracking-brand: 0.08em;/);
  assert.equal(tw.contrast.wcagGrade, 'AAA');

  const css = formatBrandTokens(sampleVariant, 'Acme Studio', 'css');
  assert.equal(css.filename, 'acme-studio-tokens.css');
  assert.match(css.content, /:root \{/);
  assert.match(css.content, /\.brand-wordmark \{/);
  assert.match(css.content, /--brand-text-transform: uppercase;/);

  const dtcg = formatBrandTokens(sampleVariant, 'Acme Studio', 'dtcg');
  assert.equal(dtcg.filename, 'acme-studio-tokens.json');
  const parsed = JSON.parse(dtcg.content);
  assert.equal(parsed.color.$type, 'color');
  assert.equal(parsed.color.brand.surface.$value, '#09090b');
  assert.equal(parsed.color.brand.ink.$value, '#fafafa');
  assert.equal(parsed.typography.brand.fontWeight.$value, 700);
  assert.equal(parsed.$extensions['com.beydahsaglam.brand-variant-studio'].wcagGrade, 'AAA');
});

test('SVG vector card export escapes XML metacharacters safely', () => {
  const malicious = '<script>alert("x")</script> & Sons';
  const svg = formatBrandTokens(sampleVariant, malicious, 'svg');
  assert.equal(svg.mimeType, 'image/svg+xml;charset=utf-8');
  assert.ok(svg.content.startsWith('<svg '));
  assert.ok(!svg.content.includes('<script>'));
  assert.ok(svg.content.includes('&lt;SCRIPT&gt;'));
  assert.ok(svg.content.includes('&amp; SONS'));
});
