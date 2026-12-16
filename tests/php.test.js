// Runs every recipe through PHP's preg_* functions using the converted PHP
// pattern shown on the site. Skipped when `php` is not on the PATH.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { recipes } from '../js/recipes.js';
import { toPhpPattern, phpString } from '../js/regex.js';

const php = spawnSync('php', ['-r', 'echo PHP_VERSION;'], { encoding: 'utf8' });
const hasPhp = php.status === 0;
const script = fileURLToPath(new URL('../scripts/verify-php.php', import.meta.url));

test('every recipe behaves the same with PHP preg_*', { skip: !hasPhp && 'php is not installed' }, () => {
  const cases = recipes.map((r) => ({
    id: r.id,
    php: toPhpPattern(r.pattern, r.flags),
    literal: phpString(toPhpPattern(r.pattern, r.flags)),
    match: r.match,
    noMatch: r.noMatch,
    extract: r.extract ? { group: r.extract.group ?? 0, cases: r.extract.cases } : undefined,
    replace: r.replace ? { with: r.replace.with, limit: r.flags.includes('g') ? -1 : 1, cases: r.replace.cases } : undefined,
  }));

  const dir = mkdtempSync(join(tmpdir(), 'regex-cookbook-'));
  try {
    const file = join(dir, 'cases.json');
    writeFileSync(file, JSON.stringify(cases));
    const run = spawnSync('php', [script, file], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    const report = JSON.parse(run.stdout);
    assert.ok(report.checked > recipes.length * 3, `only ${report.checked} checks ran`);
    assert.deepEqual(report.failures, []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
