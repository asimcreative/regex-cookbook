// Build RECIPES.md from js/recipes.js so every pattern, its PHP version and
// its test cases can be read on GitHub without JavaScript.
//
//   npm run build
//
// The tests fail when RECIPES.md is out of date.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { recipes, categories } from '../js/recipes.js';
import { jsLiteral, toPhpPattern, jsSnippet, phpSnippet } from '../js/regex.js';

export const SITE_URL = 'https://asimcreative.github.io/regex-cookbook/';

export function githubSlug(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

// Inline code that survives backticks and pipes inside the value.
export function codeSpan(value) {
  const text = String(value)
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t')
    .replace(/[\x00-\x1F\x7F]/g, (ch) => `\\x${ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')}`)
    .replace(/\|/g, '\\|');
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((s) => s.length));
  const fence = '`'.repeat(longest + 1);
  const pad = text.startsWith('`') || text.endsWith('`') || text === '' ? ' ' : '';
  return `${fence}${pad}${text}${pad}${fence}`;
}

export function buildMarkdown() {
  const out = [];
  out.push('# Regex Cookbook', '');
  out.push(`${recipes.length} tested regular expressions for JavaScript and PHP. Every pattern below passes its match and no-match cases in both languages (\`npm test\`).`, '');
  out.push(`Live tester and search: ${SITE_URL}`, '');
  out.push('PHP patterns are converted from the JavaScript ones: `/` is escaped, `\\uXXXX` becomes `\\x{XXXX}`, and `D` is added to `^...$` patterns so `$` does not accept a trailing newline, exactly like JavaScript.', '');
  out.push('## Contents', '');
  for (const cat of categories) {
    const links = recipes.filter((r) => r.category === cat.id).map((r) => `[${r.title}](#${githubSlug(r.title)})`).join(', ');
    out.push(`- **[${cat.name}](#${githubSlug(cat.name)})**: ${links}`);
  }

  for (const cat of categories) {
    out.push('', `## ${cat.name}`, '', cat.blurb);
    for (const r of recipes.filter((x) => x.category === cat.id)) {
      out.push('', `### ${r.title}`, '', r.summary, '');
      out.push('| | |', '| --- | --- |');
      out.push(`| JavaScript | ${codeSpan(jsLiteral(r.pattern, r.flags))} |`);
      out.push(`| PHP | ${codeSpan(toPhpPattern(r.pattern, r.flags))} |`);
      out.push(`| Matches | ${r.match.map(codeSpan).join(' ')} |`);
      out.push(`| Rejects | ${r.noMatch.map(codeSpan).join(' ')} |`);
      for (const c of r.extract?.cases ?? []) out.push(`| Finds | ${codeSpan(c.input)} → ${codeSpan(JSON.stringify(c.output))} |`);
      for (const c of r.replace?.cases ?? []) out.push(`| Replaces | ${codeSpan(c.input)} → ${codeSpan(c.output)} |`);
      out.push('', '```js', jsSnippet(r), '```', '', '```php', phpSnippet(r), '```');
      if (r.notes?.length) {
        out.push('');
        for (const n of r.notes) out.push(`- ${n}`);
      }
    }
  }

  out.push('', '---', '', 'Built by [Asim Saleem](https://www.asimsaleem.dev). MIT licensed.', '');
  return out.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('../RECIPES.md', import.meta.url), buildMarkdown());
  console.log('RECIPES.md updated');
}
