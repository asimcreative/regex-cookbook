<?php

/**
 * Run every recipe's test cases through PHP's preg_* functions.
 *
 *   php scripts/verify-php.php cases.json
 *
 * cases.json is written by tests/php.test.js from js/recipes.js, with each
 * pattern already converted to PHP syntax. Prints a JSON report:
 * {"php": "8.3.x", "pcre": "10.x", "checked": n, "failures": [...]}
 */

declare(strict_types=1);

if ($argc < 2 || !is_file($argv[1])) {
    fwrite(STDERR, "usage: php verify-php.php cases.json\n");
    exit(2);
}

$recipes = json_decode((string) file_get_contents($argv[1]), true, 512, JSON_THROW_ON_ERROR);
$failures = [];
$checked = 0;

$fail = static function (string $id, string $message) use (&$failures): void {
    $failures[] = ['id' => $id, 'message' => $message];
};

foreach ($recipes as $r) {
    $id = $r['id'];
    $pattern = $r['php'];

    // The quoted pattern in the copy-ready PHP snippet must decode to the same string.
    if (isset($r['literal']) && eval('return ' . $r['literal'] . ';') !== $pattern) {
        $fail($id, 'PHP string literal does not round-trip: ' . $r['literal']);
    }

    if (@preg_match($pattern, '') === false) {
        $fail($id, 'pattern does not compile: ' . preg_last_error_msg());
        continue;
    }

    foreach ($r['match'] as $subject) {
        $checked++;
        if (preg_match($pattern, $subject) !== 1) {
            $fail($id, 'should match: ' . json_encode($subject, JSON_UNESCAPED_UNICODE));
        }
    }

    foreach ($r['noMatch'] as $subject) {
        $checked++;
        if (preg_match($pattern, $subject) !== 0) {
            $fail($id, 'should not match: ' . json_encode($subject, JSON_UNESCAPED_UNICODE));
        }
    }

    foreach ($r['extract']['cases'] ?? [] as $case) {
        $checked++;
        $group = $r['extract']['group'] ?? 0;
        preg_match_all($pattern, $case['input'], $m);
        // Groups that did not take part come back as "" in PHP and undefined in JS.
        $got = array_map(static fn ($v) => $v === '' ? null : $v, $m[$group] ?? []);
        $want = array_map(static fn ($v) => $v === '' ? null : $v, $case['output']);
        if ($got !== $want) {
            $fail($id, 'extract ' . json_encode($case['input'], JSON_UNESCAPED_UNICODE)
                . ': got ' . json_encode($got, JSON_UNESCAPED_UNICODE)
                . ', want ' . json_encode($want, JSON_UNESCAPED_UNICODE));
        }
    }

    foreach ($r['replace']['cases'] ?? [] as $case) {
        $checked++;
        $got = preg_replace($pattern, $r['replace']['with'], $case['input'], $r['replace']['limit']);
        if ($got !== $case['output']) {
            $fail($id, 'replace ' . json_encode($case['input'], JSON_UNESCAPED_UNICODE)
                . ': got ' . json_encode($got, JSON_UNESCAPED_UNICODE)
                . ', want ' . json_encode($case['output'], JSON_UNESCAPED_UNICODE));
        }
    }
}

echo json_encode([
    'php' => PHP_VERSION,
    'pcre' => PCRE_VERSION,
    'checked' => $checked,
    'failures' => $failures,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), "\n";
