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

// The same, with extra arguments before --readme, such as --track full.
function checkWith(args, readme, extra = {}) {
  const dir = tempDir();
  writeFileSync(join(dir, 'README.md'), readme);
  for (const [name, content] of Object.entries(extra)) writeFileSync(join(dir, name), content);
  const r = spawnSync(process.execPath, [CHECK, ...args, '--readme', 'README.md'], { cwd: dir, encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}
const checkFull = (readme, extra = {}) => checkWith(['--track', 'full'], readme, extra);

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
  const r = checkWith(['--track', 'wide'], 'text\n');
  assert.equal(r.status, 2);
  assert.match(r.err, /unknown track: wide/);
});

// Fill a full template the way a composer would: URLs for *_url slots, o/r for owner and repo, the slot's own
// name elsewhere, so no two URLs coincide. *_path and *_file slots become file names that filesFor() creates.
function fill(text, overrides = {}) {
  return text
    .split('\n')
    .filter((line) => !/<!--\s*slot:/.test(line))
    .join('\n')
    .replace(/\{\{(\w+)\}\}/g, (_, slot) => {
      if (slot in overrides) return overrides[slot];
      if (slot === 'owner') return 'o';
      if (slot === 'repo') return 'r';
      if (slot === 'repo_url') return 'https://github.com/o/r';
      if (slot.endsWith('_url')) return `https://example.com/${slot}`;
      return slot.replace(/_/g, '-');
    });
}
// The files a filled template links to: one per *_path or *_file slot, plus CONTRIBUTING.md.
function filesFor(text) {
  const files = { 'CONTRIBUTING.md': '' };
  for (const m of text.matchAll(/\{\{(\w+_(?:path|file))\}\}/g)) files[m[1].replace(/_/g, '-')] = '';
  return files;
}
const templateText = (name) => readFileSync(join(ROOT, 'templates', name), 'utf8');
const fillTemplate = (name, overrides) => fill(templateText(name), overrides);

for (const name of ['README.full.md', 'README.full-tasks.md']) {
  test(`${name}, filled, passes the full track and fails the lean track`, () => {
    const files = filesFor(templateText(name));
    const full = checkFull(fillTemplate(name), files);
    assert.equal(full.status, 0, full.out);
    assert.equal(check(fillTemplate(name), files).status, 1);
  });
}

test('the licence link of README.full-tasks.md follows the licence file the project has', () => {
  const readme = fillTemplate('README.full-tasks.md', { license_file: 'LICENSE.md' });
  const files = { ...filesFor(templateText('README.full-tasks.md')), 'LICENSE.md': '' };
  delete files['license-file'];
  const r = checkFull(readme, files);
  assert.equal(r.status, 0, r.out);
});

// The snippet of one variant of a block file, with its reference definitions split off.
function snippet(block, variant) {
  const text = readFileSync(join(ROOT, 'blocks', `${block}.md`), 'utf8');
  const start = text.indexOf(`## variant: ${variant}\n`);
  assert.notEqual(start, -1, `${block} · ${variant}`);
  const open = text.indexOf('````markdown\n', start) + '````markdown\n'.length;
  const lines = text.slice(open, text.indexOf('\n````', open)).split('\n');
  const isDef = (l) => /^\[[^\]]+\]:\s/.test(l);
  return { body: lines.filter((l) => !isDef(l)), defs: lines.filter(isDef) };
}

