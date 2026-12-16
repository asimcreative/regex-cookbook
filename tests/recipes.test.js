import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recipes, categories } from '../js/recipes.js';
import { checkRecipe, buildRegex } from '../js/regex.js';

const KEYS = new Set(['id', 'title', 'category', 'summary', 'pattern', 'flags', 'match', 'noMatch', 'extract', 'replace', 'notes', 'tags']);
const isText = (v) => typeof v === 'string' && v.trim() === v && v.length > 0;
const isStringList = (v) => Array.isArray(v) && v.every((s) => typeof s === 'string');

test('at least 80 recipes', () => {
  assert.ok(recipes.length >= 80, `only ${recipes.length}`);
});

test('categories are unique and each has recipes', () => {
  const ids = new Set();
  for (const c of categories) {
    assert.match(c.id, /^[a-z]+$/);
    assert.ok(!ids.has(c.id), c.id);
    ids.add(c.id);
    assert.ok(isText(c.name) && isText(c.blurb), c.id);
    assert.ok(recipes.some((r) => r.category === c.id), `${c.id} has no recipes`);
  }
});

test('every recipe has a valid shape', () => {
  const ids = new Set();
  const titles = new Set();
  const categoryIds = new Set(categories.map((c) => c.id));
  for (const r of recipes) {
    for (const key of Object.keys(r)) assert.ok(KEYS.has(key), `${r.id}: unknown key ${key}`);
    assert.match(r.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, r.id);
    assert.ok(!ids.has(r.id), `duplicate id ${r.id}`);
    ids.add(r.id);
    assert.ok(isText(r.title) && !titles.has(r.title), `${r.id}: title`);
    titles.add(r.title);
    assert.ok(categoryIds.has(r.category), `${r.id}: category ${r.category}`);
    assert.ok(isText(r.summary) && /[.)]$/.test(r.summary), `${r.id}: summary should be a sentence`);
    assert.ok(isText(r.pattern), `${r.id}: pattern`);
    assert.match(r.flags, /^(?!.*(.).*\1)[gimsuy]*$/, `${r.id}: flags`);
    assert.doesNotThrow(() => buildRegex(r.pattern, r.flags), `${r.id}: pattern compiles`);
    for (const key of ['notes', 'tags']) if (key in r) assert.ok(isStringList(r[key]) && r[key].every(isText), `${r.id}: ${key}`);
  }
});

test('every recipe has match and no-match cases', () => {
  for (const r of recipes) {
    assert.ok(isStringList(r.match) && r.match.length >= 1, `${r.id}: match`);
    assert.ok(isStringList(r.noMatch) && r.noMatch.length >= 1, `${r.id}: noMatch`);
    assert.ok(r.match.length + r.noMatch.length >= 3, `${r.id}: needs at least 3 cases`);
  }
});

test('extract and replace recipes carry their own cases', () => {
  for (const r of recipes) {
    assert.ok(!(r.extract && r.replace), `${r.id}: pick extract or replace`);
    if (r.extract) {
      const g = r.extract.group;
      assert.ok(g === undefined || Number.isInteger(g) || isText(g), `${r.id}: group`);
      assert.ok(r.extract.cases.length >= 1, `${r.id}: extract cases`);
      for (const c of r.extract.cases) assert.ok(typeof c.input === 'string' && Array.isArray(c.output), r.id);
    }
    if (r.replace) {
      assert.equal(typeof r.replace.with, 'string', `${r.id}: replace.with`);
      assert.ok(!/\$[&`'<]/.test(r.replace.with), `${r.id}: use $1-style references that PHP understands too`);
      assert.ok(r.replace.cases.length >= 1, `${r.id}: replace cases`);
    }
  }
});

for (const r of recipes) {
  test(`recipe ${r.id} passes its cases in JavaScript`, () => {
    assert.deepEqual(checkRecipe(r), []);
  });
}

test('recipes cover the promised topics', () => {
  const ids = new Set(recipes.map((r) => r.id));
  for (const id of ['email', 'url', 'pk-cnic', 'pk-mobile', 'pk-iban', 'iso-date', 'slug', 'strong-password', 'strip-tags', 'nginx-combined', 'laravel-log']) {
    assert.ok(ids.has(id), id);
  }
});

test('the NTN recipe only claims what the pattern checks', () => {
  const ntn = recipes.find((r) => r.id === 'pk-ntn');
  const text = [ntn.summary, ...ntn.notes].join(' ');
  // The pattern checks the shape only, and FBR's CNIC-as-tax-number rule for
  // individuals has no registration-year cut-off.
  assert.doesNotMatch(ntn.summary, /check digit/i);
  assert.doesNotMatch(text, /after (19|20)\d\d/);
  assert.match(text, /CNIC/);
});
