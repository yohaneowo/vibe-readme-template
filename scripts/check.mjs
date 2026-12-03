#!/usr/bin/env node
// Structural checks for this kit and for READMEs composed with it. Zero dependencies.
//
//   node scripts/check.mjs                      check this repository
//   node scripts/check.mjs --readme <path> ...  check only the given README files
//   --track lean|full                           caps to apply in --readme mode (default: lean)
//   --allow "<phrase>"                          allow a proper name that contains a listed word (--readme mode)
//
// --readme checks project-track READMEs only. The lean track is for READMEs built from templates/README.core.md,
// the full track for READMEs built from templates/README.full*.md. A profile README has its own caps in
// blocks/INDEX.md (rule 9 and the "profile" row); check those by reading, because this script applies the project caps.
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
  fullTemplateLines: 220,
  readmeLines: 180,
  badges: 4,
  heroImages: 1,
  optionalBlocks: 3,
  variantsPerBlock: 4,
  notesPerVariant: 3,
};

// Full-track caps (blocks/INDEX.md, rule 3).
const FULL = {
  readmeLines: 300,
  badges: 6,
  builtWithBadges: 12,
  blocks: 10,
};

// Variant caps that differ from CAPS.variantsPerBlock (blocks/INDEX.md, rule 10).
const VARIANT_CAPS = { badges: 6, callouts: 7, credits: 7, demo: 5, hero: 5, profile: 14, quickstart: 6, 'stats-cards': 6 };

// Mirrors of blocks/INDEX.md, the normative source. checkRepo() fails when the catalog disagrees.
const OPTIONAL_IDS = ['demo', 'features', 'architecture', 'compat', 'callouts', 'credits'];
const FULL_IDS = ['toc', 'back-to-top', 'about', 'built-with', 'roadmap', 'contributing', 'contact', 'stats-cards', 'map'];