// Put a variant in place of the block of the same id in a template, as rule 6 and 7 of blocks/INDEX.md say:
// the snippet replaces the marker and the lines up to the next blank line, its definitions join the reference list
// (a label already there is kept once), and definitions nothing uses any more are deleted.
function compose(template, block, variant) {
  const lines = readFileSync(join(ROOT, 'templates', template), 'utf8').split('\n');
  const at = lines.findIndex((l) => l.startsWith(`<!-- block:${block} `));
  assert.notEqual(at, -1, `${template} has no ${block} block`);
  let end = at;
  while (end < lines.length && lines[end].trim() !== '') end += 1;
  const { body, defs } = snippet(block, variant);
  const out = [...lines.slice(0, at), ...body.filter((l) => l.trim() !== ''), ...lines.slice(end)];
  const label = (l) => l.match(/^\[([^\]]+)\]:/)[1].toLowerCase();
  const have = new Set(out.filter((l) => /^\[[^\]]+\]:\s/.test(l)).map(label));
  for (const d of defs) if (!have.has(label(d))) out.push(d);
  const text = out.join('\n');
  return text
    .split('\n')
    .filter((l) => {
      if (!/^\[[^\]]+\]:\s/.test(l)) return true;
      const name = label(l).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\]\\[${name}\\]`, 'i').test(text);
    })
    .join('\n');
}

for (const template of ['README.full.md', 'README.full-tasks.md']) {
  for (const variant of ['project-shields', 'repo-stats', 'community']) {
    test(`badges · ${variant} composed into ${template} defines every link it uses`, () => {
      const text = compose(template, 'badges', variant);
      const r = checkFull(fill(text), filesFor(text));
      assert.equal(r.status, 0, r.out);
    });
  }
}

test('contributing · invitation composed into README.full.md defines its link', () => {
  const text = compose('README.full.md', 'contributing', 'invitation');
  const r = checkFull(fill(text), filesFor(text));
  assert.equal(r.status, 0, r.out);
});

test('a full-track variant that leaves a link to a template definition fails', () => {
  const r = checkRepoCopy({ 'blocks/contributing.md': { from: '\n[contributing]: CONTRIBUTING.md\n', to: '\n' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/contributing\.md:\d+: reference link \[contributing\] is used but not defined in the snippet \(full-track variants define their own\)$/m);
});

test('the othneildrew layout keeps its six top badges and eight built-with badges', () => {
  const readme = fillTemplate('README.full.md').replace(
    /^\* \[!\[tech-3\]\[tech-3-badge\]\]\[tech-3-url\]$/m,
    range(6).map((n) => `* [![t${n}][tech-3-badge]][tech-3-url]`).join('\n'),
  );
  assert.equal((readme.match(/\[tech-3-badge\]\]/g) || []).length, 6);
  const r = checkFull(readme, filesFor(templateText('README.full.md')));
  assert.equal(r.status, 0, r.out);
});

test('a fifth variant in a block without an exception fails', () => {
  const extra = ['', '## variant: x', '', '````markdown', '<!-- block:architecture · x -->', 'x', '````', ''].join('\n');
  const more = (n) => Array.from({ length: n }, () => extra).join('');
  const r = checkRepoCopy({ 'blocks/architecture.md': { from: /\n$/, to: `\n${more(2)}` } });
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

// Images in HTML that span several lines, <picture> sources and workflow badge hosts.

const imgLines = (url) => `<img\n  src="${url}"\n  alt="b"\n/>`;

test('badges in multi-line <img> tags are counted on both tracks', () => {
  const lean = check(range(5).map((n) => imgLines(`https://img.shields.io/badge/b-${n}-green`)).join('\n') + '\n');
  assert.equal(lean.status, 1);
  assert.match(lean.out, /: 5 badges, cap is 4$/m);
  const full = checkFull(range(7).map((n) => imgLines(`https://img.shields.io/badge/b-${n}-green`)).join('\n') + '\n');
  assert.equal(full.status, 1);
  assert.match(full.out, /: 7 status badges, cap is 6 \(full track\)$/m);
});

