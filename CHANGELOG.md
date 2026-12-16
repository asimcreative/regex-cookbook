# Changelog

All notable changes to this project are documented here.

## 1.0.1 - 2026-12-16

### Fixed

- Pakistani NTN recipe: the note said individuals "registered after 2019" use their CNIC as NTN. There is no such cut-off: FBR uses the 13 digit CNIC as the tax number for individuals. The summary also called the last digit a check digit, which the pattern does not verify; it now says only the format is checked. A test keeps these claims out.

## 1.0.0 - 2026-12-16

First release.

- 84 regex recipes in 10 categories: validation, Pakistan, numbers, dates and
  times, text and slugs, HTML tasks, URLs and files, log parsing, developer
  formats, and passwords and codes.
- Every recipe has match and no-match cases, and find-all or replace recipes
  have expected output. `npm test` runs them in JavaScript and through PHP's
  `preg_match`, `preg_match_all` and `preg_replace`.
- Automatic JavaScript to PHP pattern conversion (delimiter escaping,
  `\x{...}` escapes, flags, and `D` for `$` anchors), with copy-ready snippets
  for both languages.
- Live regex tester with line-by-line testing, find all with numbered and named
  groups, and replace. It runs in a Web Worker with a one second limit, and
  "Copy link to this test" shares the pattern, flags and text in the URL.
- Search, category filters, "Try it" links (`?try=pk-cnic`), dark and light
  themes, and a responsive layout down to 360px.
- `RECIPES.md`, a Markdown version of every recipe built from `js/recipes.js`.
