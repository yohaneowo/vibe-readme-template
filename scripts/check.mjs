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
// blocks/INDEX.md (global rule 8, override 12 and the "profile" row); check those by reading, because this script applies
// the project caps. The full track follows the Legacy Compatibility Overrides of blocks/INDEX.md; the lean track does not.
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
  liveWidgets: 4,
  optionalBlocks: 3,
  variantsPerBlock: 4,
  notesPerVariant: 3,
};

// Full-track caps (blocks/INDEX.md, overrides 1 and 2).
const FULL = {
  readmeLines: 300,
  badges: 6,
  builtWithBadges: 12,
  socialBadges: 5,
  blocks: 10,
};

// Variant caps that differ from CAPS.variantsPerBlock (blocks/INDEX.md, override 13).
const VARIANT_CAPS = { badges: 6, callouts: 7, credits: 8, demo: 5, hero: 6, profile: 14, quickstart: 6, 'stats-cards': 6 };

// Mirrors of blocks/INDEX.md, the normative source. checkRepo() fails when the catalog disagrees.
const OPTIONAL_IDS = ['demo', 'features', 'architecture', 'compat', 'callouts', 'credits'];
const FULL_IDS = ['toc', 'back-to-top', 'about', 'built-with', 'roadmap', 'contributing', 'contact', 'stats-cards', 'map', 'contents'];
const PROFILE_IDS = ['profile'];