test('built-with badges in multi-line <img> tags are counted', () => {
  const stack = range(13).map((n) => `* ${imgLines(`https://img.shields.io/badge/t-${n}-blue`)}`);
  const r = checkFull(['<!-- block:built-with · badge list -->', '### Built With', '', ...stack, ''].join('\n'));
  assert.equal(r.status, 1);
  assert.match(r.out, /: 13 built-with badges, cap is 12 \(full track\)$/m);
});

test('a <source srcset> from a host off the allow-list fails both tracks', () => {
  const readme = ['<picture>', '  <source media="(prefers-color-scheme: dark)"', '    srcset="https://cards.example.org/dark.svg">', '  <img src="x" alt="logo">', '</picture>', ''].join('\n');
  for (const r of [check(readme, { x: '' }), checkFull(readme, { x: '' })]) {
    assert.equal(r.status, 1);
    assert.match(r.out, /^README\.md:2: image host is not .*: https:\/\/cards\.example\.org\/dark\.svg$/m);
  }
});

test('a workflow badge path on a host other than github.com fails both tracks', () => {
  const good = '![CI](https://github.com/o/r/actions/workflows/ci.yml/badge.svg)\n';
  assert.equal(check(good).status, 0);
  const bad = '![CI](https://example.org/o/r/actions/workflows/ci.yml/badge.svg)\n';
  for (const r of [check(bad), checkFull(bad)]) {
    assert.equal(r.status, 1);
    assert.match(r.out, /^README\.md:1: image host is not .*example\.org/m);
  }
});

test('a style attribute on its own line of a multi-line tag fails', () => {
  const r = check('<img\n  src="x"\n  style="width:1px"\n  alt="a">\n', { x: '' });
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: disallowed HTML attribute \(style, class or id\)$/m);
});

// Counts and track rules the catalog states.

test('a second hero image fails', () => {
  const readme = ['<!-- block:hero · x -->', '<img src="x" alt="logo">', '<img src="x" alt="banner">', '# P', ''].join('\n');
  const r = check(readme, { x: '' });
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:3: 2 hero images, cap is 1$/m);
});

test('a fifth live widget fails the full track; avatars and skill icons are not widgets', () => {
  const card = (n) => `![c${n}](https://github-stats-extended.vercel.app/api?username=u${n})`;
  const fixed = ['![a](https://github.com/octocat.png)', '<img src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/c/c.png" alt="C">'];
  assert.equal(checkFull([...range(4).map(card), ...fixed, ''].join('\n')).status, 0);
  const r = checkFull([...range(5).map(card), ''].join('\n'));
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:5: 5 live widgets, cap is 4 \(full track\)$/m);
});

test('a profile block marker fails a project README on both tracks', () => {
  for (const r of [check('<!-- block:profile · intro -->\ntext\n'), checkFull('<!-- block:profile · intro -->\ntext\n')]) {
    assert.equal(r.status, 1);
    assert.match(r.out, /^README\.md:1: block "profile" belongs to the profile track; a project README cannot use it$/m);
  }
});

test('the back-to-top anchor fails the lean track and may appear once on the full track', () => {
  const lean = check('<a id="readme-top"></a>\n');
  assert.equal(lean.status, 1);
  assert.match(lean.out, /^README\.md:1: the back-to-top anchor belongs to the full track/m);
  const twice = checkFull('<a id="readme-top"></a>\n<a name="readme-top"></a>\n');
  assert.equal(twice.status, 1);
  assert.match(twice.out, /^README\.md:2: second back-to-top anchor/m);
  assert.equal(checkFull('<a name="readme-top"></a>\n').status, 0);
});

test('one back-to-top link per ## section, plus one at the end of a built-with subsection', () => {
  const top = '<p align="right">(<a href="#readme-top">back to top</a>)</p>';
  const ok = ['<a id="readme-top"></a>', '## About', '', top, '', '<!-- block:built-with · badge list -->', '### Built With', '', top, '', '## Next', '', top, ''];
  assert.equal(checkFull(ok.join('\n')).status, 0);
  const r = checkFull(['<a id="readme-top"></a>', '## About', '', top, '', top, ''].join('\n'));
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:6: second back-to-top link in this "##" section, cap is 1$/m);
});

