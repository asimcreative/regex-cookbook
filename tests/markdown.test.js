import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildMarkdown, githubSlug, codeSpan } from '../scripts/build-markdown.js';
import { recipes } from '../js/recipes.js';

const markdown = readFileSync(new URL('../RECIPES.md', import.meta.url), 'utf8');

test('RECIPES.md is up to date (run npm run build)', () => {
  assert.equal(markdown, buildMarkdown());
});

test('every contents link points at a heading', () => {
  const anchors = new Set();
  const seen = new Map();
  for (const [, text] of markdown.matchAll(/^#{2,3} (.+)$/gm)) {
    const base = githubSlug(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    anchors.add(n ? `${base}-${n}` : base);
  }
  const links = [...markdown.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length >= recipes.length);
  for (const link of links) assert.ok(anchors.has(link), `broken anchor #${link}`);
});

test('codeSpan handles backticks, pipes and newlines', () => {
  assert.equal(codeSpan('a|b'), '`a\\|b`');
  assert.equal(codeSpan('a`b'), '``a`b``');
  assert.equal(codeSpan('`x'), '`` `x ``');
  assert.equal(codeSpan('a\nb'), '`a\\nb`');
  assert.equal(codeSpan('a\x07'), '`a\\x07`');
});

test('RECIPES.md has no raw control characters', () => {
  assert.ok(!/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(markdown));
});
