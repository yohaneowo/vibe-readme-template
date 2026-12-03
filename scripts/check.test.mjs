// Regression tests for scripts/check.mjs. Run: node --test scripts/check.test.mjs
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHECK = resolve(dirname(fileURLToPath(import.meta.url)), 'check.mjs');
const ROOT = resolve(dirname(CHECK), '..');

// Every temporary directory a test creates is removed when the file's tests finish.
const tempDirs = [];
function tempDir() {
  const dir = mkdtempSync(join(tmpdir(), 'readme-check-'));
  tempDirs.push(dir);
  return dir;
}
after(() => {
  for (const dir of tempDirs) rmSync(dir, { recursive: true, force: true });
});

// Write README.md (and any extra files) into a new temporary directory, check it from there.
function check(readme, extra = {}) {
  const dir = tempDir();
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

// Copy the repository (without .git) into a temporary directory, apply edits, run the copied script there.
function checkRepoCopy(edits) {
  const dir = tempDir();
  cpSync(ROOT, dir, { recursive: true, filter: (src) => !/[\\/](\.git|node_modules)$/.test(src) });
  for (const [name, edit] of Object.entries(edits)) {
    const file = join(dir, name);
    if (edit.create !== undefined) writeFileSync(file, edit.create);
    else {
      const before = readFileSync(file, 'utf8');
      const after = before.replace(edit.from, edit.to);
      assert.notEqual(after, before, `edit did not apply to ${name}`);
      writeFileSync(file, after);
    }
  }
  const r = spawnSync(process.execPath, [join(dir, 'scripts', 'check.mjs')], { cwd: dir, encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

test('a copy of the repository passes before any edit', () => {
  const r = checkRepoCopy({});
  assert.equal(r.status, 0, r.out);
});

test('a hero image cap in the core header that differs from the script fails', () => {
  const r = checkRepoCopy({ 'templates/README.core.md': { from: '· 1 hero image ·', to: '· 99 hero image ·' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^templates\/README\.core\.md:2: hero image cap is 99 here but 1 in scripts\/check\.mjs$/m);
});

test('a hero image cap in the catalog that differs from the script fails', () => {
  const r = checkRepoCopy({ 'blocks/INDEX.md': { from: '| 1 image, rendered height', to: '| 2 image, rendered height' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:\d+: hero image cap is 2 here but 1 in scripts\/check\.mjs$/m);
});

test('an optional block id the script does not know fails', () => {
  const row = '| glossary | optional | Terms | A glossary file exists | <= 10 rows |\n';
  const snippet = ['# glossary', '', '## variant: list', '', '````markdown', '<!-- block:glossary · list -->', '- term', '````', ''];
  const r = checkRepoCopy({
    'blocks/INDEX.md': { from: /^(\| credits \|.*\n)/m, to: `$1${row}` },
    'blocks/glossary.md': { create: snippet.join('\n') },
  });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:1: optional ids in the catalog \(.*glossary.*\) differ from OPTIONAL_IDS in scripts\/check\.mjs$/m);
});
