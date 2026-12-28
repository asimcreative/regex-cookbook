# Changelog

All notable changes to this project are documented here.

## Unreleased

### Fixed

- The live tester skipped the position between the two halves of an emoji (or any character outside the BMP) after an empty match, even without the `u` flag, so it listed one match fewer than `matchAll` does for patterns such as `x*`. Only patterns with `u` or `v` step over the whole character now.

### Security

- `npm start` listened on all network interfaces and served every file in the folder, so anyone on the same network could read the repository, `.git` included. It now listens on `127.0.0.1` (`HOST=0.0.0.0` opts in to network access) and never serves paths with a dot segment. New tests cover both.

## 1.0.2 - 2026-12-21

### Fixed

- Live tester, "test each line" mode: with the `y` (sticky) flag every other line was reported as failing, because the position of the previous line's match carried over to the next line. Each line is now tested from its start.
- "Host name from a URL" returned the wrong host when an `@` came after the host: `https://example.com?email=ali@example.org` and `https://example.com\@example.org/` gave `example.org`. It now returns `example.com`. IPv6 hosts such as `[2001:db8::1]` are returned whole, and a space ends the host.
- "Link targets from <a href>" returned the value of a `data-href` attribute when it stood before the real `href`.
- ".env line", "Markdown headings" and "TODO and FIXME comments" could run on into the next line. `DB_PASSWORD=` followed by `DB_HOST=127.0.0.1` gave one line with the value `DB_HOST=127.0.0.1` and no `DB_HOST`. An empty `##` took the text below it as its heading, and an empty `// TODO` returned the next line of code. They now stay on their line.
- "Markdown headings" cut the `#` from a heading such as `# Learn C#`. A closing `#` sequence is now removed only after a space, as in CommonMark.

## 1.0.1 - 2026-12-16

### Fixed

- Pakistani NTN recipe: the note said individuals "registered after 2019" use their CNIC as NTN. There is no such cut-off: FBR uses the 13 digit CNIC as the tax number for individuals. The summary also called the last digit a check digit, which the pattern does not verify; it now says only the format is checked. A test keeps these claims out.

## 1.0.0 - 2026-12-16

First release.

- 84 regex recipes in 10 categories: validation, Pakistan, numbers, dates and times, text and slugs, HTML tasks, URLs and files, log parsing, developer formats, and passwords and codes.
- Every recipe has match and no-match cases, and find-all or replace recipes have expected output. `npm test` runs them in JavaScript and through PHP's `preg_match`, `preg_match_all` and `preg_replace`.
- Automatic JavaScript to PHP pattern conversion (delimiter escaping, `\x{...}` escapes, flags, and `D` for `$` anchors), with copy-ready snippets for both languages.
- Live regex tester with line-by-line testing, find all with numbered and named groups, and replace. It runs in a Web Worker with a one second limit, and "Copy link to this test" shares the pattern, flags and text in the URL.
- Search, category filters, "Try it" links (`?try=pk-cnic`), dark and light themes, and a responsive layout down to 360px.
- `RECIPES.md`, a Markdown version of every recipe built from `js/recipes.js`.
