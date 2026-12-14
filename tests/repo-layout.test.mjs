import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const REPO = path.resolve(import.meta.dirname, '..');

test('docs/ contains strictly assets/ and 5 uppercase Markdown guides', () => {
  const docsDir = path.join(REPO, 'docs');
  const entries = fs.readdirSync(docsDir, { withFileTypes: true });
  const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
  const files = entries.filter((e) => e.isFile()).map((e) => e.name).sort();

  assert.deepEqual(dirs, ['assets']);
  assert.deepEqual(files, [
    'AGENT_TOOLS.md',
    'ARCHITECTURE.md',
    'CONTRIBUTING.md',
    'README.md',
    'SECURITY.md',
  ]);
  for (const file of files) {
    const stem = path.basename(file, '.md');
    assert.equal(stem, stem.toUpperCase(), `Expected uppercase stem for ${file}`);
  }
});

test('visual assets, test count, and MCP discovery manifests are valid', () => {
  const assetsDir = path.join(REPO, 'docs', 'assets');
  for (const name of ['banner.svg', 'social-preview.png', 'studio-demo.gif']) {
    assert.ok(fs.existsSync(path.join(assetsDir, name)), `Missing docs/assets/${name}`);
  }
  const pngBytes = fs.readFileSync(path.join(assetsDir, 'social-preview.png'));
  assert.deepEqual([...pngBytes.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  const readme = fs.readFileSync(path.join(REPO, 'docs', 'README.md'), 'utf8');
  assert.ok(readme.includes('./assets/banner.svg'));
  assert.ok(readme.includes('./assets/studio-demo.gif'));
  assert.ok(readme.includes('Set up with an AI Agent'));

  const tests = fs.readdirSync(path.join(REPO, 'tests')).filter((f) => f.endsWith('.test.mjs'));
  assert.equal(tests.length, 5);

  const serverCard = JSON.parse(
    fs.readFileSync(path.join(REPO, 'public', '.well-known', 'mcp-server-card.json'), 'utf8'),
  );
  assert.equal(serverCard.version, '1.0.0');
  assert.ok(!fs.existsSync(path.join(REPO, '.github', 'ISSUE_TEMPLATE')));
});
