import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('index.html');
const SITE = 'https://asimcreative.github.io/regex-cookbook/';

test('page has the SEO basics', () => {
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<title>[^<]{20,70}<\/title>/);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
  assert.ok(description.length >= 70 && description.length <= 170, `description length ${description.length}`);
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}">`));
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:type']) {
    assert.match(html, new RegExp(`<meta property="${prop}" content="[^"]+">`), prop);
  }
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'exactly one h1');
});

test('footer credits the author and links the repository', () => {
  assert.match(html, /Built by <a href="https:\/\/www\.asimsaleem\.dev">Asim Saleem<\/a>/);
  assert.ok(html.includes('https://github.com/asimcreative/regex-cookbook'));
});

test('scripts, styles and icons load from relative paths only', () => {
  const refs = [
    ...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g),
    ...html.matchAll(/<link[^>]*\shref="([^"]+)"/g),
    ...html.matchAll(/<img[^>]*\ssrc="([^"]+)"/g),
  ]
    .filter((m) => !/rel="canonical"/.test(m[0]))
    .map((m) => m[1]);
  assert.ok(refs.length >= 2);
  for (const ref of refs) {
    assert.ok(!/^(https?:)?\/\//.test(ref) && !ref.startsWith('/'), `not relative: ${ref}`);
    assert.ok(existsSync(new URL(`../${ref}`, import.meta.url)), `missing file: ${ref}`);
  }
  const css = read('css/styles.css');
  assert.ok(!/@import|url\(\s*['"]?(https?:)?\/\//.test(css), 'no external CSS');
  const js = ['js/app.js', 'js/regex.js', 'js/recipes.js', 'js/tester-worker.js'].map(read).join('\n');
  assert.ok(!/(fetch|import)\(\s*['"`]https?:/.test(js), 'no external fetches');
  assert.ok(!/from\s+['"]https?:/.test(js), 'no remote modules');
});

test('the tester runs in a worker loaded from a relative module', () => {
  const app = read('js/app.js');
  assert.match(app, /new Worker\(new URL\('\.\/tester-worker\.js', import\.meta\.url\), \{ type: 'module' \}\)/);
  assert.match(app, /TIMEOUT_MS/);
});

test('GitHub Pages files exist', () => {
  assert.ok(existsSync(new URL('../.nojekyll', import.meta.url)));
  assert.ok(existsSync(new URL('../assets/favicon.svg', import.meta.url)));
});

test('interactive controls have accessible names', () => {
  assert.match(html, /<label for="search"/);
  assert.match(html, /<label for="pattern"/);
  assert.match(html, /<label for="flags"/);
  assert.match(html, /<label for="subject"/);
  assert.match(html, /id="theme-toggle"[^>]*aria-label=/);
  assert.match(html, /class="skip-link"/);
});
