# Regex Cookbook: tested regular expressions for JavaScript and PHP, with a live regex tester

Regex Cookbook is a free, open-source collection of 84 tested regular expressions for JavaScript and PHP developers, with a live regex tester in the page. Copy-ready patterns for email and URL validation, Pakistani CNIC, mobile, landline, IBAN and NTN numbers, dates and times, slugs, passwords, safe HTML tasks, and parsing nginx, Laravel, PHP and SSH logs. Built by [Muhammad Asim Saleem](https://www.asimsaleem.dev).

**Live demo: https://asimcreative.github.io/regex-cookbook/** · Run it locally: `git clone https://github.com/asimcreative/regex-cookbook.git && cd regex-cookbook && npm start`

[![CI](https://github.com/asimcreative/regex-cookbook/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/regex-cookbook/actions/workflows/ci.yml) [![Live demo](https://img.shields.io/badge/demo-live-b69cff)](https://asimcreative.github.io/regex-cookbook/) [![Recipes](https://img.shields.io/badge/recipes-84-13111c)](RECIPES.md) [![Tested in](https://img.shields.io/badge/tested%20in-JavaScript%20%2B%20PHP-777bb4)](#how-the-recipes-are-tested) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

![Regex Cookbook recipe cards with JavaScript and PHP patterns, match and reject examples and category filters](docs/screenshot.png)

Prefer plain text? Every pattern, its PHP version and its test cases are in [RECIPES.md](RECIPES.md).

## Features

- **84 recipes in 10 categories**: validation, Pakistan, numbers, dates and times, text and slugs, HTML tasks, URLs and files, log parsing, developer formats, passwords and codes.
- **Every recipe is tested.** Each one carries strings it must match and strings it must reject, plus expected output for find-all and replace recipes. `npm test` runs them all in JavaScript and, when PHP is installed, through `preg_match`, `preg_match_all` and `preg_replace`.
- **JavaScript and PHP side by side.** Each card has a copy button for the JS literal and for the PHP pattern, and a ready snippet (`.test()`, `matchAll`, `replace`, `preg_match`, `preg_match_all`, `preg_replace`).
- **Live regex tester.** Test each line, find all matches with numbered and named groups, or try a replacement. "Try it" loads any recipe with its sample data. Matching runs in a Web Worker with a one second limit, so a catastrophic backtracking pattern cannot freeze the page. "Copy link to this test" shares the exact pattern, flags and text.
- **Pakistan ready.** CNIC (with or without dashes), Jazz/Zong/Ufone/Telenor mobile numbers and normalising them to `+92`, landlines by city code, IBAN, NTN, passport numbers, postal codes, PKR amounts with lakh grouping and `/-`, and Urdu text detection for right-to-left fields.
- **Honest notes.** Where a regex is the wrong tool (HTML sanitising, real email existence, IBAN checksums, calendar dates) the recipe says so and points to the right one.
- **Private and offline friendly.** Plain HTML, CSS and ES modules. No CDN, no cookies, no analytics; your test text never leaves the page.

## Examples

```js
// Pakistani mobile number in any common format
/^(?:(?:\+|00)?92[ -]?|0)3[0-5]\d[ -]?\d{7}$/.test('0300-1234567'); // true

// Normalise it for SMS or WhatsApp APIs
'0300-1234567'.replace(/^(?:(?:\+|00)?92|0)?[ -]?(3\d{2})[ -]?(\d{7})$/, '+92$1$2'); // '+923001234567'
```

```php
// Laravel log levels from storage/logs/laravel.log
preg_match_all('/^\[(?<date>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (?<env>\w+)\.(?<level>[A-Z]+): (?<message>.*)$/m', $log, $m);
$levels = $m['level']; // ['ERROR', 'WARNING', ...]
```

## How the recipes are tested

`js/recipes.js` is the single source of truth. For every recipe the tests:

1. check the shape (id, category, summary, flags, at least three cases);
2. run every match, no-match, extract and replace case with JavaScript's `RegExp`;
3. convert the pattern to PHP and run the same cases through `scripts/verify-php.php` with `preg_*`, and check that the quoted pattern in the PHP snippet decodes to exactly that pattern.

The PHP conversion escapes `/`, turns `\uXXXX` into `\x{XXXX}`, keeps the `i`, `m`, `s` and `u` flags, and adds `D` to patterns that end in `$` without `m`. Without `D`, PHP's `$` also accepts a trailing newline, so `"42101-1234567-1\n"` would pass a CNIC check that JavaScript rejects.

## Run locally

Requires Node.js 22 or newer. PHP 8.1+ is optional (the PHP checks are skipped without it).

```bash
git clone https://github.com/asimcreative/regex-cookbook.git
cd regex-cookbook
npm start          # http://127.0.0.1:8080 (HOST=0.0.0.0 opens it to your network)
npm test
```

Open the page through `npm start` (or `php -S localhost:8080`), not as a `file://` URL: browsers block ES modules and workers there.

| Command | What it does |
| --- | --- |
| `npm start` | Serve the site with a tiny zero-dependency Node server (`PORT` changes the port; it listens on `127.0.0.1` only, `HOST=0.0.0.0` opens it to your network) |
| `npm test` | Run every recipe in JavaScript and PHP, plus helper, Markdown and page tests |
| `npm run build` | Rebuild `RECIPES.md` from `js/recipes.js` |

## Project layout

```
index.html              page shell, tester and SEO tags
css/styles.css          dark and light themes
js/recipes.js           all recipes and their test cases
js/regex.js             PHP conversion, snippets, match finder (pure, unit tested)
js/app.js               recipe cards, search, filters, tester UI
js/tester-worker.js     runs the tester off the main thread
scripts/verify-php.php  runs the cases with preg_*
scripts/                local server and Markdown builder
tests/                  node:test suites
docs/screenshot.png     preview image for the README and social cards
```

## FAQ

### Is there one perfect email regex?

No. The recipe here accepts the addresses real users type and rejects common typos. Confirm ownership with an email, and in PHP or Laravel you can use `filter_var` or the `email` rule instead.

### Can I use these patterns in Laravel validation?

Yes. Copy the PHP pattern into a `regex:` rule, for example `'cnic' => ['required', 'regex:/^\d{5}-\d{7}-\d$/D']`. Use the array form when the pattern contains a `|`.

### Why do some patterns use lookbehind?

Lookbehind (`(?<=...)`, `(?<!...)`) is supported in all current browsers, Node.js and PHP. Every lookbehind here is fixed length, so PCRE accepts it too.

### Will the CNIC or IBAN regex tell me the number is real?

No, only that it is well formed. IBANs also have a mod-97 check digit (see the recipe note), and CNICs can only be verified with NADRA.

### Is it free, and is my test text private?

Yes. The project is MIT licensed, the page has no cookies and no analytics, and the tester runs in your browser, so your test text never leaves the page.

## Contributing

1. Add or edit a recipe in `js/recipes.js` with at least three match or no-match cases, and extract or replace cases if it is that kind of recipe.
2. Run `npm test` (with PHP installed if you can), then `npm run build`.
3. Open a pull request explaining the use case.

## License

[MIT](LICENSE)

---

Built by [Asim Saleem](https://www.asimsaleem.dev).
