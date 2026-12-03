#!/usr/bin/env node
// tally: count lines, words and characters in text files or standard input.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function count(text) {
  const lines = text === '' ? 0 : text.split('\n').length - (text.endsWith('\n') ? 1 : 0);
  const words = text.split(/\s+/).filter(Boolean).length;
  const chars = [...text].length;
  return { lines, words, chars };
}

export function formatRow({ lines, words, chars }, label) {
  return [lines, words, chars].map((n) => String(n).padStart(7)).join(' ') + (label ? ` ${label}` : '');
}

function main(args) {
  if (args.includes('--help')) {
    console.log('usage: tally [file ...]\nCounts lines, words and characters. Reads standard input when no file is given.');
    return 0;
  }
  if (args.length === 0) {
    console.log(formatRow(count(readFileSync(0, 'utf8'))));
    return 0;
  }
  const total = { lines: 0, words: 0, chars: 0 };
  for (const file of args) {
    const result = count(readFileSync(file, 'utf8'));
    for (const key of Object.keys(total)) total[key] += result[key];
    console.log(formatRow(result, file));
  }
  if (args.length > 1) console.log(formatRow(total, 'total'));
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = main(process.argv.slice(2));
}