test('a URL defined under two labels fails', () => {
  const r = check('[a][one] [b][two]\n\n[one]: https://example.com/x\n[two]: https://example.com/x\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:4: URL of \[two\] is already defined as \[one\]: https:\/\/example\.com\/x$/m);
});

test('a live-widget cap in the catalog that differs from the script fails', () => {
  const r = checkRepoCopy({ 'blocks/INDEX.md': { from: '<= 4 live widgets (override 3)', to: '<= 5 live widgets (override 3)' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:\d+: live widget cap is 5 here but 4 in scripts\/check\.mjs$/m);
});

// Badge classes on the full track (blocks/INDEX.md, override 2).

const linkedin = '[![LinkedIn][linkedin-shield]][linkedin-url]';
const linkedinDefs = '[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin\n[linkedin-url]: https://linkedin.com/in/someone\n';

test('a LinkedIn badge is a social badge on the full track, next to six status badges', () => {
  const r = checkFull([...range(6).map(badge), linkedin, '', linkedinDefs].join('\n'));
  assert.equal(r.status, 0, r.out);
});

test('a LinkedIn badge still counts against the lean badge cap', () => {
  const r = check([...range(4).map(badge), linkedin, '', linkedinDefs].join('\n'));
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:5: 5 badges, cap is 4$/m);
});

test('a sixth social or contact badge fails the full track', () => {
  const contact = (n) => `<a href="mailto:EMAIL" title="Mail ${n}">\n  <img src="https://img.shields.io/badge/-Mail${n}-red?style=flat-square" alt="Mail ${n}"/></a>`;
  const r = checkFull(range(6).map(contact).join('\n') + '\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:12: 6 social or contact badges, cap is 5 \(full track\)$/m);
});

test('a followers badge and a badge linked to a GitHub user page are social badges', () => {
  const lines = [
    ...range(6).map(badge),
    '![Followers](https://img.shields.io/github/followers/someone?label=follow&style=social)',
    '[![GitHub](https://img.shields.io/badge/-GitHub-black)](https://github.com/someone)',
  ];
  const r = checkFull(lines.join('\n') + '\n');
  assert.equal(r.status, 0, r.out);
});

test('a badge linked to a repository page stays a status badge', () => {
  const lines = [...range(6).map(badge), '[![Stars](https://img.shields.io/github/stars/o/r)](https://github.com/o/r/stargazers)'];
  const r = checkFull(lines.join('\n') + '\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:7: 7 status badges, cap is 6 \(full track\)$/m);
});

test('a social or contact cap in the catalog that differs from the script fails', () => {
  const r = checkRepoCopy({ 'blocks/INDEX.md': { from: '5 social or contact badges, 10', to: '7 social or contact badges, 10' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/INDEX\.md:\d+: full-track social or contact badge cap is 7 here but 5 in scripts\/check\.mjs$/m);
});

test('an id on a tag left open at the end of its line fails the lean track', () => {
  const r = check('<img id="x" alt="x" src="shot.png"\n', { 'shot.png': '' });
  assert.equal(r.status, 1);
  assert.match(r.out, /^README\.md:1: disallowed HTML attribute \(style, class or id\)$/m);
});

test('the back-to-top anchor fails the lean track and passes the full track', () => {
  const readme = '<a id="readme-top"></a>\n';
  const lean = check(readme);
  assert.equal(lean.status, 1);
  assert.match(lean.out, /^README\.md:1: disallowed HTML attribute \(style, class or id\)$/m);
  assert.equal(checkFull(readme).status, 0);
});

test('the back-to-top anchor in the core README template fails the repository check', () => {
  const r = checkRepoCopy({ 'templates/README.core.md': { from: /\n/, to: '\n<a id="readme-top"></a>\n' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^templates\/README\.core\.md:2: disallowed HTML attribute \(style, class or id\)$/m);
});

test('the back-to-top anchor in the core profile template fails the repository check', () => {
  const r = checkRepoCopy({ 'templates/PROFILE.core.md': { from: /\n/, to: '\n<a id="readme-top"></a>\n' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^templates\/PROFILE\.core\.md:2: disallowed HTML attribute \(style, class or id\)$/m);
});

test('the back-to-top anchor in a lean snippet fails the repository check', () => {
  const r = checkRepoCopy({ 'blocks/features.md': { from: /(<!-- block:features[^\n]*\n)/, to: '$1<a id="readme-top"></a>\n' } });
  assert.equal(r.status, 1);
  assert.match(r.out, /^blocks\/features\.md:\d+: disallowed HTML attribute \(style, class or id\)$/m);
});