// Badge hosts allowed by blocks/INDEX.md, global rule 5. An image from one of these counts as a badge.
const BADGE_URLS = [
  /^https:\/\/img\.shields\.io\//i,
  /\/actions\/workflows\/[^/]+\/badge\.svg(?:[?#]|$)/i,
  /^https:\/\/zenodo\.org\/badge\//i,
];

// Live third-party widget hosts allowed on the full track only (blocks/INDEX.md, global rule 5).
const WIDGET_URLS = [
  /^https:\/\/github-stats-extended\.vercel\.app\/api\b/i,
  /^https:\/\/streak-stats\.demolab\.com\//i,
  /^https:\/\/komarev\.com\/ghpvc\//i,
  /^https:\/\/contrib\.rocks\/image\?/i,
  /^https:\/\/github\.com\/[^/?#]+\.png$/i,
  /^https:\/\/raw\.githubusercontent\.com\/github\/explore\//i,
];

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

// Reference definition: [label]: url  or  [label]: <url with spaces>
const DEF_RE = /^ {0,3}\[([^\]]+)\]:\s*(?:<([^>]*)>|(\S+))/;
const norm = (label) => label.trim().toLowerCase().replace(/\s+/g, ' ');

function collectRefs(masked) {
  const defs = new Map(); // label -> { line, url }
  const used = new Map(); // label -> first line
  const body = [];
  masked.forEach((line, i) => {
    const d = line.match(DEF_RE);
    if (d) {
      const label = norm(d[1]);
      if (!defs.has(label)) defs.set(label, { line: i + 1, url: d[2] !== undefined ? d[2] : d[3] });
      body.push('');
    } else {
      body.push(line);
    }
  });
  body.forEach((line, i) => {
    // Full and collapsed references: [text][label], ![alt][label], [label][]. Innermost first, so the
    // outer reference of a nested link such as [![alt][img]][url] is seen once the inner one is reduced.
    let text = line;
    for (let pass = 0; pass < 8; pass += 1) {
      const before = text;
      text = text.replace(/!?\[([^\[\]]*)\]\[([^\[\]]*)\]/g, (_, a, b) => {
        const label = norm(b === '' ? a : b);
        if (label && !used.has(label)) used.set(label, { line: i + 1, explicit: true });
        return 'x';
      });
      text = text.replace(/!?\[[^\[\]]*\]\((?:<[^>]*>|[^()\s]*)(?:\s+"[^"]*")?\s*\)/g, 'x');
      if (text === before) break;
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

// HTML attribute value in double quotes, single quotes or unquoted.
const attr = (name) => new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'gi');
const attrValue = (m) => (m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[3]);

function checkRelativeTargets(file, masked, defs, root) {
  const dir = dirname(file);
  const targets = [];
  for (const d of defs.values()) targets.push({ line: d.line, target: d.url });
  masked.forEach((line, i) => {
    if (DEF_RE.test(line)) return;
    for (const m of line.matchAll(/\]\(\s*(?:<([^>]*)>|([^)\s]+))/g)) targets.push({ line: i + 1, target: m[1] !== undefined ? m[1] : m[2] });
    for (const m of line.matchAll(attr('(?:src|href)'))) targets.push({ line: i + 1, target: attrValue(m) });
    for (const m of line.matchAll(attr('srcset'))) {
      for (const part of attrValue(m).split(',')) targets.push({ line: i + 1, target: part.trim().split(/\s+/)[0] });
    }
  });
  for (const { line, target } of targets) {
    if (!isRelativeTarget(target) || target.includes('{{')) continue;
    const raw = target.split('#')[0].split('?')[0];
    if (raw === '') continue;
    let decoded = null;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      // Not valid percent-encoding, for example a bare "%": try the path as written.
    }
    const toAbs = (p) => (p.startsWith('/') ? join(root, p) : resolve(dir, p));
    const found = [decoded, raw].some((p) => p !== null && existsSync(toAbs(p)));
    if (!found) fail(file, line, `relative link target does not exist: ${target}`);
  }
}

// Every image in a line (Markdown inline, Markdown reference, HTML <img>) with its resolved URL.
function imageUrls(line, defs) {
  const urls = [];
  for (const m of line.matchAll(/!\[[^\[\]]*\]\(\s*(?:<([^>]*)>|([^)\s]+))/g)) urls.push(m[1] !== undefined ? m[1] : m[2]);
  for (const m of line.matchAll(/!\[([^\[\]]*)\]\[([^\[\]]*)\]/g)) {
    const d = defs.get(norm(m[2] === '' ? m[1] : m[2]));
    if (d) urls.push(d.url);
  }
  for (const m of line.matchAll(/!\[([^\[\]]+)\](?![\[(])/g)) {
    const d = defs.get(norm(m[1]));
    if (d) urls.push(d.url);
  }
  for (const tag of line.matchAll(/<img\b[^>]*>/gi)) {
    for (const m of tag[0].matchAll(attr('src'))) urls.push(attrValue(m));
  }
  return urls;
}

// The one id the kit allows: the anchor of the back-to-top block.
const README_TOP = /<a id="readme-top"><\/a>/g;

function checkHtml(file, lines) {
  lines.forEach((line, i) => {
    const text = line.replace(README_TOP, '');
    if (/<(script|iframe|style)\b/i.test(text)) fail(file, i + 1, 'disallowed HTML element');
    if (/<[a-z][^>]*\s(style|class|id)\s*=/i.test(text)) fail(file, i + 1, 'disallowed HTML attribute (style, class or id)');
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

// Lines that belong to a built-with block: from its marker to the next block marker or to the next heading after its own.
function builtWithLines(masked) {
  const inside = new Set();
  let open = false;
  let headings = 0;
  masked.forEach((line, i) => {
    if (/<!--\s*block:/.test(line)) {
      open = /<!--\s*block:built-with\b/.test(line);
      headings = 0;
    } else if (open && /^ {0,3}#{1,6}\s/.test(line)) {
      headings += 1;
      if (headings > 1) open = false;
    }
    if (open) inside.add(i);
  });
  return inside;
}

function checkReadme(file, root, allow = [], track = 'lean') {
  const full = track === 'full';
  const lines = read(file);
  const masked = maskCode(lines);
  const lineCap = full ? FULL.readmeLines : CAPS.readmeLines;
  if (lines.length > lineCap) fail(file, lines.length, `${lines.length} lines, cap is ${lineCap}${full ? ' (full track)' : ''}`);
  lines.forEach((line, i) => {
    if (line.includes('{{')) fail(file, i + 1, 'unfilled "{{" slot');
    if (/<!--\s*slot:/.test(line)) fail(file, i + 1, '"slot:" comment left in place');
  });
  const defs = checkRefs(file, masked);
  // Images: badges from an allowed badge host (linked or not), widgets from an allowed host on the full track,
  // relative paths to committed files. Any other absolute image URL fails.
  const stack = full ? builtWithLines(masked) : new Set();
  const counts = { badges: 0, builtWith: 0 };
  const firstOver = { badges: 0, builtWith: 0 };
  const caps = { badges: full ? FULL.badges : CAPS.badges, builtWith: FULL.builtWithBadges };
  masked.forEach((line, i) => {
    if (DEF_RE.test(line)) return;
    for (const url of imageUrls(line, defs)) {
      if (BADGE_URLS.some((re) => re.test(url))) {
        const kind = stack.has(i) ? 'builtWith' : 'badges';
        counts[kind] += 1;
        if (counts[kind] === caps[kind] + 1) firstOver[kind] = i + 1;
      } else if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) {
        if (full && WIDGET_URLS.some((re) => re.test(url))) continue;
        const where = full ? 'on the allow-list in blocks/INDEX.md' : 'allowed on the lean track';
        fail(file, i + 1, `image host is not ${where}: ${url}`);
      }
    }
  });
  if (counts.badges > caps.badges) {
    fail(file, firstOver.badges, `${counts.badges} ${full ? 'status badges' : 'badges'}, cap is ${caps.badges}${full ? ' (full track)' : ''}`);
  }
  if (counts.builtWith > caps.builtWith) {
    fail(file, firstOver.builtWith, `${counts.builtWith} built-with badges, cap is ${caps.builtWith} (full track)`);
  }
  // Blocks: each used block keeps its marker, so markers are counted.
  const markerRe = new RegExp(`<!--\\s*block:(${[...OPTIONAL_IDS, ...FULL_IDS].join('|')})(?![\\w-])`, 'g');
  let optional = 0;
  let overLine = 0;
  const distinct = new Set();
  masked.forEach((line, i) => {
    for (const m of line.matchAll(markerRe)) {
      const id = m[1];
      if (!full) {
        if (FULL_IDS.includes(id)) {
          fail(file, i + 1, `block "${id}" belongs to the full track; check with --track full`);
          continue;
        }
        optional += 1;
        if (optional === CAPS.optionalBlocks + 1) overLine = i + 1;
      } else if (!distinct.has(id)) {
        distinct.add(id);
        if (distinct.size === FULL.blocks + 1) overLine = i + 1;
      }
    }
  });
  if (!full && optional > CAPS.optionalBlocks) fail(file, overLine, `${optional} optional blocks, cap is ${CAPS.optionalBlocks}`);
  if (full && distinct.size > FULL.blocks) fail(file, overLine, `${distinct.size} non-hook blocks, cap is ${FULL.blocks} (full track)`);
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
  const ids = new Map(); // id -> { line, kind }
  read(file).forEach((line, i) => {
    const m = line.match(/^\|\s*([a-z][a-z0-9-]*)\s*\|\s*([a-z]+)\s*\|/);
    if (m && m[1] !== 'id') ids.set(m[1], { line: i + 1, kind: m[2] });
  });
  return ids;
}

// A cap number repeated in another file must equal the one in CAPS.
function checkMirror(file, re, cap, what) {
  const lines = read(file);
  const i = lines.findIndex((l) => re.test(l));
  if (i < 0) return fail(file, 1, `cannot find the ${what} cap`);
  const n = Number(lines[i].match(re)[1]);
  if (n !== cap) fail(file, i + 1, `${what} cap is ${n} here but ${cap} in scripts/check.mjs`);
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
  const cap = VARIANT_CAPS[id] || CAPS.variantsPerBlock;
  if (variants > cap) fail(file, 1, `${variants} variants, cap is ${cap}`);
}

// Templates of the full project track. Their headers mirror the full-track caps.
const FULL_TEMPLATES = ['README.full.md', 'README.full-tasks.md'];

// Rule 10 of blocks/INDEX.md: "Variants per block file: at most N, except id N, id N, ...". Must equal the script's caps.
function checkVariantCaps(index) {
  const lines = read(index);
  const i = lines.findIndex((l) => /Variants per block file: at most \d+/.test(l));
  if (i < 0) return fail(index, 1, 'cannot find the variant cap rule');
  const m = lines[i].match(/at most (\d+)(?:, except (.*?))?\.?\s*$/);
  if (Number(m[1]) !== CAPS.variantsPerBlock) {
    fail(index, i + 1, `variant cap is ${m[1]} here but ${CAPS.variantsPerBlock} in scripts/check.mjs`);
  }
  const listed = {};
  for (const part of (m[2] || '').split(',')) {
    const e = part.trim().match(/^([a-z][a-z0-9-]*) (\d+)$/);
    if (e) listed[e[1]] = Number(e[2]);
  }
  const show = (o) => Object.keys(o).sort().map((k) => `${k} ${o[k]}`).join(', ');
  if (show(listed) !== show(VARIANT_CAPS)) {
    fail(index, i + 1, `variant cap exceptions are "${show(listed)}" here but "${show(VARIANT_CAPS)}" in scripts/check.mjs`);
  }
}

function checkRepo() {
  const p = (...parts) => join(ROOT, ...parts);

  checkLineCap(p('templates', 'README.core.md'), CAPS.coreLines);
  checkLineCap(p('agent', 'COMPOSE.md'), CAPS.composerLines);
  checkLineCap(p('templates', 'PROFILE.core.md'), CAPS.profileCoreLines);
  for (const t of FULL_TEMPLATES) checkLineCap(p('templates', t), CAPS.fullTemplateLines);
  checkLineCap(p('templates', 'PROFILE.full.md'), CAPS.fullTemplateLines);

  // Templates: every reference link defined and used.
  const templateDefs = (names) => {
    const all = new Set();
    for (const t of names) {
      if (!existsSync(p('templates', t))) continue;
      checkHtml(p('templates', t), read(p('templates', t)));
      for (const label of checkRefs(p('templates', t), maskCode(read(p('templates', t)))).keys()) all.add(label);
    }
    return all;
  };
  const coreDefs = templateDefs(['README.core.md', ...FULL_TEMPLATES]);
  const profileDefs = templateDefs(['PROFILE.core.md', 'PROFILE.full.md']);

  // Catalog: INDEX rows and block files match one to one.
  const index = p('blocks', 'INDEX.md');
  const ids = blockIdsFromIndex(index);
  const files = readdirSync(p('blocks')).filter((f) => f.endsWith('.md') && f !== 'INDEX.md');
  for (const [id, { line }] of ids) {
    if (!files.includes(`${id}.md`)) fail(index, line, `catalog row "${id}" has no blocks/${id}.md`);
  }
  const optionalInIndex = [...ids].filter(([, r]) => r.kind === 'optional').map(([id]) => id);
  if (optionalInIndex.sort().join(',') !== [...OPTIONAL_IDS].sort().join(',')) {
    fail(index, 1, `optional ids in the catalog (${optionalInIndex.join(', ')}) differ from OPTIONAL_IDS in scripts/check.mjs`);
  }
  const fullInIndex = [...ids].filter(([, r]) => r.kind === 'full').map(([id]) => id);
  if (fullInIndex.sort().join(',') !== [...FULL_IDS].sort().join(',')) {
    fail(index, 1, `full ids in the catalog (${fullInIndex.join(', ')}) differ from FULL_IDS in scripts/check.mjs`);
  }
  checkVariantCaps(index);

  // Caps repeated outside the catalog mirror scripts/check.mjs, which mirrors the catalog.
  const core = p('templates', 'README.core.md');
  checkMirror(core, /(\d+) badges/, CAPS.badges, 'badge');
  checkMirror(core, /(\d+) hero images?\b/, CAPS.heroImages, 'hero image');
  checkMirror(core, /(\d+) optional blocks/, CAPS.optionalBlocks, 'optional block');
  checkMirror(core, /(\d+) lines after assembly/, CAPS.readmeLines, 'README line');
  checkMirror(index, /Optional blocks: at most (\d+) per README/, CAPS.optionalBlocks, 'optional block');
  checkMirror(index, /README is at most (\d+) lines/, CAPS.readmeLines, 'README line');
  checkMirror(index, /^\| badges \|.*\| <= (\d+) \(profile/, CAPS.badges, 'badge');
  checkMirror(index, /^\| hero \|.*\| (\d+) images?, rendered height/, CAPS.heroImages, 'hero image');
  checkMirror(p('agent', 'COMPOSE.md'), /Optional blocks: at most (\d+)/, CAPS.optionalBlocks, 'optional block');
  checkMirror(index, /Full track: at most (\d+) status badges/, FULL.badges, 'full-track status badge');
  checkMirror(index, /Full track: at most \d+ status badges, (\d+) built-with badges/, FULL.builtWithBadges, 'full-track built-with badge');
  checkMirror(index, /Full track: .*, (\d+) non-hook blocks/, FULL.blocks, 'full-track block');
  checkMirror(index, /Full track: .* and (\d+) lines per README/, FULL.readmeLines, 'full-track README line');
  for (const t of FULL_TEMPLATES) {
    const f = p('templates', t);
    if (!existsSync(f)) continue;
    checkMirror(f, /(\d+) status badges ·/, FULL.badges, 'full-track status badge');
    checkMirror(f, /(\d+) built-with badges ·/, FULL.builtWithBadges, 'full-track built-with badge');
    checkMirror(f, /(\d+) hero images? ·/, CAPS.heroImages, 'hero image');
    checkMirror(f, /(\d+) non-hook blocks ·/, FULL.blocks, 'full-track block');
    checkMirror(f, /(\d+) lines after assembly/, FULL.readmeLines, 'full-track README line');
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
  let track = 'lean';
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--track') {
      track = argv[++i];
      if (track !== 'lean' && track !== 'full') {
        console.error(`unknown track: ${track} (use lean or full)`);
        process.exit(2);
      }
    } else if (argv[i] === '--readme') {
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
      else checkReadme(f, dirname(f), allow, track);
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
