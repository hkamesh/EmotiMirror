const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync(new URL('../index.html', `file://${__filename}`), 'utf8');

test('embedded application JavaScript parses', () => {
  const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  assert.equal(scripts.length, 1, 'expected one inline application script');
  assert.doesNotThrow(() => new vm.Script(scripts[0]));
});

test('every el() reference has a matching HTML element', () => {
  const ids = new Set([...html.matchAll(/\\bid="([^"]+)"/g)].map((match) => match[1]));
  const references = new Set([...html.matchAll(/el\\(['"]([^'"]+)['"]\\)/g)].map((match) => match[1]));
  const missing = [...references].filter((id) => !ids.has(id));
  assert.deepEqual(missing, []);
});

test('quiz, persistence, sharing and theme controls are present', () => {
  for (const id of ['startBtn', 'prevBtn', 'nextBtn', 'saveBtn', 'copyBtn', 'shareBtn', 'exportPdfBtn', 'themeBtn']) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing #${id}`);
  }
  assert.match(html, /localStorage\\.setItem\\('emoti_saved_results'/);
  assert.match(html, /navigator\\.share/);
  assert.match(html, /function setTheme\\(/);
});
