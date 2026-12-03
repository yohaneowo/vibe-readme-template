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
function check(readme, extra = {}, args = []) {
  const dir = tempDir();
  writeFileSync(join(dir, 'README.md'), readme);
  for (const [name, content] of Object.entries(extra)) writeFileSync(join(dir, name), content);
  const r = spawnSync(process.execPath, [CHECK, ...args, '--readme', 'README.md'], { cwd: dir, encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}
const checkFull = (readme, extra = {}) => check(readme, extra, ['--track', 'full']);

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

// Full track.

const badge = (n) => `![b${n}](https://img.shields.io/badge/b-${n}-green)`;
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);

test('six status badges fail the lean track and pass the full track', () => {
  const readme = range(6).map(badge).join('\n') + '\n';
  const lean = check(readme);
  assert.equal(lean.status, 1);
  assert.match(lean.out, /^README\.md:5: 6 badges, cap is 4$/m);
  const full = checkFull(readme);
  assert.equal(full.status, 0, full.out);
});

test('a seventh status badge fails the full track', () => {
  const r = checkFull(range(7).map(badge).join('\n') + '\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:7: 7 status badges, cap is 6 \(full track\)$/m);
});

test('badges inside a built-with block are counted apart from the status row', () => {
  const stack = range(12).map((n) => `* ${badge(n + 10)}`);
  const readme = [...range(6).map(badge), '', '<!-- block:built-with · badge list -->', '### Built With', '', ...stack, '', '## Next', ''].join('\n');
  const r = checkFull(readme);
  assert.equal(r.status, 0, r.out);
});

test('a thirteenth built-with badge fails', () => {
  const stack = range(13).map((n) => `* ${badge(n)}`);
  const r = checkFull(['<!-- block:built-with · badge list -->', '### Built With', '', ...stack, ''].join('\n'));
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:16: 13 built-with badges, cap is 12 \(full track\)$/m);
});

test('a badge after the built-with section counts as a status badge', () => {
  const readme = ['<!-- block:built-with · badge list -->', '### Built With', '', badge(1), '', '## Usage', '', ...range(7).map(badge), ''].join('\n');
  const r = checkFull(readme);
  assert.equal(r.status, 1);
  assert.match(r.out, /7 status badges, cap is 6 \(full track\)$/m);
});

test('a full-track block fails the lean track', () => {
  const r = check('<!-- block:toc · link list -->\ntext\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: block "toc" belongs to the full track; check with --track full$/m);
});

test('the full track counts distinct non-hook blocks', () => {
  const ids = ['toc', 'back-to-top', 'about', 'built-with', 'roadmap', 'contributing', 'contact', 'credits', 'demo', 'callouts'];
  const ten = ids.map((id) => `<!-- block:${id} · x -->\ntext`).join('\n') + '\n<!-- block:credits · again -->\n';
  assert.equal(checkFull(ten).status, 0);
  const r = checkFull(ten + '<!-- block:map · x -->\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:22: 11 non-hook blocks, cap is 10 \(full track\)$/m);
});

test('the full track allows 300 lines and fails at 301', () => {
  assert.equal(checkFull('text\n'.repeat(300)).status, 0);
  const r = checkFull('text\n'.repeat(301));
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:301: 301 lines, cap is 300 \(full track\)$/m);
});

test('widget hosts pass the full track and fail the lean track', () => {
  const readme = [
    '<img src="https://github-stats-extended.vercel.app/api?username=octocat" alt="stats">',
    '<img src="https://streak-stats.demolab.com/?user=octocat" alt="streak">',
    '<img src="https://contrib.rocks/image?repo=o/r" alt="contributors">',
    '<img src="https://github.com/octocat.png" width="100" alt="avatar">',
    '![visitors](https://komarev.com/ghpvc/?username=octocat)',
    '<img src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/react/react.png" alt="React">',
    '',
  ].join('\n');
  const full = checkFull(readme);
  assert.equal(full.status, 0, full.out);
  const lean = check(readme);
  assert.equal(lean.status, 1);
  assert.equal((lean.out.match(/image host is not allowed on the lean track/g) || []).length, 6);
});

test('an image host outside the allow-list fails the full track', () => {
  const r = checkFull('<img src="https://cards.example.com/api?username=octocat" alt="stats">\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: image host is not on the allow-list in blocks\/INDEX\.md: https:\/\/cards\.example\.com\/api/m);
});

test('the readme-top anchor is the one allowed id', () => {
  assert.equal(checkFull('<a id="readme-top"></a>\n\n<p align="right">(<a href="#readme-top">back to top</a>)</p>\n').status, 0);
  const r = checkFull('<a id="top"></a>\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: disallowed HTML attribute \(style, class or id\)$/m);
});

test('an unknown track is rejected', () => {
  const r = check('text\n', {}, ['--track', 'wide']);
  assert.equal(r.status, 2);
  assert.match(r.err, /unknown track: wide/);
});

// Fill a full template the way a composer would: URLs for *_url slots, o/r for owner and repo, x elsewhere.
function fillTemplate(name) {
  return readFileSync(join(ROOT, 'templates', name), 'utf8')
    .split('\n')
    .filter((line) => !/<!--\s*slot:/.test(line))
    .join('\n')
    .replace(/\{\{(\w+)\}\}/g, (_, slot) => {
      if (slot === 'owner') return 'o';
      if (slot === 'repo') return 'r';
      if (slot === 'repo_url') return 'https://github.com/o/r';
      if (slot.endsWith('_url')) return 'https://example.com/x';
      return 'x';
    });
}

for (const name of ['README.full.md', 'README.full-tasks.md']) {
  test(`${name}, filled, passes the full track and fails the lean track`, () => {
    const files = { x: '', LICENSE: '', 'CONTRIBUTING.md': '' };
    const full = checkFull(fillTemplate(name), files);
    assert.equal(full.status, 0, full.out);
    assert.equal(check(fillTemplate(name), files).status, 1);
  });
}

test('the othneildrew layout keeps its six top badges and eight built-with badges', () => {
  const readme = fillTemplate('README.full.md').replace(
    /^\* \[!\[x\]\[tech-3-badge\]\]\[tech-3-url\]$/m,
    range(6).map((n) => `* [![t${n}][tech-3-badge]][tech-3-url]`).join('\n'),
  );
  assert.equal((readme.match(/\[tech-3-badge\]\]/g) || []).length, 6);
  const r = checkFull(readme, { x: '' });
  assert.equal(r.status, 0, r.out);
});

test('a fifth variant in a block without an exception fails', () => {
  const extra = ['', '## variant: x', '', '````markdown', '<!-- block:architecture · x -->', 'x', '````', ''].join('\n');
  const more = (n) => Array.from({ length: n }, () => extra).join('');
  const r = checkRepoCopy({ 'blocks/architecture.md': { from: /\n$/, to: `\n${more(3)}` } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/architecture\.md:1: 5 variants, cap is 4$/m);
});

test('a variant cap exception in the catalog that differs from the script fails', () => {
  const r = checkRepoCopy({ 'blocks/INDEX.md': { from: 'profile 14,', to: 'profile 15,' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:\d+: variant cap exceptions are ".*profile 15.*" here but ".*profile 14.*" in scripts\/check\.mjs$/m);
});

test('a full-track cap in a full template that differs from the script fails', () => {
  const r = checkRepoCopy({ 'templates/README.full.md': { from: '6 status badges ·', to: '8 status badges ·' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^templates\/README\.full\.md:2: full-track status badge cap is 8 here but 6 in scripts\/check\.mjs$/m);
});

test('a full-track cap in the catalog that differs from the script fails', () => {
  const r = checkRepoCopy({ 'blocks/INDEX.md': { from: 'and 300 lines per README', to: 'and 400 lines per README' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:\d+: full-track README line cap is 400 here but 300 in scripts\/check\.mjs$/m);
});

test('a full block id the script does not know fails', () => {
  const r = checkRepoCopy({
    'blocks/INDEX.md': { from: /^(\| map \|.*\n)/m, to: '$1| glossary | full | Terms | A glossary file exists | <= 10 rows |\n' },
    'blocks/glossary.md': { create: ['# glossary', '', '## variant: list', '', '````markdown', '<!-- block:glossary · list -->', '- term', '````', ''].join('\n') },
  });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:1: full ids in the catalog \(.*glossary.*\) differ from FULL_IDS in scripts\/check\.mjs$/m);
});
