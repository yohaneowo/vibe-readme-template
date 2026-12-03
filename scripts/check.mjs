#!/usr/bin/env node
// Structural checks for this kit and for READMEs composed with it. Zero dependencies.
//
//   node scripts/check.mjs                      check this repository
//   node scripts/check.mjs --readme <path> ...  check only the given README files
//   --allow "<phrase>"                          allow a proper name that contains a listed word (--readme mode)
//
// Prints one line per failure as "file:line: message" and exits 1 if there is any failure.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const CAPS = {
  coreLines: 120,
  composerLines: 45,
  profileCoreLines: 40,
  readmeLines: 180,
  badges: 4,
  variantsPerBlock: 4,
  notesPerVariant: 3,
};

const BANNED = [
  'fast', 'powerful', 'seamless', 'robust', 'modern',
  'simple', 'easy', 'revolutionary', 'blazing', 'cutting-edge',
];

// Per-file allowlist for proper names that contain a listed word, keyed by path from the repo root.
// Example: 'examples/cli-node/README.md': ['Fast Company'].
const ALLOW = {};

const failures = [];
const filesRead = new Set();

const show = (file) => relative(process.cwd(), file).split(sep).join('/') || file;
const fail = (file, line, msg) => failures.push({ file: show(file), line, msg });

