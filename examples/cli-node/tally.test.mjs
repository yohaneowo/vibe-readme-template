import { test } from 'node:test';
import assert from 'node:assert/strict';
import { count, formatRow } from './tally.mjs';

test('counts an empty string as zero', () => {
  assert.deepEqual(count(''), { lines: 0, words: 0, chars: 0 });
});

test('counts lines, words and characters', () => {
  assert.deepEqual(count('one two\nthree\n'), { lines: 2, words: 3, chars: 14 });
});

test('counts a last line without a newline', () => {
  assert.equal(count('a\nb').lines, 2);
});

test('counts characters, not UTF-16 code units', () => {
  assert.equal(count('héllo \u{1F600}').chars, 7);
});

test('formats a row with a label', () => {
  assert.equal(formatRow({ lines: 1, words: 2, chars: 3 }, 'x.txt'), '      1       2       3 x.txt');
});
