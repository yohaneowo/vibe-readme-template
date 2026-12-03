// Regression tests for scripts/check.mjs. Run: node --test scripts/check.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHECK = resolve(dirname(fileURLToPath(import.meta.url)), 'check.mjs');

// Write README.md (and any extra files) into a new temporary directory, check it from there.
function check(readme, extra = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'readme-check-'));
  writeFileSync(join(dir, 'README.md'), readme);
  for (const [name, content] of Object.entries(extra)) writeFileSync(join(dir, name), content);
  const r = spawnSync(process.execPath, [CHECK, '--readme', 'README.md'], { cwd: dir, encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

test('the repository passes its own check', () => {
  const r = spawnSync(process.execPath, [CHECK], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout);
});

test('an undefined outer reference around a badge fails', () => {
  const r = check('[![CI][ci-badge]][missing]\n\n[ci-badge]: https://img.shields.io/badge/ci-passing-green\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: reference link \[missing\] is used but not defined$/m);
});

test('unlinked badge images count against the badge cap', () => {
  const line = (n) => `![b${n}](https://img.shields.io/badge/b-${n}-green)`;
  const r = check([1, 2, 3, 4, 5].map(line).join('\n') + '\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:5: 5 badges, cap is 4$/m);
});

test('linked images from the repository are not badges', () => {
  const r = check('[![shot](shot.png)](shot.png)\n'.repeat(5), { 'shot.png': '' });
  assert.equal(r.status, 0, r.out);
});

test('a single-quoted src is checked', () => {
  const r = check("<img src='missing.png' alt='x' width='10'>\n");
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: relative link target does not exist: missing\.png$/m);
});

test('an angle-bracket destination with a space resolves', () => {
  const r = check('[Guide][g]\n\n[g]: <A B.md>\n', { 'A B.md': '' });
  assert.equal(r.status, 0, r.out);
});

test('a bare percent sign is reported with file and line, not thrown', () => {
  const r = check('[Report][p]\n\n[p]: 100%.md\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:3: relative link target does not exist: 100%\.md$/m);
  assert.equal(r.err, '');
});

test('a bare percent sign in an existing file name passes', () => {
  const r = check('[Report][p]\n\n[p]: 100%.md\n', { '100%.md': '' });
  assert.equal(r.status, 0, r.out);
});

test('a fourth optional block marker fails on its line', () => {
  const ids = ['features', 'compat', 'callouts', 'credits'];
  const r = check(ids.map((id) => `<!-- block:${id} · x -->\ntext`).join('\n') + '\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:7: 4 optional blocks, cap is 3$/m);
});

test('three optional block markers pass', () => {
  const ids = ['features', 'compat', 'callouts'];
  const r = check(ids.map((id) => `<!-- block:${id} · x -->\ntext`).join('\n') + '\n');
  assert.equal(r.status, 0, r.out);
});