function read(file) {
  filesRead.add(resolve(file));
  const lines = readFileSync(file, 'utf8').replace(/\r/g, '').split('\n');
  if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

// Blank out fenced code blocks (fence lines included) and inline code spans, keeping line numbers.
function maskCode(lines) {
  const out = [];
  let fence = null;
  for (const line of lines) {
    const m = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
      out.push('');
      continue;
    }
    if (m) {
      fence = m[1];
      out.push('');
      continue;
    }
    out.push(line.replace(/(`+)(?:(?!\1).)+?\1/g, (s) => ' '.repeat(s.length)));
  }
  return out;
}

const DEF_RE = /^ {0,3}\[([^\]]+)\]:\s*(\S+)/;
const norm = (label) => label.trim().toLowerCase().replace(/\s+/g, ' ');

function collectRefs(masked) {
  const defs = new Map(); // label -> { line, url }
  const used = new Map(); // label -> first line
  const body = [];
  masked.forEach((line, i) => {
    const d = line.match(DEF_RE);
    if (d) {
      const label = norm(d[1]);
      if (!defs.has(label)) defs.set(label, { line: i + 1, url: d[2] });
      body.push('');
    } else {
      body.push(line);
    }
  });
  body.forEach((line, i) => {
    // Full and collapsed references: [text][label], ![alt][label], [label][]
    for (const m of line.matchAll(/\[([^\[\]]*)\]\[([^\[\]]*)\]/g)) {
      const label = norm(m[2] === '' ? m[1] : m[2]);
      if (label && !used.has(label)) used.set(label, { line: i + 1, explicit: true });
    }
    // Shortcut references: [label] not followed by ( [ or :
    for (const m of line.matchAll(/\[([^\[\]]+)\](?![\[(:])/g)) {
      const label = norm(m[1]);
      if (defs.has(label) && !used.has(label)) used.set(label, { line: i + 1, explicit: false });
    }
  });
  return { defs, used };
}

function checkRefs(file, masked, { requireUsed = true, extraDefs = new Set() } = {}) {
  const { defs, used } = collectRefs(masked);
  for (const [label, u] of used) {
    if (u.explicit && !defs.has(label) && !extraDefs.has(label)) {
      fail(file, u.line, `reference link [${label}] is used but not defined`);
    }
  }
  if (requireUsed) {
    for (const [label, d] of defs) {
      if (!used.has(label)) fail(file, d.line, `reference link [${label}] is defined but not used`);
    }
  }
  return defs;
}

function isRelativeTarget(target) {
  return target !== '' && !target.startsWith('#') && !/^[a-z][a-z0-9+.-]*:/i.test(target) && !target.startsWith('//');
}

function checkRelativeTargets(file, masked, defs, root) {
  const dir = dirname(file);
  const targets = [];
  for (const d of defs.values()) targets.push({ line: d.line, target: d.url.replace(/^<|>$/g, '') });
  masked.forEach((line, i) => {
    if (DEF_RE.test(line)) return;
    for (const m of line.matchAll(/\]\(\s*<?([^)\s>]+)/g)) targets.push({ line: i + 1, target: m[1] });
    for (const m of line.matchAll(/\s(src|href)\s*=\s*"([^"]*)"/gi)) targets.push({ line: i + 1, target: m[2] });
    for (const m of line.matchAll(/\ssrcset\s*=\s*"([^"]*)"/gi)) {
      for (const part of m[1].split(',')) targets.push({ line: i + 1, target: part.trim().split(/\s+/)[0] });
    }
  });
  for (const { line, target } of targets) {
    if (!isRelativeTarget(target) || target.includes('{{')) continue;
    const clean = decodeURIComponent(target.split('#')[0].split('?')[0]);
    if (clean === '') continue;
    const abs = clean.startsWith('/') ? join(root, clean) : resolve(dir, clean);
    if (!existsSync(abs)) fail(file, line, `relative link target does not exist: ${target}`);
  }
}

function checkHtml(file, lines) {
  lines.forEach((line, i) => {
    if (/<(script|iframe|style)\b/i.test(line)) fail(file, i + 1, 'disallowed HTML element');
    if (/<[a-z][^>]*\s(style|class|id)\s*=/i.test(line)) fail(file, i + 1, 'disallowed HTML attribute (style, class or id)');
  });
}

function checkBannedWords(file, masked, allow) {
  const re = new RegExp(`\\b(${BANNED.map((w) => w.replace('-', '\\-')).join('|')})\\b`, 'gi');
  masked.forEach((line, i) => {
    let text = line;
    for (const phrase of allow) text = text.split(phrase).join(' ');
    for (const m of text.matchAll(re)) fail(file, i + 1, `banned word "${m[1]}"`);
  });
}

function checkReadme(file, root, allow = []) {
  const lines = read(file);
  const masked = maskCode(lines);
  if (lines.length > CAPS.readmeLines) fail(file, lines.length, `${lines.length} lines, cap is ${CAPS.readmeLines}`);
  lines.forEach((line, i) => {
    if (line.includes('{{')) fail(file, i + 1, 'unfilled "{{" slot');
    if (/<!--\s*slot:/.test(line)) fail(file, i + 1, '"slot:" comment left in place');
  });
  let badges = 0;
  let firstExtra = 0;
  masked.forEach((line, i) => {
    for (const _ of line.matchAll(/\[!\[/g)) {
      badges += 1;
      if (badges === CAPS.badges + 1) firstExtra = i + 1;
    }
  });
  if (badges > CAPS.badges) fail(file, firstExtra, `${badges} badges, cap is ${CAPS.badges}`);
  const defs = checkRefs(file, masked);
  checkRelativeTargets(file, masked, defs, root);
  checkHtml(file, masked);
  checkBannedWords(file, masked, allow);
}

function checkLineCap(file, cap) {
  if (!existsSync(file)) return fail(file, 0, 'file is missing');
  const n = read(file).length;
  if (n > cap) fail(file, n, `${n} lines, cap is ${cap}`);
}

function blockIdsFromIndex(file) {
  const ids = new Map();
  read(file).forEach((line, i) => {
    const m = line.match(/^\|\s*([a-z][a-z0-9-]*)\s*\|/);
    if (m && m[1] !== 'id') ids.set(m[1], i + 1);
  });
  return ids;
}

function checkBlockFile(file, id, extraDefs) {
  const lines = read(file);
  checkHtml(file, lines);
  let variants = 0;
  let i = 0;
  // Before the first variant: blank lines and one "# <id>" title only.
  while (i < lines.length && !lines[i].startsWith('## variant: ')) {
    if (lines[i].trim() !== '' && !/^# \S/.test(lines[i])) fail(file, i + 1, 'only a title may come before the first variant');
    i += 1;
  }
  while (i < lines.length) {
    const start = i;
    variants += 1;
    i += 1;
    let snippets = 0;
    let notes = 0;
    while (i < lines.length && !lines[i].startsWith('## variant: ')) {
      const open = lines[i].match(/^(`{3,}|~{3,})/);
      if (open) {
        snippets += 1;
        const fence = open[1];
        const fenceLine = i + 1; // 1-based line of the opening fence
        const body = [];
        i += 1;
        while (i < lines.length && !new RegExp(`^${fence[0] === '`' ? '`' : '~'}{${fence.length},}\\s*$`).test(lines[i])) {
          body.push(lines[i]);
          i += 1;
        }
        if (!new RegExp(`^<!-- block:${id}\\b`).test(body[0] || '')) {
          fail(file, fenceLine + 1, `snippet must start with "<!-- block:${id}" marker`);
        }
        const masked = maskCode(body);
        const { defs, used } = collectRefs(masked);
        for (const [label, u] of used) {
          if (u.explicit && !defs.has(label) && !extraDefs.has(label)) {
            fail(file, fenceLine + u.line, `reference link [${label}] is used but not defined in the snippet or the core template`);
          }
        }
        i += 1;
        continue;
      }
      if (lines[i].trim() !== '') notes += 1;
      i += 1;
    }
    if (snippets !== 1) fail(file, start + 1, `variant has ${snippets} fenced snippets, expected 1`);
    if (notes > CAPS.notesPerVariant) fail(file, start + 1, `variant has ${notes} note lines, cap is ${CAPS.notesPerVariant}`);
  }
  if (variants === 0) fail(file, 1, 'no "## variant:" sections');
  if (variants > CAPS.variantsPerBlock) fail(file, 1, `${variants} variants, cap is ${CAPS.variantsPerBlock}`);
}

