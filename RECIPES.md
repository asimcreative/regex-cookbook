# Regex Cookbook

84 tested regular expressions for JavaScript and PHP. Every pattern below passes its match and no-match cases in both languages (`npm test`).

Live tester and search: https://asimcreative.github.io/regex-cookbook/

PHP patterns are converted from the JavaScript ones: `/` is escaped, `\uXXXX` becomes `\x{XXXX}`, and `D` is added to `^...$` patterns so `$` does not accept a trailing newline, exactly like JavaScript.

## Contents

- **[Validation](#validation)**: [Email address](#email-address), [Website URL (http or https)](#website-url-http-or-https), [Domain name](#domain-name), [IPv4 address](#ipv4-address), [IPv6 address](#ipv6-address), [MAC address](#mac-address), [Hex colour](#hex-colour), [UUID (versions 1 to 8)](#uuid-versions-1-to-8), [Username](#username), [Port number (1 to 65535)](#port-number-1-to-65535), [Latitude, longitude pair](#latitude-longitude-pair)
- **[Pakistan](#pakistan)**: [Pakistani CNIC (with dashes)](#pakistani-cnic-with-dashes), [Pakistani CNIC (dashes optional)](#pakistani-cnic-dashes-optional), [Pakistani mobile number](#pakistani-mobile-number), [Normalise a Pakistani mobile to +92 format](#normalise-a-pakistani-mobile-to-92-format), [Pakistani landline (major cities)](#pakistani-landline-major-cities), [Pakistani IBAN](#pakistani-iban), [Pakistani NTN](#pakistani-ntn), [Pakistani postal code](#pakistani-postal-code), [Pakistani passport number](#pakistani-passport-number), [PKR amount (Rs, PKR or ₨)](#pkr-amount-rs-pkr-or-), [Contains Urdu (Arabic script) text](#contains-urdu-arabic-script-text)
- **[Numbers](#numbers)**: [Integer](#integer), [Decimal number](#decimal-number), [Money amount (max 2 decimals)](#money-amount-max-2-decimals), [Number with thousands separators](#number-with-thousands-separators), [Percentage (0% to 100%)](#percentage-0-to-100), [Scientific notation](#scientific-notation), [Hexadecimal number (0x...)](#hexadecimal-number-0x), [Whole number from 1 to 100](#whole-number-from-1-to-100), [Add thousands separators](#add-thousands-separators)
- **[Dates and times](#dates-and-times)**: [ISO date (YYYY-MM-DD)](#iso-date-yyyy-mm-dd), [Day-first date (DD/MM/YYYY)](#day-first-date-ddmmyyyy), [US date (MM/DD/YYYY)](#us-date-mmddyyyy), [24-hour time (HH:MM, optional seconds)](#24-hour-time-hhmm-optional-seconds), [12-hour time with AM/PM](#12-hour-time-with-ampm), [ISO 8601 date-time with time zone](#iso-8601-date-time-with-time-zone), [Unix timestamp (seconds or milliseconds)](#unix-timestamp-seconds-or-milliseconds), [Convert DD/MM/YYYY to YYYY-MM-DD](#convert-ddmmyyyy-to-yyyy-mm-dd)
- **[Text and slugs](#text-and-slugs)**: [URL slug](#url-slug), [Turn text into a slug](#turn-text-into-a-slug), [Collapse whitespace](#collapse-whitespace), [Trim leading and trailing whitespace](#trim-leading-and-trailing-whitespace), [Repeated words](#repeated-words), [Split camelCase words](#split-camelcase-words), [Hashtags (Unicode aware)](#hashtags-unicode-aware), [@mentions](#mentions), [Remove blank lines](#remove-blank-lines), [Strip invisible control characters](#strip-invisible-control-characters)
- **[HTML tasks](#html-tasks)**: [Strip HTML tags from trusted markup](#strip-html-tags-from-trusted-markup), [Link targets from <a href>](#link-targets-from-a-href), [Image sources from <img src>](#image-sources-from-img-src), [Remove HTML comments](#remove-html-comments), [Remove <script> blocks from trusted HTML](#remove-script-blocks-from-trusted-html), [Page <title> text](#page-title-text), [Contains HTML special characters](#contains-html-special-characters)
- **[URLs and files](#urls-and-files)**: [Find URLs in text](#find-urls-in-text), [Host name from a URL](#host-name-from-a-url), [Value of one query parameter](#value-of-one-query-parameter), [File extension](#file-extension), [Image file name](#image-file-name), [YouTube video id](#youtube-video-id), [Remove trailing slashes](#remove-trailing-slashes), [Absolute vs relative URL](#absolute-vs-relative-url)
- **[Log parsing](#log-parsing)**: [nginx / Apache access log (combined format)](#nginx--apache-access-log-combined-format), [Laravel log entry](#laravel-log-entry), [PHP error log line](#php-error-log-line), [nginx error log line](#nginx-error-log-line), [Syslog line (auth.log, syslog)](#syslog-line-authlog-syslog), [IPs behind failed SSH logins](#ips-behind-failed-ssh-logins), [5xx responses in an access log](#5xx-responses-in-an-access-log), [Bot and script user agents](#bot-and-script-user-agents)
- **[Developer formats](#developer-formats)**: [Semantic version](#semantic-version), [Git commit hash](#git-commit-hash), [.env line (KEY=value)](#env-line-keyvalue), [PHP variable names](#php-variable-names), [Markdown links](#markdown-links), [Markdown headings](#markdown-headings), [JSON Web Token shape](#json-web-token-shape), [TODO and FIXME comments](#todo-and-fixme-comments)
- **[Passwords and codes](#passwords-and-codes)**: [Password rules (upper, lower, digit, symbol)](#password-rules-upper-lower-digit-symbol), [No whitespace at all](#no-whitespace-at-all), [PIN or OTP code (4 to 6 digits)](#pin-or-otp-code-4-to-6-digits), [Same character three or more times](#same-character-three-or-more-times)

## Validation

Check that a whole value has the right shape before you save it.

### Email address

A practical email check: one @, a dotted domain with a real TLD, no spaces and no double dots.

| | |
| --- | --- |
| JavaScript | `/^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/` |
| PHP | `/^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/D` |
| Matches | `ali@example.com` `first.last+news@mail.example.co.uk` `user_name@example.pk` `a1%x@example.io` |
| Rejects | `plainaddress` `@example.com` `ali@` `ali@@example.com` `ali..khan@example.com` `ali@example` `ali @example.com` `.ali@example.com` `ali.@example.com` `ali@-example.com` |

```js
const ok = /^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/.test(input);
```

```php
$ok = preg_match('/^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/D', $input) === 1;
```

- No regex can tell you an address exists. Send a confirmation email for that.
- In PHP, `filter_var($email, FILTER_VALIDATE_EMAIL)` is a good alternative; in Laravel use the `email` rule.

### Website URL (http or https)

An absolute http(s) URL with a dotted host name, optional port, path, query and fragment.

| | |
| --- | --- |
| JavaScript | `/^https?:\/\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}(?::\d{1,5})?(?:[\/?#]\S*)?$/i` |
| PHP | `/^https?:\/\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}(?::\d{1,5})?(?:[\/?#]\S*)?$/iD` |
| Matches | `https://example.com` `http://www.example.com.pk/path?q=1#top` `https://sub.example.co.uk:8080/a/b` `https://example.com/` |
| Rejects | `ftp://example.com` `example.com` `https://` `https://example` `http://exa mple.com` `https://-example.com` `javascript:alert(1)` |

```js
const ok = /^https?:\/\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}(?::\d{1,5})?(?:[\/?#]\S*)?$/i.test(input);
```

```php
$ok = preg_match('/^https?:\/\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}(?::\d{1,5})?(?:[\/?#]\S*)?$/iD', $input) === 1;
```

- Rejects `localhost` and bare IPs on purpose. For those, parse with `new URL()` or `parse_url()` instead.

### Domain name

A registrable host name such as example.com or shop.example.com.pk, including punycode.

| | |
| --- | --- |
| JavaScript | `/^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+(?:[A-Za-z]{2,63}\|xn--[A-Za-z0-9-]{1,59})$/` |
| PHP | `/^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+(?:[A-Za-z]{2,63}\|xn--[A-Za-z0-9-]{1,59})$/D` |
| Matches | `example.com` `shop.example.com.pk` `my-site.io` `xn--80ak6aa92e.com` `xn--mgbai9azgqp6j.xn--mgbai9a5eva00b` |
| Rejects | `-example.com` `example-.com` `example` `exa_mple.com` `example..com` `example.c` `https://example.com` |

```js
const ok = /^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{1,59})$/.test(input);
```

```php
$ok = preg_match('/^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{1,59})$/D', $input) === 1;
```

### IPv4 address

Four numbers from 0 to 255 separated by dots, without leading zeros.

| | |
| --- | --- |
| JavaScript | `/^(?:(?:25[0-5]\|2[0-4]\d\|1\d\d\|[1-9]?\d)\.){3}(?:25[0-5]\|2[0-4]\d\|1\d\d\|[1-9]?\d)$/` |
| PHP | `/^(?:(?:25[0-5]\|2[0-4]\d\|1\d\d\|[1-9]?\d)\.){3}(?:25[0-5]\|2[0-4]\d\|1\d\d\|[1-9]?\d)$/D` |
| Matches | `192.168.1.1` `0.0.0.0` `255.255.255.255` `203.0.113.10` |
| Rejects | `256.1.1.1` `192.168.1` `192.168.01.1` `1.2.3.4.5` `192.168.1.1 ` `a.b.c.d` |

```js
const ok = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(input);
```

```php
$ok = preg_match('/^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/D', $input) === 1;
```

- PHP: `filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)`.

### IPv6 address

Full or compressed (::) IPv6 addresses. Embedded IPv4 and zone ids are not covered.

| | |
| --- | --- |
| JavaScript | `/^(?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}\|(?:[0-9A-Fa-f]{1,4}:){1,7}:\|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}\|(?:[0-9A-Fa-f]{1,4}:){1,5}(?::[0-9A-Fa-f]{1,4}){1,2}\|(?:[0-9A-Fa-f]{1,4}:){1,4}(?::[0-9A-Fa-f]{1,4}){1,3}\|(?:[0-9A-Fa-f]{1,4}:){1,3}(?::[0-9A-Fa-f]{1,4}){1,4}\|(?:[0-9A-Fa-f]{1,4}:){1,2}(?::[0-9A-Fa-f]{1,4}){1,5}\|[0-9A-Fa-f]{1,4}:(?::[0-9A-Fa-f]{1,4}){1,6}\|:(?::[0-9A-Fa-f]{1,4}){1,7}\|::)$/` |
| PHP | `/^(?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}\|(?:[0-9A-Fa-f]{1,4}:){1,7}:\|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}\|(?:[0-9A-Fa-f]{1,4}:){1,5}(?::[0-9A-Fa-f]{1,4}){1,2}\|(?:[0-9A-Fa-f]{1,4}:){1,4}(?::[0-9A-Fa-f]{1,4}){1,3}\|(?:[0-9A-Fa-f]{1,4}:){1,3}(?::[0-9A-Fa-f]{1,4}){1,4}\|(?:[0-9A-Fa-f]{1,4}:){1,2}(?::[0-9A-Fa-f]{1,4}){1,5}\|[0-9A-Fa-f]{1,4}:(?::[0-9A-Fa-f]{1,4}){1,6}\|:(?::[0-9A-Fa-f]{1,4}){1,7}\|::)$/D` |
| Matches | `2001:db8::1` `::1` `::` `2001:0db8:85a3:0000:0000:8a2e:0370:7334` `fe80::` `2001:db8:0:0:1::1` |
| Rejects | `2001:db8::1::1` `12345::1` `2001:db8:::1` `1:2:3:4:5:6:7:8:9` `g::1` `192.168.1.1` |

```js
const ok = /^(?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,5}(?::[0-9A-Fa-f]{1,4}){1,2}|(?:[0-9A-Fa-f]{1,4}:){1,4}(?::[0-9A-Fa-f]{1,4}){1,3}|(?:[0-9A-Fa-f]{1,4}:){1,3}(?::[0-9A-Fa-f]{1,4}){1,4}|(?:[0-9A-Fa-f]{1,4}:){1,2}(?::[0-9A-Fa-f]{1,4}){1,5}|[0-9A-Fa-f]{1,4}:(?::[0-9A-Fa-f]{1,4}){1,6}|:(?::[0-9A-Fa-f]{1,4}){1,7}|::)$/.test(input);
```

```php
$ok = preg_match('/^(?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,5}(?::[0-9A-Fa-f]{1,4}){1,2}|(?:[0-9A-Fa-f]{1,4}:){1,4}(?::[0-9A-Fa-f]{1,4}){1,3}|(?:[0-9A-Fa-f]{1,4}:){1,3}(?::[0-9A-Fa-f]{1,4}){1,4}|(?:[0-9A-Fa-f]{1,4}:){1,2}(?::[0-9A-Fa-f]{1,4}){1,5}|[0-9A-Fa-f]{1,4}:(?::[0-9A-Fa-f]{1,4}){1,6}|:(?::[0-9A-Fa-f]{1,4}){1,7}|::)$/D', $input) === 1;
```

- When you only need yes or no, `filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6)` in PHP covers every form.

### MAC address

Six hex pairs separated consistently by colons or dashes.

| | |
| --- | --- |
| JavaScript | `/^[0-9A-Fa-f]{2}([:-])[0-9A-Fa-f]{2}(?:\1[0-9A-Fa-f]{2}){4}$/` |
| PHP | `/^[0-9A-Fa-f]{2}([:-])[0-9A-Fa-f]{2}(?:\1[0-9A-Fa-f]{2}){4}$/D` |
| Matches | `00:1A:2b:3C:4d:5E` `00-1A-2B-3C-4D-5E` |
| Rejects | `00:1A-2B:3C:4D:5E` `001A2B3C4D5E` `00:1A:2B:3C:4D` `00:1A:2B:3C:4D:5G` |

```js
const ok = /^[0-9A-Fa-f]{2}([:-])[0-9A-Fa-f]{2}(?:\1[0-9A-Fa-f]{2}){4}$/.test(input);
```

```php
$ok = preg_match('/^[0-9A-Fa-f]{2}([:-])[0-9A-Fa-f]{2}(?:\1[0-9A-Fa-f]{2}){4}$/D', $input) === 1;
```

- The backreference `\1` forces the same separator all the way through.

### Hex colour

CSS hex colours: #rgb, #rgba, #rrggbb and #rrggbbaa.

| | |
| --- | --- |
| JavaScript | `/^#(?:[0-9a-fA-F]{3,4}\|[0-9a-fA-F]{6}\|[0-9a-fA-F]{8})$/` |
| PHP | `/^#(?:[0-9a-fA-F]{3,4}\|[0-9a-fA-F]{6}\|[0-9a-fA-F]{8})$/D` |
| Matches | `#fff` `#FFAA00` `#ffaa0080` `#abcd` |
| Rejects | `fff` `#ff` `#fffff` `#gggggg` `#1234567` |

```js
const ok = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(input);
```

```php
$ok = preg_match('/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/D', $input) === 1;
```

### UUID (versions 1 to 8)

An RFC 9562 UUID with a valid version and variant, such as those from Laravel `Str::uuid()` or `Str::uuid7()`.

| | |
| --- | --- |
| JavaScript | `/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i` |
| PHP | `/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iD` |
| Matches | `123e4567-e89b-12d3-a456-426614174000` `550E8400-E29B-41D4-A716-446655440000` `01890a5d-ac96-774b-bcce-b302099a8057` |
| Rejects | `123e4567e89b12d3a456426614174000` `123e4567-e89b-12d3-c456-426614174000` `00000000-0000-0000-0000-000000000000` `123e4567-e89b-12d3-a456-42661417400` |

```js
const ok = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input);
```

```php
$ok = preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iD', $input) === 1;
```

### Username

3 to 20 characters, starts with a letter, letters and digits with single dots, dashes or underscores between them.

| | |
| --- | --- |
| JavaScript | `/^[A-Za-z](?:[A-Za-z0-9]\|[._-](?=[A-Za-z0-9])){2,19}$/` |
| PHP | `/^[A-Za-z](?:[A-Za-z0-9]\|[._-](?=[A-Za-z0-9])){2,19}$/D` |
| Matches | `asim` `asim_saleem` `dev.ops-1` `abc` |
| Rejects | `ab` `1asim` `asim__s` `asim.` `_asim` `abcdefghijklmnopqrstu` `asim saleem` |

```js
const ok = /^[A-Za-z](?:[A-Za-z0-9]|[._-](?=[A-Za-z0-9])){2,19}$/.test(input);
```

```php
$ok = preg_match('/^[A-Za-z](?:[A-Za-z0-9]|[._-](?=[A-Za-z0-9])){2,19}$/D', $input) === 1;
```

### Port number (1 to 65535)

A TCP/UDP port number without leading zeros.

| | |
| --- | --- |
| JavaScript | `/^(?:6553[0-5]\|655[0-2]\d\|65[0-4]\d{2}\|6[0-4]\d{3}\|[1-5]\d{4}\|[1-9]\d{0,3})$/` |
| PHP | `/^(?:6553[0-5]\|655[0-2]\d\|65[0-4]\d{2}\|6[0-4]\d{3}\|[1-5]\d{4}\|[1-9]\d{0,3})$/D` |
| Matches | `1` `80` `443` `8080` `65535` |
| Rejects | `0` `65536` `080` `-1` `99999` |

```js
const ok = /^(?:6553[0-5]|655[0-2]\d|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{4}|[1-9]\d{0,3})$/.test(input);
```

```php
$ok = preg_match('/^(?:6553[0-5]|655[0-2]\d|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{4}|[1-9]\d{0,3})$/D', $input) === 1;
```

- Shows how to express a numeric range digit by digit. In code, comparing integers is clearer.

### Latitude, longitude pair

Decimal coordinates such as `24.8607,67.0011` (Karachi), latitude -90 to 90 and longitude -180 to 180.

| | |
| --- | --- |
| JavaScript | `/^[-+]?(?:90(?:\.0+)?\|[1-8]?\d(?:\.\d+)?),\s*[-+]?(?:180(?:\.0+)?\|(?:1[0-7]\d\|[1-9]?\d)(?:\.\d+)?)$/` |
| PHP | `/^[-+]?(?:90(?:\.0+)?\|[1-8]?\d(?:\.\d+)?),\s*[-+]?(?:180(?:\.0+)?\|(?:1[0-7]\d\|[1-9]?\d)(?:\.\d+)?)$/D` |
| Matches | `24.8607,67.0011` `33.6844, 73.0479` `-90,180` `0,0` |
| Rejects | `91,0` `24.8607,181` `24.8607` `abc,def` `90.5,10` |

```js
const ok = /^[-+]?(?:90(?:\.0+)?|[1-8]?\d(?:\.\d+)?),\s*[-+]?(?:180(?:\.0+)?|(?:1[0-7]\d|[1-9]?\d)(?:\.\d+)?)$/.test(input);
```

```php
$ok = preg_match('/^[-+]?(?:90(?:\.0+)?|[1-8]?\d(?:\.\d+)?),\s*[-+]?(?:180(?:\.0+)?|(?:1[0-7]\d|[1-9]?\d)(?:\.\d+)?)$/D', $input) === 1;
```

## Pakistan

CNIC, mobile and landline numbers, IBAN, NTN, passport, PKR amounts and Urdu text.

### Pakistani CNIC (with dashes)

NADRA CNIC or NICOP number in the printed format 12345-1234567-1.

| | |
| --- | --- |
| JavaScript | `/^\d{5}-\d{7}-\d$/` |
| PHP | `/^\d{5}-\d{7}-\d$/D` |
| Matches | `42101-1234567-1` `35202-7654321-9` |
| Rejects | `4210112345671` `42101-123456-1` `42101-1234567-12` `42101 1234567 1` |

```js
const ok = /^\d{5}-\d{7}-\d$/.test(input);
```

```php
$ok = preg_match('/^\d{5}-\d{7}-\d$/D', $input) === 1;
```

- The first digit is the province code (1 KP, 3 Punjab, 4 Sindh, 5 Balochistan, 6 Islamabad, 7 Gilgit-Baltistan) and the last digit is odd for men and even for women.
- Laravel: the `laravel-pakistan-rules` package has a ready made CNIC rule.

### Pakistani CNIC (dashes optional)

Accepts 12345-1234567-1 or 1234512345671, but not a mix of the two.

| | |
| --- | --- |
| JavaScript | `/^(?:\d{5}-\d{7}-\d\|\d{13})$/` |
| PHP | `/^(?:\d{5}-\d{7}-\d\|\d{13})$/D` |
| Matches | `42101-1234567-1` `4210112345671` |
| Rejects | `42101-12345671` `4210112345-671` `421011234567` `42101_1234567_1` |

```js
const ok = /^(?:\d{5}-\d{7}-\d|\d{13})$/.test(input);
```

```php
$ok = preg_match('/^(?:\d{5}-\d{7}-\d|\d{13})$/D', $input) === 1;
```

- Store one format. Strip dashes with `replace(/-/g, "")` before saving and add them back for display.

### Pakistani mobile number

Jazz, Zong, Ufone, Telenor and SCO numbers: 03XX1234567, 03XX-1234567, +92 3XX 1234567, 00923XX1234567 or 923XX1234567.

| | |
| --- | --- |
| JavaScript | `/^(?:(?:\+\|00)?92[ -]?\|0)3[0-5]\d[ -]?\d{7}$/` |
| PHP | `/^(?:(?:\+\|00)?92[ -]?\|0)3[0-5]\d[ -]?\d{7}$/D` |
| Matches | `03001234567` `0300-1234567` `+923001234567` `+92 300 1234567` `00923451234567` `923211234567` `03551234567` |
| Rejects | `3001234567` `0300123456` `03601234567` `+9203001234567` `021-12345678` `0300-123-4567` |

```js
const ok = /^(?:(?:\+|00)?92[ -]?|0)3[0-5]\d[ -]?\d{7}$/.test(input);
```

```php
$ok = preg_match('/^(?:(?:\+|00)?92[ -]?|0)3[0-5]\d[ -]?\d{7}$/D', $input) === 1;
```

- Mobile prefixes run from 030x to 035x. Number portability means the prefix no longer tells you the network.

### Normalise a Pakistani mobile to +92 format

Turn any common way of writing a mobile number into E.164 (+923001234567), ready for SMS and WhatsApp APIs.

| | |
| --- | --- |
| JavaScript | `/^(?:(?:\+\|00)?92\|0)?[ -]?(3\d{2})[ -]?(\d{7})$/` |
| PHP | `/^(?:(?:\+\|00)?92\|0)?[ -]?(3\d{2})[ -]?(\d{7})$/D` |
| Matches | `03001234567` `3211234567` `+92 345 1234567` |
| Rejects | `021-1234567` `0300123` `+44 7700 900123` |
| Replaces | `0300-1234567` → `+923001234567` |
| Replaces | `+92 345 1234567` → `+923451234567` |
| Replaces | `3001234567` → `+923001234567` |
| Replaces | `00923001234567` → `+923001234567` |

```js
const output = input.replace(/^(?:(?:\+|00)?92|0)?[ -]?(3\d{2})[ -]?(\d{7})$/, '+92$1$2');
```

```php
$output = preg_replace('/^(?:(?:\+|00)?92|0)?[ -]?(3\d{2})[ -]?(\d{7})$/D', '+92$1$2', $input, 1);
```

- For a wa.me link drop the plus: `https://wa.me/923001234567`.

### Pakistani landline (major cities)

Landlines with the area code of Karachi, Lahore, Islamabad/Rawalpindi, Faisalabad, Multan, Peshawar, Hyderabad, Sialkot, Gujranwala, Sukkur, Quetta, Gujrat or Bahawalpur.

| | |
| --- | --- |
| JavaScript | `/^(?:(?:\+\|00)92[ -]?\|0)(?:21\|42\|51\|41\|61\|91\|22\|52\|55\|71\|81\|53\|62)[ -]?\d{7,8}$/` |
| PHP | `/^(?:(?:\+\|00)92[ -]?\|0)(?:21\|42\|51\|41\|61\|91\|22\|52\|55\|71\|81\|53\|62)[ -]?\d{7,8}$/D` |
| Matches | `021-35123456` `04235123456` `+92 51 2345678` `091-5701234` |
| Rejects | `03001234567` `021-123456` `021-123456789` `099-1234567` |

```js
const ok = /^(?:(?:\+|00)92[ -]?|0)(?:21|42|51|41|61|91|22|52|55|71|81|53|62)[ -]?\d{7,8}$/.test(input);
```

```php
$ok = preg_match('/^(?:(?:\+|00)92[ -]?|0)(?:21|42|51|41|61|91|22|52|55|71|81|53|62)[ -]?\d{7,8}$/D', $input) === 1;
```

- Karachi, Lahore and Islamabad numbers have 8 digits after the area code, most other cities 7. Add more area codes to the list as needed.

### Pakistani IBAN

24 characters: PK, 2 check digits, a 4 letter bank code and a 16 digit account number, optionally grouped in fours.

| | |
| --- | --- |
| JavaScript | `/^PK\d{2} ?[A-Z]{4} ?(?:\d{4} ?){3}\d{4}$/` |
| PHP | `/^PK\d{2} ?[A-Z]{4} ?(?:\d{4} ?){3}\d{4}$/D` |
| Matches | `PK36SCBL0000001123456702` `PK36 SCBL 0000 0011 2345 6702` |
| Rejects | `PK36SCBL000000112345670` `GB82WEST12345698765432` `pk36scbl0000001123456702` `PK36SCB10000001123456702` |

```js
const ok = /^PK\d{2} ?[A-Z]{4} ?(?:\d{4} ?){3}\d{4}$/.test(input);
```

```php
$ok = preg_match('/^PK\d{2} ?[A-Z]{4} ?(?:\d{4} ?){3}\d{4}$/D', $input) === 1;
```

- The regex checks the shape only. Also verify the check digits with the ISO 13616 mod-97 rule: move the first 4 characters to the end, turn letters into numbers (A=10 ... Z=35) and the result mod 97 must be 1.
- Uppercase and strip spaces before saving.

### Pakistani NTN

FBR National Tax Number in the 7 + 1 digit format, with or without a dash (1234567-8). Only the format is checked.

| | |
| --- | --- |
| JavaScript | `/^\d{7}-?\d$/` |
| PHP | `/^\d{7}-?\d$/D` |
| Matches | `1234567-8` `12345678` |
| Rejects | `123456-7` `1234567-89` `A234567-8` |

```js
const ok = /^\d{7}-?\d$/.test(input);
```

```php
$ok = preg_match('/^\d{7}-?\d$/D', $input) === 1;
```

- FBR uses the 13 digit CNIC as the tax number for individuals, so where an individual can be the taxpayer, accept a CNIC as well (see the CNIC recipes).
- The pattern does not verify the last digit: a well-formed number can still be unregistered. Check registration with FBR when it matters.

### Pakistani postal code

Five digit postcode such as 75500 (Karachi), 54000 (Lahore) or 44000 (Islamabad).

| | |
| --- | --- |
| JavaScript | `/^[1-9]\d{4}$/` |
| PHP | `/^[1-9]\d{4}$/D` |
| Matches | `75500` `54000` `44000` |
| Rejects | `7550` `755000` `75 500` `05500` |

```js
const ok = /^[1-9]\d{4}$/.test(input);
```

```php
$ok = preg_match('/^[1-9]\d{4}$/D', $input) === 1;
```

### Pakistani passport number

Two capital letters followed by seven digits, e.g. AB1234567.

| | |
| --- | --- |
| JavaScript | `/^[A-Z]{2}\d{7}$/` |
| PHP | `/^[A-Z]{2}\d{7}$/D` |
| Matches | `AB1234567` `CK9876543` |
| Rejects | `A1234567` `AB123456` `ab1234567` `AB12345678` |

```js
const ok = /^[A-Z]{2}\d{7}$/.test(input);
```

```php
$ok = preg_match('/^[A-Z]{2}\d{7}$/D', $input) === 1;
```

### PKR amount (Rs, PKR or ₨)

Rupee amounts with a currency prefix, international (1,500,000) or lakh (15,00,000) grouping, optional paisa and the local "/-" ending.

| | |
| --- | --- |
| JavaScript | `/^(?:Rs\.?\|PKR\|\u20A8)\s?(?:\d{1,3}(?:,\d{3})+\|\d{1,2}(?:,\d{2})*,\d{3}\|\d+)(?:\.\d{1,2})?(?:\/-)?$/u` |
| PHP | `/^(?:Rs\.?\|PKR\|\x{20A8})\s?(?:\d{1,3}(?:,\d{3})+\|\d{1,2}(?:,\d{2})*,\d{3}\|\d+)(?:\.\d{1,2})?(?:\/-)?$/uD` |
| Matches | `Rs. 1,500` `Rs 1,00,000` `PKR 2,500,000.50` `₨5000` `Rs. 1,500/-` `PKR 12,34,567` |
| Rejects | `Rs. 1,5000` `1500` `Rs. 1,500.505` `$1,500` `Rs. ,500` |

```js
const ok = /^(?:Rs\.?|PKR|\u20A8)\s?(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})*,\d{3}|\d+)(?:\.\d{1,2})?(?:\/-)?$/u.test(input);
```

```php
$ok = preg_match('/^(?:Rs\.?|PKR|\x{20A8})\s?(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})*,\d{3}|\d+)(?:\.\d{1,2})?(?:\/-)?$/uD', $input) === 1;
```

### Contains Urdu (Arabic script) text

True when a string contains any Urdu, Arabic, Persian or Sindhi letters, e.g. to switch a field to right-to-left.

| | |
| --- | --- |
| JavaScript | `/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/u` |
| PHP | `/[\x{0600}-\x{06FF}\x{0750}-\x{077F}\x{FB50}-\x{FDFF}\x{FE70}-\x{FEFF}]/u` |
| Matches | `سلام` `Order confirmed شکریہ` `پاکستان` |
| Rejects | `Hello` `Pakistan 2026` `café über` |

```js
const ok = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/u.test(input);
```

```php
$ok = preg_match('/[\x{0600}-\x{06FF}\x{0750}-\x{077F}\x{FB50}-\x{FDFF}\x{FE70}-\x{FEFF}]/u', $input) === 1;
```

- Set `dir="auto"` on inputs and the browser picks the direction from the first strong character.

## Numbers

Integers, decimals, money, percentages and digit grouping.

### Integer

Whole number with an optional sign and no leading zeros.

| | |
| --- | --- |
| JavaScript | `/^[-+]?(?:0\|[1-9]\d*)$/` |
| PHP | `/^[-+]?(?:0\|[1-9]\d*)$/D` |
| Matches | `0` `42` `-17` `+8` |
| Rejects | `007` `1.0` `  ` `1e3` `- 5` |

```js
const ok = /^[-+]?(?:0|[1-9]\d*)$/.test(input);
```

```php
$ok = preg_match('/^[-+]?(?:0|[1-9]\d*)$/D', $input) === 1;
```

### Decimal number

Optional sign, digits with an optional fraction, or a bare fraction such as .5.

| | |
| --- | --- |
| JavaScript | `/^[-+]?(?:\d+(?:\.\d+)?\|\.\d+)$/` |
| PHP | `/^[-+]?(?:\d+(?:\.\d+)?\|\.\d+)$/D` |
| Matches | `3.14` `-0.5` `.5` `10` |
| Rejects | `.` `1.2.3` `abc` `1,5` `10.` |

```js
const ok = /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(input);
```

```php
$ok = preg_match('/^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/D', $input) === 1;
```

### Money amount (max 2 decimals)

Non-negative amount with at most two decimal places, for price inputs.

| | |
| --- | --- |
| JavaScript | `/^(?:0\|[1-9]\d*)(?:\.\d{1,2})?$/` |
| PHP | `/^(?:0\|[1-9]\d*)(?:\.\d{1,2})?$/D` |
| Matches | `0` `10` `10.5` `1999.99` |
| Rejects | `10.999` `-5` `01.50` `.50` `1,000` |

```js
const ok = /^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(input);
```

```php
$ok = preg_match('/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/D', $input) === 1;
```

- Store money as integer paisa/cents or DECIMAL, never as a float.

### Number with thousands separators

Checks strict comma grouping such as 1,234,567.89.

| | |
| --- | --- |
| JavaScript | `/^-?\d{1,3}(?:,\d{3})*(?:\.\d+)?$/` |
| PHP | `/^-?\d{1,3}(?:,\d{3})*(?:\.\d+)?$/D` |
| Matches | `1,234` `999` `1,234,567.89` `-12,000` |
| Rejects | `1234` `12,34` `1,2345` `,123` |

```js
const ok = /^-?\d{1,3}(?:,\d{3})*(?:\.\d+)?$/.test(input);
```

```php
$ok = preg_match('/^-?\d{1,3}(?:,\d{3})*(?:\.\d+)?$/D', $input) === 1;
```

### Percentage (0% to 100%)

A percentage between 0 and 100 with optional decimals and a % sign.

| | |
| --- | --- |
| JavaScript | `/^(?:100(?:\.0+)?\|\d{1,2}(?:\.\d+)?)%$/` |
| PHP | `/^(?:100(?:\.0+)?\|\d{1,2}(?:\.\d+)?)%$/D` |
| Matches | `0%` `50%` `99.5%` `100%` |
| Rejects | `101%` `50` `-5%` `100.5%` |

```js
const ok = /^(?:100(?:\.0+)?|\d{1,2}(?:\.\d+)?)%$/.test(input);
```

```php
$ok = preg_match('/^(?:100(?:\.0+)?|\d{1,2}(?:\.\d+)?)%$/D', $input) === 1;
```

### Scientific notation

Numbers such as 6.022e23 or -1.5E-3.

| | |
| --- | --- |
| JavaScript | `/^[-+]?(?:\d+\.?\d*\|\.\d+)[eE][-+]?\d+$/` |
| PHP | `/^[-+]?(?:\d+\.?\d*\|\.\d+)[eE][-+]?\d+$/D` |
| Matches | `1e10` `6.022E23` `-1.5e-3` `.5e2` |
| Rejects | `1e` `e10` `1.5` `1e1.5` |

```js
const ok = /^[-+]?(?:\d+\.?\d*|\.\d+)[eE][-+]?\d+$/.test(input);
```

```php
$ok = preg_match('/^[-+]?(?:\d+\.?\d*|\.\d+)[eE][-+]?\d+$/D', $input) === 1;
```

### Hexadecimal number (0x...)

A 0x-prefixed hexadecimal literal.

| | |
| --- | --- |
| JavaScript | `/^0[xX][0-9a-fA-F]+$/` |
| PHP | `/^0[xX][0-9a-fA-F]+$/D` |
| Matches | `0xFF` `0x1a2b` `0X0` |
| Rejects | `0x` `FF` `0xG1` `x1F` |

```js
const ok = /^0[xX][0-9a-fA-F]+$/.test(input);
```

```php
$ok = preg_match('/^0[xX][0-9a-fA-F]+$/D', $input) === 1;
```

### Whole number from 1 to 100

Classic range check for quantity or rating fields.

| | |
| --- | --- |
| JavaScript | `/^(?:[1-9]\|[1-9]\d\|100)$/` |
| PHP | `/^(?:[1-9]\|[1-9]\d\|100)$/D` |
| Matches | `1` `9` `10` `99` `100` |
| Rejects | `0` `101` `01` `1000` `5.5` |

```js
const ok = /^(?:[1-9]|[1-9]\d|100)$/.test(input);
```

```php
$ok = preg_match('/^(?:[1-9]|[1-9]\d|100)$/D', $input) === 1;
```

### Add thousands separators

Insert commas into long whole numbers inside any text: 2500000 becomes 2,500,000.

| | |
| --- | --- |
| JavaScript | `/\B(?=(?:\d{3})+(?!\d))/g` |
| PHP | `/\B(?=(?:\d{3})+(?!\d))/` |
| Matches | `1234` `Price 10000` |
| Rejects | `999` `12` `no digits` |
| Replaces | `1234567` → `1,234,567` |
| Replaces | `100` → `100` |
| Replaces | `Total 2500000 PKR` → `Total 2,500,000 PKR` |

```js
const output = input.replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
```

```php
$output = preg_replace('/\B(?=(?:\d{3})+(?!\d))/', ',', $input);
```

- Whole numbers only: decimals would get commas in the fraction too.
- For display, `Intl.NumberFormat` or PHP `number_format()` are simpler. `toLocaleString("en-IN")` gives lakh grouping (25,00,000).

## Dates and times

ISO dates, day-first dates, clock times and timestamps.

### ISO date (YYYY-MM-DD)

The date format of HTML date inputs, MySQL DATE columns and APIs.

| | |
| --- | --- |
| JavaScript | `/^\d{4}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])$/` |
| PHP | `/^\d{4}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])$/D` |
| Matches | `2026-12-16` `2024-02-29` `1999-01-01` |
| Rejects | `2026-13-01` `2026-00-10` `2026-12-32` `26-12-16` `2026/12/16` |

```js
const ok = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/.test(input);
```

```php
$ok = preg_match('/^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/D', $input) === 1;
```

- A regex cannot know that 2026-02-30 does not exist. Confirm with `checkdate()` in PHP or the `date_format:Y-m-d` rule in Laravel.

### Day-first date (DD/MM/YYYY)

The date format used in Pakistan, the UK and most of the world, with /, - or . kept consistent.

| | |
| --- | --- |
| JavaScript | `/^(?:0?[1-9]\|[12]\d\|3[01])([\/.-])(?:0?[1-9]\|1[0-2])\1\d{4}$/` |
| PHP | `/^(?:0?[1-9]\|[12]\d\|3[01])([\/.-])(?:0?[1-9]\|1[0-2])\1\d{4}$/D` |
| Matches | `16/12/2026` `1-1-2026` `31.12.2026` |
| Rejects | `32/12/2026` `16/13/2026` `16/12-2026` `16/12/26` |

```js
const ok = /^(?:0?[1-9]|[12]\d|3[01])([\/.-])(?:0?[1-9]|1[0-2])\1\d{4}$/.test(input);
```

```php
$ok = preg_match('/^(?:0?[1-9]|[12]\d|3[01])([\/.-])(?:0?[1-9]|1[0-2])\1\d{4}$/D', $input) === 1;
```

### US date (MM/DD/YYYY)

Month-first dates as used in the United States.

| | |
| --- | --- |
| JavaScript | `/^(?:0?[1-9]\|1[0-2])\/(?:0?[1-9]\|[12]\d\|3[01])\/\d{4}$/` |
| PHP | `/^(?:0?[1-9]\|1[0-2])\/(?:0?[1-9]\|[12]\d\|3[01])\/\d{4}$/D` |
| Matches | `12/16/2026` `1/5/2026` |
| Rejects | `16/12/2026` `12-16-2026` `12/16/26` |

```js
const ok = /^(?:0?[1-9]|1[0-2])\/(?:0?[1-9]|[12]\d|3[01])\/\d{4}$/.test(input);
```

```php
$ok = preg_match('/^(?:0?[1-9]|1[0-2])\/(?:0?[1-9]|[12]\d|3[01])\/\d{4}$/D', $input) === 1;
```

### 24-hour time (HH:MM, optional seconds)

Clock times from 00:00 to 23:59:59.

| | |
| --- | --- |
| JavaScript | `/^(?:[01]\d\|2[0-3]):[0-5]\d(?::[0-5]\d)?$/` |
| PHP | `/^(?:[01]\d\|2[0-3]):[0-5]\d(?::[0-5]\d)?$/D` |
| Matches | `00:00` `23:59` `09:30:15` |
| Rejects | `24:00` `9:30` `12:60` `12:30:60` |

```js
const ok = /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(input);
```

```php
$ok = preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/D', $input) === 1;
```

### 12-hour time with AM/PM

Times such as 9:30 AM or 07:15pm.

| | |
| --- | --- |
| JavaScript | `/^(?:0?[1-9]\|1[0-2]):[0-5]\d\s?[AaPp][Mm]$/` |
| PHP | `/^(?:0?[1-9]\|1[0-2]):[0-5]\d\s?[AaPp][Mm]$/D` |
| Matches | `9:30 AM` `12:00pm` `07:15 PM` |
| Rejects | `13:00 PM` `0:30 AM` `9:30` `9:3 AM` |

```js
const ok = /^(?:0?[1-9]|1[0-2]):[0-5]\d\s?[AaPp][Mm]$/.test(input);
```

```php
$ok = preg_match('/^(?:0?[1-9]|1[0-2]):[0-5]\d\s?[AaPp][Mm]$/D', $input) === 1;
```

### ISO 8601 date-time with time zone

Timestamps like 2026-12-16T10:30:00Z or 2026-12-16T10:30:00.123+05:00, as sent by APIs and `toISOString()`.

| | |
| --- | --- |
| JavaScript | `/^\d{4}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])T(?:[01]\d\|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:Z\|[+-](?:[01]\d\|2[0-3]):[0-5]\d)$/` |
| PHP | `/^\d{4}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])T(?:[01]\d\|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:Z\|[+-](?:[01]\d\|2[0-3]):[0-5]\d)$/D` |
| Matches | `2026-12-16T10:30:00Z` `2026-12-16T10:30:00.123+05:00` `2026-01-01T00:00:00-08:00` |
| Rejects | `2026-12-16 10:30:00Z` `2026-12-16T10:30:00` `2026-12-16T25:00:00Z` `2026-12-16T10:30Z` |

```js
const ok = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(input);
```

```php
$ok = preg_match('/^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/D', $input) === 1;
```

### Unix timestamp (seconds or milliseconds)

10 digit seconds or 13 digit milliseconds, which covers dates from 2001 to 2286.

| | |
| --- | --- |
| JavaScript | `/^\d{10}(?:\d{3})?$/` |
| PHP | `/^\d{10}(?:\d{3})?$/D` |
| Matches | `1767225600` `1767225600000` |
| Rejects | `176722560` `17672256001` `-1` `1767225600.5` |

```js
const ok = /^\d{10}(?:\d{3})?$/.test(input);
```

```php
$ok = preg_match('/^\d{10}(?:\d{3})?$/D', $input) === 1;
```

### Convert DD/MM/YYYY to YYYY-MM-DD

Reorder day-first dates in text into ISO dates with capture groups.

| | |
| --- | --- |
| JavaScript | `/\b(0[1-9]\|[12]\d\|3[01])\/(0[1-9]\|1[0-2])\/(\d{4})\b/g` |
| PHP | `/\b(0[1-9]\|[12]\d\|3[01])\/(0[1-9]\|1[0-2])\/(\d{4})\b/` |
| Matches | `16/12/2026` `Due 01/02/2027` |
| Rejects | `2026-12-16` `1/2/2026` |
| Replaces | `16/12/2026` → `2026-12-16` |
| Replaces | `Due 01/02/2027 and 28/02/2027` → `Due 2027-02-01 and 2027-02-28` |

```js
const output = input.replace(/\b(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/(\d{4})\b/g, '$3-$2-$1');
```

```php
$output = preg_replace('/\b(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/(\d{4})\b/', '$3-$2-$1', $input);
```

## Text and slugs

Clean up, split and search ordinary text.

### URL slug

Lowercase letters and digits separated by single dashes, like `laravel-12-tips`.

| | |
| --- | --- |
| JavaScript | `/^[a-z0-9]+(?:-[a-z0-9]+)*$/` |
| PHP | `/^[a-z0-9]+(?:-[a-z0-9]+)*$/D` |
| Matches | `hello-world` `laravel-12-tips` `a` |
| Rejects | `Hello-World` `hello--world` `-hello` `hello-` `hello_world` `hello world` |

```js
const ok = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input);
```

```php
$ok = preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $input) === 1;
```

### Turn text into a slug

Replace every run of non-alphanumeric characters with one dash. Lowercase the text first.

| | |
| --- | --- |
| JavaScript | `/[^a-z0-9]+/g` |
| PHP | `/[^a-z0-9]+/` |
| Matches | `laravel & php` `a b` |
| Rejects | `alreadyok` `abc123` |
| Replaces | `laravel 12 & php 8.4` → `laravel-12-php-8-4` |
| Replaces | `karachi   food  guide` → `karachi-food-guide` |

```js
const output = input.replace(/[^a-z0-9]+/g, '-');
```

```php
$output = preg_replace('/[^a-z0-9]+/', '-', $input);
```

- Then trim leading and trailing dashes with `^-+|-+$`.
- Remove accents first with `normalize("NFKD").replace(/[\u0300-\u036f]/g, "")`, or use `Str::slug()` in Laravel.

### Collapse whitespace

Turn every run of spaces, tabs and newlines into a single space.

| | |
| --- | --- |
| JavaScript | `/\s+/g` |
| PHP | `/\s+/` |
| Matches | `a  b` `a\tb` |
| Rejects | `abc` `  ` |
| Replaces | `a   b\t\tc` → `a b c` |
| Replaces | `line1\n\nline2` → `line1 line2` |

```js
const output = input.replace(/\s+/g, ' ');
```

```php
$output = preg_replace('/\s+/', ' ', $input);
```

### Trim leading and trailing whitespace

What `trim()` does, as a pattern you can adapt (for example to trim only commas).

| | |
| --- | --- |
| JavaScript | `/^\s+\|\s+$/g` |
| PHP | `/^\s+\|\s+$/D` |
| Matches | ` x` `x ` |
| Rejects | `x` `a b` |
| Replaces | `  hello  ` → `hello` |
| Replaces | `\tname\n` → `name` |

```js
const output = input.replace(/^\s+|\s+$/g, '');
```

```php
$output = preg_replace('/^\s+|\s+$/D', '', $input);
```

### Repeated words

Find accidental doubled words such as "the the" and keep one.

| | |
| --- | --- |
| JavaScript | `/\b(\w+)\s+\1\b/gi` |
| PHP | `/\b(\w+)\s+\1\b/i` |
| Matches | `is is` `The the cat` |
| Rejects | `this is` `this is island` |
| Replaces | `the the cat` → `the cat` |
| Replaces | `It was was very very good` → `It was very good` |

```js
const output = input.replace(/\b(\w+)\s+\1\b/gi, '$1');
```

```php
$output = preg_replace('/\b(\w+)\s+\1\b/i', '$1', $input);
```

### Split camelCase words

Put a space (or underscore) between a lowercase letter or digit and the capital that follows.

| | |
| --- | --- |
| JavaScript | `/([a-z0-9])([A-Z])/g` |
| PHP | `/([a-z0-9])([A-Z])/` |
| Matches | `camelCase` `orderTotal` |
| Rejects | `lowercase` `UPPER` |
| Replaces | `firstName` → `first Name` |
| Replaces | `orderTotalAmount` → `order Total Amount` |

```js
const output = input.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
```

```php
$output = preg_replace('/([a-z0-9])([A-Z])/', '$1 $2', $input);
```

- Use `$1_$2` and lowercase the result to convert camelCase to snake_case.

### Hashtags (Unicode aware)

Find #hashtags in posts, including Urdu ones, and return the tag without the #.

| | |
| --- | --- |
| JavaScript | `/(?:^\|\s)#([\p{L}\p{N}_]+)/u` |
| PHP | `/(?:^\|\s)#([\p{L}\p{N}_]+)/u` |
| Matches | `#laravel` `hi #php` |
| Rejects | `no tags` `a#b` `#` |
| Finds | `Loving #Karachi and #پاکستان #2026` → `["Karachi","پاکستان","2026"]` |

```js
const found = [...input.matchAll(/(?:^|\s)#([\p{L}\p{N}_]+)/ug)].map((m) => m[1]);
```

```php
preg_match_all('/(?:^|\s)#([\p{L}\p{N}_]+)/u', $input, $m);
$found = $m[1];
```

### @mentions

Find @usernames in a comment without matching email addresses.

| | |
| --- | --- |
| JavaScript | `/(?<![\w@])@(\w{1,30})/` |
| PHP | `/(?<![\w@])@(\w{1,30})/` |
| Matches | `@asim` `hi @dev` |
| Rejects | `user@example.com` `no mention` `@` |
| Finds | `Thanks @asim_dev and @team! Mail me at ali@example.com` → `["asim_dev","team"]` |

```js
const found = [...input.matchAll(/(?<![\w@])@(\w{1,30})/g)].map((m) => m[1]);
```

```php
preg_match_all('/(?<![\w@])@(\w{1,30})/', $input, $m);
$found = $m[1];
```

### Remove blank lines

Delete empty or whitespace-only lines from multi-line text.

| | |
| --- | --- |
| JavaScript | `/^[ \t]*\r?\n/gm` |
| PHP | `/^[ \t]*\r?\n/m` |
| Matches | `a\n\nb` `\n` |
| Rejects | `a\nb` `single line` |
| Replaces | `a\n\n\nb\n` → `a\nb\n` |
| Replaces | `one\n  \t\ntwo` → `one\ntwo` |

```js
const output = input.replace(/^[ \t]*\r?\n/gm, '');
```

```php
$output = preg_replace('/^[ \t]*\r?\n/m', '', $input);
```

### Strip invisible control characters

Remove ASCII control characters (NUL, BEL, ESC...) that break CSV imports and XML, while keeping tabs and newlines.

| | |
| --- | --- |
| JavaScript | `/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g` |
| PHP | `/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/` |
| Matches | `\x07bell` `nul\x00` |
| Rejects | `plain text\nnew line` `tab\there` |
| Replaces | `abc\x00def` → `abcdef` |
| Replaces | `tab\tok\x1B` → `tab\tok` |

```js
const output = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
```

```php
$output = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $input);
```

## HTML tasks

Quick, safe jobs on HTML you control. For untrusted HTML use a real parser.

### Strip HTML tags from trusted markup

Remove tags to get plain text for an excerpt or a meta description.

| | |
| --- | --- |
| JavaScript | `/<[^>]*>/g` |
| PHP | `/<[^>]*>/` |
| Matches | `<br>` `<p class="x">` |
| Rejects | `plain` `1 < 2` |
| Replaces | `<p>Hello <b>World</b></p>` → `Hello World` |
| Replaces | `<a href="/x">Read more</a>` → `Read more` |

```js
const output = input.replace(/<[^>]*>/g, '');
```

```php
$output = preg_replace('/<[^>]*>/', '', $input);
```

- Not a security filter. To show user HTML safely, escape it (`htmlspecialchars`, Blade `{{ }}`) or use a sanitiser such as HTML Purifier or DOMPurify. PHP also has `strip_tags()`.

### Link targets from <a href>

Collect the href of every anchor in a template or email body, quoted with " or '.

| | |
| --- | --- |
| JavaScript | `/<a\s[^>]*?(?<![\w-])href\s*=\s*(["'])(.*?)\1/gi` |
| PHP | `/<a\s[^>]*?(?<![\w-])href\s*=\s*(["'])(.*?)\1/i` |
| Matches | `<a href="x">` `<A class="btn" HREF='/y'>` |
| Rejects | `<link href="style.css">` `<abbr title="x">` `<a data-href="/preview">` |
| Finds | `<a href="/about">About</a> <a class="x" href='https://example.com'>Site</a>` → `["/about","https://example.com"]` |
| Finds | `<a data-href="/preview" href="/real">Real</a>` → `["/real"]` |

```js
const found = [...input.matchAll(/<a\s[^>]*?(?<![\w-])href\s*=\s*(["'])(.*?)\1/gi)].map((m) => m[2]);
```

```php
preg_match_all('/<a\s[^>]*?(?<![\w-])href\s*=\s*(["\'])(.*?)\1/i', $input, $m);
$found = $m[2];
```

- For whole pages use `DOMParser` in the browser or `DOMDocument` in PHP.

### Image sources from <img src>

Collect the src of every image, ignoring lookalikes such as data-src.

| | |
| --- | --- |
| JavaScript | `/<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/gi` |
| PHP | `/<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/i` |
| Matches | `<img class="x" src="y.png">` |
| Rejects | `<img data-src="lazy.jpg">` `<script src="a.js">` |
| Finds | `<img src="a.jpg" alt=""><img alt="x" src='/b.png'>` → `["a.jpg","/b.png"]` |

```js
const found = [...input.matchAll(/<img\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
```

```php
preg_match_all('/<img\b[^>]*?\ssrc\s*=\s*["\']([^"\']+)["\']/i', $input, $m);
$found = $m[1];
```

### Remove HTML comments

Delete <!-- comments --> including multi-line ones, e.g. before minifying a template.

| | |
| --- | --- |
| JavaScript | `/<!--[\s\S]*?-->/g` |
| PHP | `/<!--[\s\S]*?-->/` |
| Matches | `<!-- x -->` `a<!--\nmulti\n-->b` |
| Rejects | `<!- x ->` `plain` |
| Replaces | `a<!-- note -->b` → `ab` |
| Replaces | `<p>x</p><!--\n  TODO\n--><p>y</p>` → `<p>x</p><p>y</p>` |

```js
const output = input.replace(/<!--[\s\S]*?-->/g, '');
```

```php
$output = preg_replace('/<!--[\s\S]*?-->/', '', $input);
```

- `[\s\S]` matches any character including newlines without needing the `s` flag. The lazy `*?` stops at the first `-->`.

### Remove <script> blocks from trusted HTML

Drop inline and external script tags, e.g. when saving a page as a static snapshot.

| | |
| --- | --- |
| JavaScript | `/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi` |
| PHP | `/<script\b[^>]*>[\s\S]*?<\/script\s*>/i` |
| Matches | `<script>alert(1)</script>` `<SCRIPT src="a.js"></SCRIPT>` |
| Rejects | `<noscript>x</noscript>` `<scripts>` |
| Replaces | `<p>x</p><script src="a.js"></script><script>alert(1)</script>` → `<p>x</p>` |

```js
const output = input.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
```

```php
$output = preg_replace('/<script\b[^>]*>[\s\S]*?<\/script\s*>/i', '', $input);
```

- Never rely on this to stop XSS: event attributes (`onerror=`), `javascript:` URLs and broken markup get through. Use a sanitiser.

### Page <title> text

Read the title of an HTML document, for example in an SEO checker.

| | |
| --- | --- |
| JavaScript | `/<title[^>]*>([\s\S]*?)<\/title>/i` |
| PHP | `/<title[^>]*>([\s\S]*?)<\/title>/i` |
| Matches | `<title>Home</title>` `<TITLE lang="en">x</TITLE>` |
| Rejects | `<h1>Title</h1>` `<title>` |
| Finds | `<head><meta charset="utf-8"><title>Home \| Example</title></head>` → `["Home \| Example"]` |

```js
const found = [...input.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/ig)].map((m) => m[1]);
```

```php
preg_match_all('/<title[^>]*>([\s\S]*?)<\/title>/i', $input, $m);
$found = $m[1];
```

### Contains HTML special characters

True when text has < > & " or ' and so must be escaped before it goes into HTML.

| | |
| --- | --- |
| JavaScript | `/[<>&"']/` |
| PHP | `/[<>&"']/` |
| Matches | `<b>` `Tom & Jerry` `it's` |
| Rejects | `plain text 123` `a-b_c` |

```js
const ok = /[<>&"']/.test(input);
```

```php
$ok = preg_match('/[<>&"\']/', $input) === 1;
```

- Escaping is cheap: just always escape output (`htmlspecialchars()` or `textContent`), then you do not need this check.

## URLs and files

Pull links, hosts, query values, file extensions and video ids out of strings.

### Find URLs in text

Pull http(s) links out of a message without the trailing full stop, comma or bracket.

| | |
| --- | --- |
| JavaScript | `/https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]]/g` |
| PHP | `/https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]]/` |
| Matches | `go to https://x.io now` |
| Rejects | `ftp://example.com` `example.com` |
| Finds | `Visit https://example.com/docs, or http://example.org.` → `["https://example.com/docs","http://example.org"]` |
| Finds | `(see https://example.com/a?b=1)` → `["https://example.com/a?b=1"]` |

```js
const found = [...input.matchAll(/https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]]/g)].map((m) => m[0]);
```

```php
preg_match_all('/https?:\/\/[^\s<>"\']+[^\s<>"\'.,;:!?)\]]/', $input, $m);
$found = $m[0];
```

### Host name from a URL

Get the host from an absolute URL, skipping user:password@ and the port.

| | |
| --- | --- |
| JavaScript | `/^https?:\/\/(?:[^\/?#\\\s]*@)?(\[[0-9A-Fa-f:.]+\]\|[^:\/?#\\\s]+)/i` |
| PHP | `/^https?:\/\/(?:[^\/?#\\\s]*@)?(\[[0-9A-Fa-f:.]+\]\|[^:\/?#\\\s]+)/i` |
| Matches | `https://example.com` `http://user:pw@example.com:8080/x` |
| Rejects | `example.com/path` `mailto:a@example.com` |
| Finds | `https://user:pw@sub.example.com:8080/path?q=1` → `["sub.example.com"]` |
| Finds | `https://example.com?email=ali@example.org` → `["example.com"]` |
| Finds | `https://example.com#@example.org` → `["example.com"]` |
| Finds | `https://example.com\@example.org/` → `["example.com"]` |
| Finds | `http://[2001:db8::1]:8080/` → `["[2001:db8::1]"]` |

```js
const found = [...input.matchAll(/^https?:\/\/(?:[^\/?#\\\s]*@)?(\[[0-9A-Fa-f:.]+\]|[^:\/?#\\\s]+)/ig)].map((m) => m[1]);
```

```php
preg_match_all('/^https?:\/\/(?:[^\/?#\\\\\s]*@)?(\[[0-9A-Fa-f:.]+\]|[^:\/?#\\\\\s]+)/i', $input, $m);
$found = $m[1];
```

- In code prefer `new URL(url).hostname` or `parse_url($url, PHP_URL_HOST)`. The regex helps in log processing and SQL.
- A backslash ends the host, because browsers read `\` as `/`. An IPv6 host keeps its square brackets, as in `new URL(url).hostname`.

### Value of one query parameter

Read `utm_source` (or any name you put in its place) from a URL or a log line.

| | |
| --- | --- |
| JavaScript | `/[?&]utm_source=([^&#]*)/` |
| PHP | `/[?&]utm_source=([^&#]*)/` |
| Matches | `https://example.com/?utm_source=facebook` `/p?a=1&utm_source=x` |
| Rejects | `https://example.com/?xutm_source=a` `utm_source=x` |
| Finds | `https://example.com/?utm_source=facebook&utm_medium=cpc#top` → `["facebook"]` |

```js
const found = [...input.matchAll(/[?&]utm_source=([^&#]*)/g)].map((m) => m[1]);
```

```php
preg_match_all('/[?&]utm_source=([^&#]*)/', $input, $m);
$found = $m[1];
```

- The value is still URL encoded. Decode it with `decodeURIComponent()` or `urldecode()`, or use `URLSearchParams`.

### File extension

The part after the last dot of a file name, ignoring dotfiles like .env.

| | |
| --- | --- |
| JavaScript | `/(?<=[^\/\\.])\.([A-Za-z0-9]+)$/` |
| PHP | `/(?<=[^\/\\.])\.([A-Za-z0-9]+)$/D` |
| Matches | `a.txt` `archive.tar.gz` |
| Rejects | `.env` `README` `dir.v2/file` |
| Finds | `report.final.pdf` → `["pdf"]` |

```js
const found = [...input.matchAll(/(?<=[^\/\\.])\.([A-Za-z0-9]+)$/g)].map((m) => m[1]);
```

```php
preg_match_all('/(?<=[^\/\\\.])\.([A-Za-z0-9]+)$/D', $input, $m);
$found = $m[1];
```

### Image file name

File names that end in a common web image extension, case insensitive.

| | |
| --- | --- |
| JavaScript | `/\.(?:jpe?g\|png\|gif\|webp\|avif\|svg)$/i` |
| PHP | `/\.(?:jpe?g\|png\|gif\|webp\|avif\|svg)$/iD` |
| Matches | `photo.JPG` `a.webp` `icon.svg` `banner.jpeg` |
| Rejects | `photo.jpg.php` `image.bmp2` `png` |

```js
const ok = /\.(?:jpe?g|png|gif|webp|avif|svg)$/i.test(input);
```

```php
$ok = preg_match('/\.(?:jpe?g|png|gif|webp|avif|svg)$/iD', $input) === 1;
```

- Extensions can lie. For uploads also check the real type (`finfo_file()` or Laravel `mimes:` / `image` rules) and never serve uploads with PHP execution enabled.

### YouTube video id

The 11 character id from watch, youtu.be, embed, shorts and live links.

| | |
| --- | --- |
| JavaScript | `/(?:youtube\.com\/(?:watch\?(?:.*&)?v=\|embed\/\|shorts\/\|live\/)\|youtu\.be\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/` |
| PHP | `/(?:youtube\.com\/(?:watch\?(?:.*&)?v=\|embed\/\|shorts\/\|live\/)\|youtu\.be\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/` |
| Matches | `https://www.youtube.com/watch?v=dQw4w9WgXcQ` `https://youtu.be/dQw4w9WgXcQ?t=42` |
| Rejects | `https://vimeo.com/123456` `https://youtu.be/short` |
| Finds | `https://www.youtube.com/watch?v=dQw4w9WgXcQ` → `["dQw4w9WgXcQ"]` |
| Finds | `https://youtu.be/dQw4w9WgXcQ?t=42` → `["dQw4w9WgXcQ"]` |
| Finds | `https://www.youtube.com/embed/dQw4w9WgXcQ` → `["dQw4w9WgXcQ"]` |
| Finds | `https://youtube.com/shorts/dQw4w9WgXcQ` → `["dQw4w9WgXcQ"]` |
| Finds | `https://www.youtube.com/watch?feature=share&v=dQw4w9WgXcQ` → `["dQw4w9WgXcQ"]` |

```js
const found = [...input.matchAll(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/g)].map((m) => m[1]);
```

```php
preg_match_all('/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/', $input, $m);
$found = $m[1];
```

### Remove trailing slashes

Normalise URLs and paths by dropping trailing slashes, but keep a lone "/".

| | |
| --- | --- |
| JavaScript | `/(?<=.)\/+$/` |
| PHP | `/(?<=.)\/+$/D` |
| Matches | `a/` `https://example.com/blog/` |
| Rejects | `a` `/` |
| Replaces | `https://example.com/blog/` → `https://example.com/blog` |
| Replaces | `/docs//` → `/docs` |
| Replaces | `/` → `/` |

```js
const output = input.replace(/(?<=.)\/+$/, '');
```

```php
$output = preg_replace('/(?<=.)\/+$/D', '', $input, 1);
```

### Absolute vs relative URL

True for URLs with a scheme (https:, mailto:, data:) or protocol-relative //, false for relative paths.

| | |
| --- | --- |
| JavaScript | `/^(?:[a-z][a-z0-9+.-]*:\|\/\/)/i` |
| PHP | `/^(?:[a-z][a-z0-9+.-]*:\|\/\/)/i` |
| Matches | `https://a.com` `//cdn.example.com/x.js` `mailto:a@example.com` `data:image/png;base64,xx` |
| Rejects | `/about` `about.html` `../img/a.png` `#top` `?q=1` |

```js
const ok = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(input);
```

```php
$ok = preg_match('/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i', $input) === 1;
```

## Log parsing

Read nginx, Laravel, PHP, syslog and SSH logs field by field.

### nginx / Apache access log (combined format)

Split a combined log line into named fields: ip, user, time, method, path, protocol, status, bytes, referer and agent.

| | |
| --- | --- |
| JavaScript | `/^(?<ip>\S+) \S+ (?<user>\S+) \[(?<time>[^\]]+)\] "(?<method>[A-Z]+) (?<path>\S+) (?<protocol>[^"]+)" (?<status>\d{3}) (?<bytes>\d+\|-) "(?<referer>[^"]*)" "(?<agent>[^"]*)"$/m` |
| PHP | `/^(?<ip>\S+) \S+ (?<user>\S+) \[(?<time>[^\]]+)\] "(?<method>[A-Z]+) (?<path>\S+) (?<protocol>[^"]+)" (?<status>\d{3}) (?<bytes>\d+\|-) "(?<referer>[^"]*)" "(?<agent>[^"]*)"$/m` |
| Matches | `203.0.113.10 - - [16/Dec/2026:10:15:32 +0500] "GET /products?page=2 HTTP/1.1" 200 5123 "https://example.com/" "Mozilla/5.0 (X11; Linux x86_64)"` `198.51.100.7 - admin [16/Dec/2026:10:15:33 +0500] "POST /wp-login.php HTTP/1.1" 404 0 "-" "curl/8.5.0"` |
| Rejects | `203.0.113.10 - - [16/Dec/2026:10:15:32 +0500] "-" 400 0 "-" "-"` `just some text` |
| Finds | `203.0.113.10 - - [16/Dec/2026:10:15:32 +0500] "GET /products?page=2 HTTP/1.1" 200 5123 "-" "Mozilla/5.0"\n198.51.100.7 - - [16/Dec/2026:10:15:33 +0500] "POST /wp-login.php HTTP/1.1" 404 0 "-" "curl/8.5.0"` → `["/products?page=2","/wp-login.php"]` |

```js
const found = [...input.matchAll(/^(?<ip>\S+) \S+ (?<user>\S+) \[(?<time>[^\]]+)\] "(?<method>[A-Z]+) (?<path>\S+) (?<protocol>[^"]+)" (?<status>\d{3}) (?<bytes>\d+|-) "(?<referer>[^"]*)" "(?<agent>[^"]*)"$/mg)].map((m) => m.groups.path);
```

```php
preg_match_all('/^(?<ip>\S+) \S+ (?<user>\S+) \[(?<time>[^\]]+)\] "(?<method>[A-Z]+) (?<path>\S+) (?<protocol>[^"]+)" (?<status>\d{3}) (?<bytes>\d+|-) "(?<referer>[^"]*)" "(?<agent>[^"]*)"$/m', $input, $m);
$found = $m['path'];
```

- Junk requests are logged as `"-"` with no method or path; they do not match, so count them separately if you care.

### Laravel log entry

The first line of each entry in `storage/logs/laravel.log`: date, environment, level and message.

| | |
| --- | --- |
| JavaScript | `/^\[(?<date>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (?<env>\w+)\.(?<level>[A-Z]+): (?<message>.*)$/m` |
| PHP | `/^\[(?<date>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (?<env>\w+)\.(?<level>[A-Z]+): (?<message>.*)$/m` |
| Matches | `[2026-12-16 10:15:32] production.ERROR: SQLSTATE[HY000] [2002] Connection refused` `[2026-12-16 10:15:32] local.INFO: User logged in {"id":5}` |
| Rejects | `#0 /var/www/example.com/vendor/laravel/framework/src/Illuminate/Database/Connection.php(825)` `[2026-12-16] production.ERROR: x` |
| Finds | `[2026-12-16 10:15:32] production.ERROR: boom\n#0 {main}\n[2026-12-16 10:16:00] production.WARNING: slow query` → `["ERROR","WARNING"]` |

```js
const found = [...input.matchAll(/^\[(?<date>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (?<env>\w+)\.(?<level>[A-Z]+): (?<message>.*)$/mg)].map((m) => m.groups.level);
```

```php
preg_match_all('/^\[(?<date>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (?<env>\w+)\.(?<level>[A-Z]+): (?<message>.*)$/m', $input, $m);
$found = $m['level'];
```

### PHP error log line

Time, type, message, file and line from PHP's error_log, including Fatal, Parse, Warning, Notice and Deprecated.

| | |
| --- | --- |
| JavaScript | `/^\[(?<time>\d{2}-[A-Z][a-z]{2}-\d{4} \d{2}:\d{2}:\d{2}(?: [\w\/+-]+)?)\] PHP (?<type>Fatal error\|Parse error\|Warning\|Notice\|Deprecated):\s+(?<message>.+?)(?: in (?<file>\S+) on line (?<line>\d+))?$/m` |
| PHP | `/^\[(?<time>\d{2}-[A-Z][a-z]{2}-\d{4} \d{2}:\d{2}:\d{2}(?: [\w\/+-]+)?)\] PHP (?<type>Fatal error\|Parse error\|Warning\|Notice\|Deprecated):\s+(?<message>.+?)(?: in (?<file>\S+) on line (?<line>\d+))?$/m` |
| Matches | `[16-Dec-2026 10:15:32 UTC] PHP Warning:  Undefined variable $x in /var/www/example.com/index.php on line 12` `[16-Dec-2026 10:15:32 Asia/Karachi] PHP Fatal error:  Uncaught Error: Call to undefined function foo() in /var/www/example.com/index.php:3` |
| Rejects | `PHP Warning: no timestamp` `[16-Dec-2026 10:15:32 UTC] Something else` |
| Finds | `[16-Dec-2026 10:15:32 UTC] PHP Warning:  Undefined variable $x in /var/www/example.com/index.php on line 12` → `["/var/www/example.com/index.php"]` |

```js
const found = [...input.matchAll(/^\[(?<time>\d{2}-[A-Z][a-z]{2}-\d{4} \d{2}:\d{2}:\d{2}(?: [\w\/+-]+)?)\] PHP (?<type>Fatal error|Parse error|Warning|Notice|Deprecated):\s+(?<message>.+?)(?: in (?<file>\S+) on line (?<line>\d+))?$/mg)].map((m) => m.groups.file);
```

```php
preg_match_all('/^\[(?<time>\d{2}-[A-Z][a-z]{2}-\d{4} \d{2}:\d{2}:\d{2}(?: [\w\/+-]+)?)\] PHP (?<type>Fatal error|Parse error|Warning|Notice|Deprecated):\s+(?<message>.+?)(?: in (?<file>\S+) on line (?<line>\d+))?$/m', $input, $m);
$found = $m['file'];
```

### nginx error log line

Time, level, process id, connection id and message from `/var/log/nginx/error.log`.

| | |
| --- | --- |
| JavaScript | `/^(?<time>\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}) \[(?<level>\w+)\] (?<pid>\d+)#(?<tid>\d+): (?:\*(?<cid>\d+) )?(?<message>.*)$/m` |
| PHP | `/^(?<time>\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}) \[(?<level>\w+)\] (?<pid>\d+)#(?<tid>\d+): (?:\*(?<cid>\d+) )?(?<message>.*)$/m` |
| Matches | `2026/12/16 10:15:32 [error] 1234#1234: *5678 connect() to unix:/run/php/php8.3-fpm.sock failed (2: No such file or directory) while connecting to upstream, client: 203.0.113.10, server: example.com` `2026/12/16 10:15:32 [warn] 1234#1234: conflicting server name "example.com" on 0.0.0.0:80, ignored` |
| Rejects | `203.0.113.10 - - [16/Dec/2026:10:15:32 +0500] "GET / HTTP/1.1" 200 5 "-" "-"` |
| Finds | `2026/12/16 10:15:32 [error] 1#1: *2 upstream timed out\n2026/12/16 10:15:33 [crit] 1#1: *3 SSL_do_handshake() failed` → `["error","crit"]` |

```js
const found = [...input.matchAll(/^(?<time>\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}) \[(?<level>\w+)\] (?<pid>\d+)#(?<tid>\d+): (?:\*(?<cid>\d+) )?(?<message>.*)$/mg)].map((m) => m.groups.level);
```

```php
preg_match_all('/^(?<time>\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}) \[(?<level>\w+)\] (?<pid>\d+)#(?<tid>\d+): (?:\*(?<cid>\d+) )?(?<message>.*)$/m', $input, $m);
$found = $m['level'];
```

- "connect() to unix:...sock failed" means PHP-FPM is down or the socket path in `fastcgi_pass` is wrong: the classic 502.

### Syslog line (auth.log, syslog)

Classic BSD syslog lines: timestamp, host, program, optional pid and message.

| | |
| --- | --- |
| JavaScript | `/^(?<time>[A-Z][a-z]{2} [ \d]\d \d{2}:\d{2}:\d{2}) (?<host>\S+) (?<program>[\w.\/-]+)(?:\[(?<pid>\d+)\])?: (?<message>.*)$/m` |
| PHP | `/^(?<time>[A-Z][a-z]{2} [ \d]\d \d{2}:\d{2}:\d{2}) (?<host>\S+) (?<program>[\w.\/-]+)(?:\[(?<pid>\d+)\])?: (?<message>.*)$/m` |
| Matches | `Dec 16 10:15:32 web1 sshd[2345]: Accepted publickey for deploy from 203.0.113.10 port 52144 ssh2` `Dec  6 04:02:01 web1 CRON[999]: (root) CMD (run-parts /etc/cron.hourly)` `Dec 16 10:15:32 web1 kernel: Out of memory: Killed process 4321 (mysqld)` |
| Rejects | `2026-12-16T10:15:32+05:00 web1 sshd[1]: x` |
| Finds | `Dec 16 10:15:32 web1 sshd[2345]: hello\nDec 16 10:15:33 web1 kernel: oom` → `["sshd","kernel"]` |

```js
const found = [...input.matchAll(/^(?<time>[A-Z][a-z]{2} [ \d]\d \d{2}:\d{2}:\d{2}) (?<host>\S+) (?<program>[\w.\/-]+)(?:\[(?<pid>\d+)\])?: (?<message>.*)$/mg)].map((m) => m.groups.program);
```

```php
preg_match_all('/^(?<time>[A-Z][a-z]{2} [ \d]\d \d{2}:\d{2}:\d{2}) (?<host>\S+) (?<program>[\w.\/-]+)(?:\[(?<pid>\d+)\])?: (?<message>.*)$/m', $input, $m);
$found = $m['program'];
```

- Newer Ubuntu releases write ISO timestamps (`2026-12-16T10:15:32.123456+05:00`). Swap the time group for `\S+` to read both.

### IPs behind failed SSH logins

Pull the source IP from "Failed password" lines in `/var/log/auth.log` to spot brute force attacks.

| | |
| --- | --- |
| JavaScript | `/Failed password for (?:invalid user )?(\S+) from (\d{1,3}(?:\.\d{1,3}){3}) port \d+/` |
| PHP | `/Failed password for (?:invalid user )?(\S+) from (\d{1,3}(?:\.\d{1,3}){3}) port \d+/` |
| Matches | `Dec 16 10:15:32 web1 sshd[2345]: Failed password for root from 198.51.100.24 port 40123 ssh2` `sshd[77]: Failed password for invalid user admin from 198.51.100.23 port 40122 ssh2` |
| Rejects | `Dec 16 10:15:32 web1 sshd[2345]: Accepted password for deploy from 203.0.113.10 port 52144 ssh2` |
| Finds | `Dec 16 10:15:32 web1 sshd[2345]: Failed password for invalid user admin from 198.51.100.23 port 40122 ssh2\nDec 16 10:15:40 web1 sshd[2346]: Failed password for root from 198.51.100.24 port 40123 ssh2` → `["198.51.100.23","198.51.100.24"]` |

```js
const found = [...input.matchAll(/Failed password for (?:invalid user )?(\S+) from (\d{1,3}(?:\.\d{1,3}){3}) port \d+/g)].map((m) => m[2]);
```

```php
preg_match_all('/Failed password for (?:invalid user )?(\S+) from (\d{1,3}(?:\.\d{1,3}){3}) port \d+/', $input, $m);
$found = $m[2];
```

- Fail2ban does this for you. On the shell: `grep -oP` with the same pattern piped into `sort | uniq -c | sort -rn`.

### 5xx responses in an access log

Find server errors in combined format lines by looking at the status right after the request.

| | |
| --- | --- |
| JavaScript | `/" (5\d{2}) (?=\d+ \|- )/` |
| PHP | `/" (5\d{2}) (?=\d+ \|- )/` |
| Matches | `203.0.113.10 - - [16/Dec/2026:10:15:32 +0500] "GET / HTTP/1.1" 502 157 "-" "curl/8.5.0"` |
| Rejects | `203.0.113.10 - - [16/Dec/2026:10:15:32 +0500] "GET / HTTP/1.1" 200 500 "-" "curl/8.5.0"` `"GET /500 HTTP/1.1" 404 12 "-" "-"` |
| Finds | `"GET / HTTP/1.1" 502 157 "-"\n"GET /a HTTP/1.1" 200 500 "-"\n"POST /b HTTP/1.1" 504 0 "-"` → `["502","504"]` |

```js
const found = [...input.matchAll(/" (5\d{2}) (?=\d+ |- )/g)].map((m) => m[1]);
```

```php
preg_match_all('/" (5\d{2}) (?=\d+ |- )/', $input, $m);
$found = $m[1];
```

- Anchoring on the closing quote of the request avoids false hits on a byte count of 500.

### Bot and script user agents

Flag crawlers, link previews, headless browsers and command line clients in user agent strings.

| | |
| --- | --- |
| JavaScript | `/bot\|crawl\|spider\|slurp\|facebookexternalhit\|headlesschrome\|python-requests\|curl\/\|wget\//i` |
| PHP | `/bot\|crawl\|spider\|slurp\|facebookexternalhit\|headlesschrome\|python-requests\|curl\/\|wget\//i` |
| Matches | `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)` `curl/8.5.0` `facebookexternalhit/1.1` `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/120.0.0.0 Safari/537.36` |
| Rejects | `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36` `Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1` |

```js
const ok = /bot|crawl|spider|slurp|facebookexternalhit|headlesschrome|python-requests|curl\/|wget\//i.test(input);
```

```php
$ok = preg_match('/bot|crawl|spider|slurp|facebookexternalhit|headlesschrome|python-requests|curl\/|wget\//i', $input) === 1;
```

- User agents are easy to fake. Good for analytics filtering, not for security. A few phone models contain "bot" in their name, so expect rare false positives.

## Developer formats

Versions, hashes, .env lines, Markdown, JWTs and code comments.

### Semantic version

The official SemVer 2.0 pattern, with pre-release and build metadata in groups 4 and 5.

| | |
| --- | --- |
| JavaScript | `/^(0\|[1-9]\d*)\.(0\|[1-9]\d*)\.(0\|[1-9]\d*)(?:-((?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/` |
| PHP | `/^(0\|[1-9]\d*)\.(0\|[1-9]\d*)\.(0\|[1-9]\d*)(?:-((?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/D` |
| Matches | `1.0.0` `2.10.3-beta.1` `1.0.0-rc.1+build.5` `0.0.1` |
| Rejects | `1.0` `v1.0.0` `01.0.0` `1.0.0-` `1.0.0-01` |

```js
const ok = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/.test(input);
```

```php
$ok = preg_match('/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/D', $input) === 1;
```

- Strip a leading `v` from Git tags before checking.

### Git commit hash

A short (7+) or full 40 character SHA-1 commit id, or a 64 character SHA-256 one.

| | |
| --- | --- |
| JavaScript | `/^(?:[0-9a-f]{7,40}\|[0-9a-f]{64})$/` |
| PHP | `/^(?:[0-9a-f]{7,40}\|[0-9a-f]{64})$/D` |
| Matches | `11459fc` `11459fc0e1d2b3a4c5d6e7f8091a2b3c4d5e6f70` |
| Rejects | `11459f` `11459fg` `XYZ1234` `11459FC` |

```js
const ok = /^(?:[0-9a-f]{7,40}|[0-9a-f]{64})$/.test(input);
```

```php
$ok = preg_match('/^(?:[0-9a-f]{7,40}|[0-9a-f]{64})$/D', $input) === 1;
```

### .env line (KEY=value)

Parse `.env` lines into key and value, allowing an `export` prefix and skipping comments.

| | |
| --- | --- |
| JavaScript | `/^[ \t]*(?:export[ \t]+)?(?<key>[A-Za-z_][A-Za-z0-9_]*)[ \t]*=[ \t]*(?<value>.*)$/m` |
| PHP | `/^[ \t]*(?:export[ \t]+)?(?<key>[A-Za-z_][A-Za-z0-9_]*)[ \t]*=[ \t]*(?<value>.*)$/m` |
| Matches | `APP_NAME=Laravel` `export DB_HOST=127.0.0.1` `MAIL_FROM_NAME="${APP_NAME}"` `EMPTY=` |
| Rejects | `# comment` `1KEY=x` `KEY` `KEY NAME=x` |
| Finds | `APP_ENV=production\n# APP_DEBUG is false in prod\nAPP_DEBUG=false` → `["APP_ENV","APP_DEBUG"]` |
| Finds | `DB_PASSWORD=\nDB_HOST=127.0.0.1` → `["DB_PASSWORD","DB_HOST"]` |

```js
const found = [...input.matchAll(/^[ \t]*(?:export[ \t]+)?(?<key>[A-Za-z_][A-Za-z0-9_]*)[ \t]*=[ \t]*(?<value>.*)$/mg)].map((m) => m.groups.key);
```

```php
preg_match_all('/^[ \t]*(?:export[ \t]+)?(?<key>[A-Za-z_][A-Za-z0-9_]*)[ \t]*=[ \t]*(?<value>.*)$/m', $input, $m);
$found = $m['key'];
```

- Quoting, escapes and `${VAR}` expansion need a real parser such as `vlucas/phpdotenv` or `dotenv`.

### PHP variable names

Find `$variables` in PHP source (ASCII names).

| | |
| --- | --- |
| JavaScript | `/\$[A-Za-z_][A-Za-z0-9_]*/` |
| PHP | `/\$[A-Za-z_][A-Za-z0-9_]*/` |
| Matches | `$user` `echo $this->name;` |
| Rejects | `price` `$ 5` `$1abc` |
| Finds | `$total = $price * $qty;` → `["$total","$price","$qty"]` |

```js
const found = [...input.matchAll(/\$[A-Za-z_][A-Za-z0-9_]*/g)].map((m) => m[0]);
```

```php
preg_match_all('/\$[A-Za-z_][A-Za-z0-9_]*/', $input, $m);
$found = $m[0];
```

- PHP also allows bytes 0x80 to 0xFF in names; add `\x80-\xff` to both classes (without the `u` flag) to include them.

### Markdown links

Text, URL and optional title from [text](url "title"), skipping images.

| | |
| --- | --- |
| JavaScript | `/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/` |
| PHP | `/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/` |
| Matches | `[a](b)` `see [docs](https://example.com)` |
| Rejects | `![logo](logo.png)` `[text] (space)` `plain` |
| Finds | `See [docs](https://example.com/docs) and [home](/ "Home"), not ![logo](logo.png).` → `["https://example.com/docs","/"]` |

```js
const found = [...input.matchAll(/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g)].map((m) => m[2]);
```

```php
preg_match_all('/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/', $input, $m);
$found = $m[2];
```

### Markdown headings

ATX headings (# to ######) with the level in group 1 and the text in group 2, e.g. to build a table of contents.

| | |
| --- | --- |
| JavaScript | `/^(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t\r]*$/m` |
| PHP | `/^(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t\r]*$/m` |
| Matches | `# Title` `### Install ###` |
| Rejects | `####### seven` `#hashtag` `text` |
| Finds | `# Title\n## Install ##\nText\n###No space` → `["Title","Install"]` |
| Finds | `# Learn C#\n##\nText after an empty heading` → `["Learn C#"]` |

```js
const found = [...input.matchAll(/^(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t\r]*$/mg)].map((m) => m[2]);
```

```php
preg_match_all('/^(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t\r]*$/m', $input, $m);
$found = $m[2];
```

- Headings inside fenced code blocks also match; skip fenced blocks first if that matters.

### JSON Web Token shape

Three base64url parts separated by dots (the signature may be empty).

| | |
| --- | --- |
| JavaScript | `/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/` |
| PHP | `/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/D` |
| Matches | `eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0In0.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk` `eyJhbGciOiJub25lIn0.eyJzdWIiOiIxIn0.` |
| Rejects | `abc.def` `a.b.c.d` `eyJ+abc.eyJ/def.sig=` `Bearer abc.def.ghi` |

```js
const ok = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/.test(input);
```

```php
$ok = preg_match('/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/D', $input) === 1;
```

- Shape only. Always verify the signature with a JWT library and reject `alg: none`.

### TODO and FIXME comments

Find TODO, FIXME and HACK notes in //, #, /* and <!-- comments and return the note text.

| | |
| --- | --- |
| JavaScript | `/(?:\/\/\|#\|\/\*\|<!--)\s*(?:TODO\|FIXME\|HACK)\b:?[ \t]*(.*)/` |
| PHP | `/(?:\/\/\|#\|\/\*\|<!--)\s*(?:TODO\|FIXME\|HACK)\b:?[ \t]*(.*)/` |
| Matches | `// TODO: add tests` `<!-- FIXME broken link -->` |
| Rejects | `todo list` `// remember to do it` |
| Finds | `// TODO: add tests\n$x = 1; # FIXME handle null` → `["add tests","handle null"]` |
| Finds | `// TODO\nreturn null;` → `[""]` |

```js
const found = [...input.matchAll(/(?:\/\/|#|\/\*|<!--)\s*(?:TODO|FIXME|HACK)\b:?[ \t]*(.*)/g)].map((m) => m[1]);
```

```php
preg_match_all('/(?:\/\/|#|\/\*|<!--)\s*(?:TODO|FIXME|HACK)\b:?[ \t]*(.*)/', $input, $m);
$found = $m[1];
```

## Passwords and codes

Password rules, PINs, OTPs and suspicious repetition.

### Password rules (upper, lower, digit, symbol)

8 to 64 characters without spaces, with at least one lowercase letter, uppercase letter, digit and symbol.

| | |
| --- | --- |
| JavaScript | `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,64}$/` |
| PHP | `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,64}$/D` |
| Matches | `Str0ng!Pass` `Karachi@2026` |
| Rejects | `password` `Password1` `P@ss1` `Pass word1!` |

```js
const ok = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,64}$/.test(input);
```

```php
$ok = preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,64}$/D', $input) === 1;
```

- Current NIST advice favours length and a breached-password check over composition rules. Laravel: `Password::min(12)->uncompromised()`.

### No whitespace at all

Non-empty value with no spaces, tabs or newlines, e.g. API keys and tokens.

| | |
| --- | --- |
| JavaScript | `/^\S+$/` |
| PHP | `/^\S+$/D` |
| Matches | `abc` `a-b_c` |
| Rejects | `a b` `  ` ` x` `tab\there` |

```js
const ok = /^\S+$/.test(input);
```

```php
$ok = preg_match('/^\S+$/D', $input) === 1;
```

### PIN or OTP code (4 to 6 digits)

Numeric one-time codes as sent by SMS or authenticator apps.

| | |
| --- | --- |
| JavaScript | `/^\d{4,6}$/` |
| PHP | `/^\d{4,6}$/D` |
| Matches | `1234` `123456` |
| Rejects | `123` `1234567` `12a4` `12 34` |

```js
const ok = /^\d{4,6}$/.test(input);
```

```php
$ok = preg_match('/^\d{4,6}$/D', $input) === 1;
```

### Same character three or more times

Detect runs like "aaa" or "1111", e.g. to reject weak PINs or spot keyboard mashing.

| | |
| --- | --- |
| JavaScript | `/(.)\1{2,}/` |
| PHP | `/(.)\1{2,}/` |
| Matches | `aaa` `Passsword` `1111` |
| Rejects | `aab` `abcabc` |

```js
const ok = /(.)\1{2,}/.test(input);
```

```php
$ok = preg_match('/(.)\1{2,}/', $input) === 1;
```

---

Built by [Asim Saleem](https://www.asimsaleem.dev). MIT licensed.