// Badge hosts allowed by blocks/INDEX.md, global rule 4. An image from one of these counts as a badge.
const BADGE_URLS = [
  /^https:\/\/img\.shields\.io\//i,
  /^https:\/\/github\.com\/[^/?#]+\/[^/?#]+\/actions\/workflows\/[^/?#]+\/badge\.svg(?:[?#]|$)/i,
  /^https:\/\/zenodo\.org\/badge\//i,
];

// Third-party image hosts allowed on the full track only (blocks/INDEX.md, override 3). Live widgets change with the
// data they show and count against the live-widget cap; fixed images (avatars, skill icons at a pinned commit) do not.
const LIVE_WIDGET_URLS = [
  /^https:\/\/github-stats-extended\.vercel\.app\/api\b/i,
  /^https:\/\/streak-stats\.demolab\.com\//i,
  /^https:\/\/komarev\.com\/ghpvc\//i,
  /^https:\/\/contrib\.rocks\/image\?/i,
];
const FIXED_IMAGE_URLS = [
  /^https:\/\/github\.com\/[^/?#]+\.png$/i,
  /^https:\/\/raw\.githubusercontent\.com\/github\/explore\//i,
];
const WIDGET_URLS = [...LIVE_WIDGET_URLS, ...FIXED_IMAGE_URLS];

// Social or contact badges (blocks/INDEX.md, override 2), counted apart on the full track only: a badge linked to mailto:,
// to one of these services or to a GitHub user page, or a followers badge. On the lean track they count as badges.
const SOCIAL_LINKS = [
  /^mailto:/i,
  /^https?:\/\/(?:www\.)?(?:linkedin\.com|twitter\.com|x\.com|facebook\.com|instagram\.com|wa\.me)(?:[/?#]|$)/i,
  /^https:\/\/github\.com\/[^/?#]+\/?$/i,
];
const SOCIAL_BADGE_URLS = [/^https:\/\/img\.shields\.io\/github\/followers\//i];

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
  // Rule 6 of blocks/INDEX.md: every URL is defined once.
  const byUrl = new Map();
  for (const [label, d] of defs) {
    if (byUrl.has(d.url)) fail(file, d.line, `URL of [${label}] is already defined as [${byUrl.get(d.url)}]: ${d.url}`);
    else byUrl.set(d.url, label);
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

// HTML tags that may span lines, each with the 0-based index of the line it starts on and its offset in the joined text.
function htmlTags(masked, names) {
  const text = masked.join('\n');
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) if (text[i] === '\n') starts.push(i + 1);
  const lineOf = (pos) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= pos) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };
  const tags = [];
  for (const m of text.matchAll(new RegExp(`<(${names})\\b[^>]*>`, 'gi'))) {
    tags.push({ index: lineOf(m.index), pos: m.index, tag: m[0], name: m[1].toLowerCase() });
  }
  return tags;
}

// A Markdown image wrapped in a link: [![alt][img]][label], [![alt](img)](url) and mixed forms.
const LINKED_IMAGE = /\[\s*!\[[^\[\]]*\](?:\[[^\[\]]*\]|\([^()]*\))\s*\](?:\[([^\[\]]*)\]|\(\s*(?:<([^>]*)>|([^()\s]+))[^()]*\))/g;

// Every image with its resolved URL, the 0-based line it starts on and the URL it links to (null when unlinked):
// Markdown inline and reference images, HTML <img> src and srcset, and <source> srcset candidates inside <picture>.
function images(masked, defs) {
  const out = [];
  const text = masked.join('\n');
  const starts = [];
  let offset = 0;
  for (const line of masked) {
    starts.push(offset);
    offset += line.length + 1;
  }
  // HTML <a> and </a> in document order: an image inside an open <a href> links to that href.
  const anchors = [...text.matchAll(/<(\/?)a\b[^>]*>/gi)].map((m) => ({
    pos: m.index,
    href: m[1] ? null : [...m[0].matchAll(attr('href'))].map(attrValue)[0] ?? null,
  }));
  const htmlLink = (pos) => {
    let link = null;
    for (const a of anchors) {
      if (a.pos >= pos) break;
      link = a.href;
    }
    return link;
  };
  masked.forEach((line, i) => {
    if (DEF_RE.test(line)) return;
    const linked = [];
    for (const m of line.matchAll(LINKED_IMAGE)) {
      const url = m[1] !== undefined ? defs.get(norm(m[1]))?.url ?? null : m[2] !== undefined ? m[2] : m[3];
      linked.push({ from: m.index, to: m.index + m[0].length, url });
    }
    const linkAt = (col) => {
      const r = linked.find((l) => l.from <= col && col < l.to);
      return r ? r.url : htmlLink(starts[i] + col);
    };
    for (const m of line.matchAll(/!\[[^\[\]]*\]\(\s*(?:<([^>]*)>|([^)\s]+))/g)) {
      out.push({ index: i, url: m[1] !== undefined ? m[1] : m[2], link: linkAt(m.index) });
    }
    for (const m of line.matchAll(/!\[([^\[\]]*)\]\[([^\[\]]*)\]/g)) {
      const d = defs.get(norm(m[2] === '' ? m[1] : m[2]));
      if (d) out.push({ index: i, url: d.url, link: linkAt(m.index) });
    }
    for (const m of line.matchAll(/!\[([^\[\]]+)\](?![\[(])/g)) {
      const d = defs.get(norm(m[1]));
      if (d) out.push({ index: i, url: d.url, link: linkAt(m.index) });
    }
  });
  for (const { index, pos, tag, name } of htmlTags(masked, 'img|source')) {
    const src = name === 'img' ? [...tag.matchAll(attr('src'))].map(attrValue) : [];
    const link = htmlLink(pos);
    for (const url of src) out.push({ index, url, link });
    for (const m of tag.matchAll(attr('srcset'))) {
      for (const part of attrValue(m).split(',')) {
        const url = part.trim().split(/\s+/)[0];
        // A srcset candidate is the same picture at another size or theme: checked for its host, counted only without a src.
        if (url) out.push({ index, url, link, alternate: src.length > 0 || name === 'source' });
      }
    }
  }
  return out.sort((a, b) => a.index - b.index);
}

// The anchor of the back-to-top block, in its two variants; allowed on the full track only (blocks/INDEX.md, override 7).
const README_TOP = /<a (?:id|name)="readme-top"><\/a>/g;

// Disallowed HTML, line by line (as on the lean track from the start) and in tags that span lines. allowTop is set only
// for full-track files: README.full*.md, blocks/back-to-top.md and READMEs checked with --track full.
function checkHtml(file, lines, { allowTop = false } = {}) {
  const reported = new Set();
  const report = (index, msg) => {
    if (reported.has(`${index}:${msg}`)) return;
    reported.add(`${index}:${msg}`);
    fail(file, index + 1, msg);
  };
  const ELEMENT = 'disallowed HTML element';
  const ATTRIBUTE = 'disallowed HTML attribute (style, class or id)';
  lines.forEach((line, i) => {
    const text = allowTop ? line.replace(README_TOP, '') : line;
    if (/<(script|iframe|style)\b/i.test(text)) report(i, ELEMENT);
    if (/<[a-z][^>]*\s(style|class|id)\s*=/i.test(text)) report(i, ATTRIBUTE);
  });
  for (const { index, tag } of htmlTags(lines, '[a-z][a-z0-9]*')) {
    if (allowTop && /^<a (?:id|name)="readme-top">$/.test(tag)) continue;
    if (/^<(script|iframe|style)\b/i.test(tag)) report(index, ELEMENT);
    if (/\s(style|class|id)\s*=/i.test(tag)) report(index, ATTRIBUTE);
  }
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

// Lines that belong to a hero block: from its marker to the next block marker or the next "##" heading.
function heroLines(masked) {
  const inside = new Set();
  let open = false;
  masked.forEach((line, i) => {
    if (/<!--\s*block:/.test(line)) open = /<!--\s*block:hero\b/.test(line);
    else if (/^ {0,3}#{2,6}\s/.test(line)) open = false;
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
  const hero = heroLines(masked);
  const counts = { badges: 0, builtWith: 0, social: 0, hero: 0, widgets: 0 };
  const firstOver = { badges: 0, builtWith: 0, social: 0, hero: 0, widgets: 0 };
  const caps = {
    badges: full ? FULL.badges : CAPS.badges,
    builtWith: FULL.builtWithBadges,
    social: FULL.socialBadges,
    hero: CAPS.heroImages,
    widgets: CAPS.liveWidgets,
  };
  // Badge classes (blocks/INDEX.md, override 2) on the full track only; on the lean track every badge counts against one cap.
  const badgeClass = (i, url, link) => {
    if (!full) return 'badges';
    if (stack.has(i)) return 'builtWith';
    if (SOCIAL_BADGE_URLS.some((re) => re.test(url)) || (link && SOCIAL_LINKS.some((re) => re.test(link)))) return 'social';
    return 'badges';
  };
  const count = (kind, i) => {
    counts[kind] += 1;
    if (counts[kind] === caps[kind] + 1) firstOver[kind] = i + 1;
  };
  for (const { index: i, url, link, alternate } of images(masked, defs)) {
    if (BADGE_URLS.some((re) => re.test(url))) {
      if (!alternate) count(badgeClass(i, url, link), i);
      continue;
    }
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) {
      if (full && WIDGET_URLS.some((re) => re.test(url))) {
        if (!alternate && LIVE_WIDGET_URLS.some((re) => re.test(url))) count('widgets', i);
        continue;
      }
      const where = full ? 'on the allow-list in blocks/INDEX.md' : 'allowed on the lean track';
      fail(file, i + 1, `image host is not ${where}: ${url}`);
      continue;
    }
    if (!alternate && hero.has(i)) count('hero', i);
  }
  if (counts.badges > caps.badges) {
    fail(file, firstOver.badges, `${counts.badges} ${full ? 'status badges' : 'badges'}, cap is ${caps.badges}${full ? ' (full track)' : ''}`);
  }
  if (counts.builtWith > caps.builtWith) {
    fail(file, firstOver.builtWith, `${counts.builtWith} built-with badges, cap is ${caps.builtWith} (full track)`);
  }
  if (counts.social > caps.social) {
    fail(file, firstOver.social, `${counts.social} social or contact badges, cap is ${caps.social} (full track)`);
  }
  if (counts.hero > caps.hero) fail(file, firstOver.hero, `${counts.hero} hero images, cap is ${caps.hero}`);
  if (counts.widgets > caps.widgets) fail(file, firstOver.widgets, `${counts.widgets} live widgets, cap is ${caps.widgets} (full track)`);
  // Blocks: each used block keeps its marker, so markers are counted.
  const markerRe = new RegExp(`<!--\\s*block:(${[...OPTIONAL_IDS, ...FULL_IDS, ...PROFILE_IDS].join('|')})\\b`, 'g');
  let optional = 0;
  let overLine = 0;
  const distinct = new Set();
  masked.forEach((line, i) => {
    for (const m of line.matchAll(markerRe)) {
      const id = m[1];
      if (PROFILE_IDS.includes(id)) {
        fail(file, i + 1, `block "${id}" belongs to the profile track; a project README cannot use it`);
        continue;
      }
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
  // Back-to-top (the back-to-top row of blocks/INDEX.md and override 8): full track only; one anchor; at most one link per
  // "##" section, plus one at the end of a built-with subsection.
  let anchors = 0;
  let section = { links: 0, stackLinks: 0 };
  masked.forEach((line, i) => {
    if (/^ {0,3}##\s/.test(line)) section = { links: 0, stackLinks: 0 };
    for (const m of line.matchAll(README_TOP)) {
      if (!full) {
        fail(file, i + 1, 'the back-to-top anchor belongs to the full track; check with --track full');
        continue;
      }
      anchors += 1;
      if (anchors === 2) fail(file, i + 1, `second back-to-top anchor ${m[0]}, cap is 1`);
    }
    if (full && /<a\s[^>]*href="#readme-top"/i.test(line)) {
      const key = stack.has(i) ? 'stackLinks' : 'links';
      section[key] += 1;
      if (section[key] === 2) fail(file, i + 1, `second back-to-top link in this ${key === 'links' ? '"##" section' : 'built-with subsection'}, cap is 1`);
    }
  });
  checkRelativeTargets(file, masked, defs, root);
  checkHtml(file, masked, { allowTop: full });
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

// A snippet may use, without defining them, only the reference definitions of the lean template it goes into
// (README.core.md or PROFILE.core.md). A variant for the full track or the full profile defines every label it uses:
// the block's kind is full, or its first note line starts with "Full track" or "Full profile".
function checkBlockFile(file, id, kind, leanDefs) {
  const lines = read(file);
  checkHtml(file, lines, { allowTop: id === 'back-to-top' });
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
    let firstNote = '';
    const missing = []; // { line, label } used in the snippet without a definition in it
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
          if (u.explicit && !defs.has(label)) missing.push({ line: fenceLine + u.line, label });
        }
        i += 1;
        continue;
      }
      if (lines[i].trim() !== '') {
        notes += 1;
        if (!firstNote) firstNote = lines[i];
      }
      i += 1;
    }
    const fullOnly = kind === 'full' || /^Full (track|profile)[ .]/.test(firstNote);
    for (const { line, label } of missing) {
      if (fullOnly) fail(file, line, `reference link [${label}] is used but not defined in the snippet (full-track variants define their own)`);
      else if (!leanDefs.has(label)) fail(file, line, `reference link [${label}] is used but not defined in the snippet or the lean template`);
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
// One ready-to-copy file per full profile style (iuricode perfil/exemplo-01.md to exemplo-07.md).
const PROFILE_STYLES = ['01', '02', '03', '04', '05', '06', '07'].map((n) => `profile-styles/style-${n}.md`);

// Override 13 of blocks/INDEX.md: "Variants per block file: at most N, except id N, id N, ...". Must equal the script's caps.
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
  for (const t of PROFILE_STYLES) checkLineCap(p('templates', t), CAPS.fullTemplateLines);

  // Templates: every reference link defined and used.
  const templateDefs = (names, { allowTop = false } = {}) => {
    const all = new Set();
    for (const t of names) {
      if (!existsSync(p('templates', t))) continue;
      checkHtml(p('templates', t), read(p('templates', t)), { allowTop });
      for (const label of checkRefs(p('templates', t), maskCode(read(p('templates', t)))).keys()) all.add(label);
    }
    return all;
  };
  const coreDefs = templateDefs(['README.core.md']);
  templateDefs(FULL_TEMPLATES, { allowTop: true });
  const profileDefs = templateDefs(['PROFILE.core.md']);
  templateDefs(['PROFILE.full.md', ...PROFILE_STYLES]);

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
  checkMirror(index, /Full track: .*, (\d+) social or contact badges/, FULL.socialBadges, 'full-track social or contact badge');
  checkMirror(index, /Full track: .*, (\d+) non-hook blocks/, FULL.blocks, 'full-track block');
  checkMirror(index, /Full track: .* and (\d+) lines per README/, FULL.readmeLines, 'full-track README line');
  checkMirror(index, /^\| stats-cards \|.*\| <= (\d+) live widgets/, CAPS.liveWidgets, 'live widget');
  for (const t of FULL_TEMPLATES) {
    const f = p('templates', t);
    if (!existsSync(f)) continue;
    checkMirror(f, /(\d+) status badges ·/, FULL.badges, 'full-track status badge');
    checkMirror(f, /(\d+) built-with badges ·/, FULL.builtWithBadges, 'full-track built-with badge');
    checkMirror(f, /(\d+) social or contact badges ·/, FULL.socialBadges, 'full-track social or contact badge');
    checkMirror(f, /(\d+) hero images? ·/, CAPS.heroImages, 'hero image');
    checkMirror(f, /(\d+) non-hook blocks ·/, FULL.blocks, 'full-track block');
    checkMirror(f, /(\d+) lines after assembly/, FULL.readmeLines, 'full-track README line');
  }
  for (const f of files) {
    const id = f.replace(/\.md$/, '');
    if (!ids.has(id)) fail(p('blocks', f), 1, `block file has no row in blocks/INDEX.md`);
    checkBlockFile(p('blocks', f), id, ids.has(id) ? ids.get(id).kind : '', id === 'profile' ? profileDefs : coreDefs);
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