function checkRepo() {
  const p = (...parts) => join(ROOT, ...parts);

  checkLineCap(p('templates', 'README.core.md'), CAPS.coreLines);
  checkLineCap(p('agent', 'COMPOSE.md'), CAPS.composerLines);
  checkLineCap(p('templates', 'PROFILE.core.md'), CAPS.profileCoreLines);

  // Templates: every reference link defined and used.
  const coreDefs = checkRefs(p('templates', 'README.core.md'), maskCode(read(p('templates', 'README.core.md'))));
  const profileDefs = checkRefs(p('templates', 'PROFILE.core.md'), maskCode(read(p('templates', 'PROFILE.core.md'))));
  for (const t of ['README.core.md', 'PROFILE.core.md']) checkHtml(p('templates', t), read(p('templates', t)));

  // Catalog: INDEX rows and block files match one to one.
  const index = p('blocks', 'INDEX.md');
  const ids = blockIdsFromIndex(index);
  const files = readdirSync(p('blocks')).filter((f) => f.endsWith('.md') && f !== 'INDEX.md');
  for (const [id, line] of ids) {
    if (!files.includes(`${id}.md`)) fail(index, line, `catalog row "${id}" has no blocks/${id}.md`);
  }
  for (const f of files) {
    const id = f.replace(/\.md$/, '');
    if (!ids.has(id)) fail(p('blocks', f), 1, `block file has no row in blocks/INDEX.md`);
    checkBlockFile(p('blocks', f), id, new Set(id === 'profile' ? profileDefs.keys() : coreDefs.keys()));
  }

  // Bridge rule: CLAUDE.md imports AGENTS.md on its first line.
  const claude = p('CLAUDE.md');
  if (!existsSync(claude) || read(claude)[0] !== '@AGENTS.md') fail(claude, 1, 'first line must be "@AGENTS.md"');

  // Composed READMEs.
  const readmes = [p('README.md')];
  for (const d of readdirSync(p('examples'), { withFileTypes: true })) {
    if (d.isDirectory() && existsSync(p('examples', d.name, 'README.md'))) readmes.push(p('examples', d.name, 'README.md'));
  }
  for (const f of readmes) {
    const key = relative(ROOT, f).split(sep).join('/');
    checkReadme(f, ROOT, ALLOW[key] || []);
  }
}

function main(argv) {
  const readmes = [];
  const allow = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--readme') {
      while (argv[i + 1] && !argv[i + 1].startsWith('--')) readmes.push(resolve(argv[++i]));
    } else if (argv[i] === '--allow') {
      allow.push(argv[++i]);
    } else {
      console.error(`unknown argument: ${argv[i]}`);
      process.exit(2);
    }
  }
  if (readmes.length > 0) {
    for (const f of readmes) {
      if (!existsSync(f)) fail(f, 0, 'file is missing');
      else checkReadme(f, dirname(f), allow);
    }
  } else {
    checkRepo();
  }
  failures.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
  for (const f of failures) console.log(`${f.file}:${f.line}: ${f.msg}`);
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  console.log(`check: ${plural(filesRead.size, 'file')} read, ${plural(failures.length, 'failure')}`);
  process.exit(failures.length > 0 ? 1 : 0);
}

main(process.argv.slice(2));
