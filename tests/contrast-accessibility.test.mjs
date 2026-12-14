import assert from 'node:assert/strict';
import test from 'node:test';
import { apcaContrast, contrastGrade, contrastRatio } from '../src/features/studio/model.ts';

test('WCAG 2.2 contrastGrade classifies AAA, AA, AA Large, and Fail thresholds', () => {
  assert.equal(contrastGrade(21), 'AAA');
  assert.equal(contrastGrade(7.0), 'AAA');
  assert.equal(contrastGrade(6.99), 'AA');
  assert.equal(contrastGrade(4.5), 'AA');
  assert.equal(contrastGrade(4.49), 'AA Large');
  assert.equal(contrastGrade(3.0), 'AA Large');
  assert.equal(contrastGrade(2.99), 'Fail');
});

test('APCA-W3 perceptual contrast captures polarity and boundary cases accurately', () => {
  const darkOnLight = apcaContrast('#000000', '#ffffff');
  const lightOnDark = apcaContrast('#ffffff', '#000000');
  assert.ok(darkOnLight >= 105 && darkOnLight <= 107, `expected ~106 Lc, got ${darkOnLight}`);
  assert.ok(lightOnDark <= -106 && lightOnDark >= -109, `expected ~-107.9 Lc, got ${lightOnDark}`);
  assert.equal(apcaContrast('#777777', '#777777'), 0);

  const carbonRatio = contrastRatio('#09090b', '#fafafa');
  const carbonLc = apcaContrast('#fafafa', '#09090b');
  assert.ok(carbonRatio > 19);
  assert.ok(Math.abs(carbonLc) > 100);
});
