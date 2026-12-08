#!/usr/bin/env node
// Breeze brand-check — fails any Breeze surface that uses a colour or a font that is not in tokens.json,
// and fails when DESIGN.md's generated regions are stale (runs build-design.mjs --check).
//
// Run:  node data/brand/breeze/brand-check.mjs                 scan data/brand/breeze/** (default root)
//       node data/brand/breeze/brand-check.mjs --root <dir>    scan another tree too (breezehw.com source, PDF script); repeatable
//       node data/brand/breeze/brand-check.mjs --selftest      prove the checker can fail (exit 0 = it caught the planted faults)
// Exit: 0 clean · 1 violations · 2 the checker itself could not run.
//
// What counts as a colour: #RGB / #RRGGBB / #RRGGBBAA, rgb()/rgba(), the CSS keywords black/white, and — in .mjs/.js only —
// a quoted bare 6-hex string ('1B2528', the DOCX builder's form). Fonts: CSS font-family (declaration or SVG attribute),
// Google Fonts `family=` names, and the DOCX builder's ascii/hAnsi/eastAsia names. First family in a stack must be a token
// family; later ones may be token families or tokens.type.fallbacks.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative, extname } from 'node:path';
import { T, C, BRAND, palette, families } from './kit/tokens.mjs';

// Records, not surfaces: they show rejected colours on purpose. Printed in every report so the gap is visible.
const EXCLUDE = [/^brand-check\.mjs$/, /^review\//,/^breeze-[a-z-]+-2026-07-29\.html$/, /^PLAN-[\d-]+\.md$/, /^BRIEF\.md$/, /^DESIGN\.md$/, /^tokens\.json$/, /(^|\/)\.[^/]+/, /(^|\/)node_modules\//, /(^|\/)\.next\//, /(^|\/)dist\//];
const EXT = new Set(['.html', '.htm', '.css', '.svg', '.mjs', '.js', '.jsx', '.ts', '.tsx', '.json', '.md', '.py']);

const PAL = palette().byHex;
const FAM = new Set(families().map(f => f.family.toLowerCase())), FALL = new Set(T.type.fallbacks.map(f => f.toLowerCase()));
const CJK = new Set(families().filter(f => f.role.startsWith('cjk')).map(f => f.family.toLowerCase()));
const LATIN = new Set([...FAM].filter(f => !CJK.has(f)));
if (!CJK.size || !LATIN.size) { console.error('FAIL brand-check: tokens.type has no CJK or no Latin family (role names changed?)'); process.exit(2); }
const KNOWN_BAD = new Map(); // a specific reason for colours we have already ruled out
for (const [k, v] of Object.entries(T.sisters)) if (!k.startsWith('_') && !PAL.has(v.toUpperCase())) KNOWN_BAD.set(v.toUpperCase(), `sister brand: ${k}`);
for (const [k, v] of Object.entries(T.retired || {})) if (!k.startsWith('_') && !PAL.has(k.toUpperCase())) KNOWN_BAD.set(k.toUpperCase(), `retired: ${v}`);
const LIFT = C.hw.light.toUpperCase(); // the Hardware accent: text only on an ink ground

const hex6 = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return `#${h.slice(0, 6).toUpperCase()}`; };
const toHex = (r, g, b) => `#${[r, g, b].map(n => Math.round(+n).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
const lineOf = (s, i) => s.slice(0, i).split('\n').length;

export function scan(text, ext) {
  // The text inside <code>…</code> documents a value (a rejected colour, a sister brand); it is never applied.
  // Blank it, keeping length and line breaks; the element's own attributes (style="…") are still scanned.
  if (['.html', '.htm'].includes(ext)) text = text.replace(/(<code\b[^>]*>)([\s\S]*?)(<\/code>)/g, (_, a, b, c) => a + b.replace(/[^\n]/g, ' ') + c);
  // Inside @font-face, font-family names a face (one family, no fallbacks); it is not a stack. Blank the declaration.
  text = text.replace(/@font-face\s*\{[^}]*/g, m => m.replace(/font-family\s*:[^;]*/i, d => d.replace(/[^\n]/g, ' ')));
  const out = [],colour = (i, raw, hex) => { if (!PAL.has(hex)) out.push({ line: lineOf(text, i), kind: 'colour', value: raw, why: KNOWN_BAD.get(hex) || `${hex} is not a token` }); };
  for (const m of text.matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g)) {
    const pre = text[m.index - 1] || '';
    if (/[&\w]/.test(pre)) continue;                        // &#123; entities, url fragments like foo#abc
    if (m[1].length === 3 && /^\d{3}$/.test(m[1]) && /[?&=]/.test(text.slice(m.index - 3, m.index))) continue;
    colour(m.index, m[0], hex6(m[0]));
  }
  for (const m of text.matchAll(/rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/gi)) colour(m.index, m[0] + ')', toHex(m[1], m[2], m[3]));
  if (['.css', '.html', '.htm', '.svg'].includes(ext)) for (const m of text.matchAll(/(?:color|fill|stroke|background(?:-color)?|border(?:-[a-z]+)?)\s*[:=]\s*["']?(black|white)\b/gi)) colour(m.index, m[1], m[1].toLowerCase() === 'white' ? '#FFFFFF' : '#000000');
  // Web app code writes colours with '#'; there an all-digit quoted string is a number ("100000" in a form whitelist,
  // 2026-11-09 false positive), so only the DOCX/ReportLab builders (.mjs/.py) are read for all-digit bare hex.
  if (['.mjs', '.js', '.ts', '.py'].includes(ext)) for (const m of text.matchAll(/['"]([0-9A-Fa-f]{6})['"]/g)) {
    if (/^\d{6}$/.test(m[1]) && ['.js', '.ts'].includes(ext)) continue;
    colour(m.index, m[0], `#${m[1].toUpperCase()}`);
  }

  // The Hardware accent is text or mark only on an ink ground (ruled 2026-12-08; it is 1.3:1 on white). A fill under ink
  // text is fine on any ground, so fills are not refused. What is refused, because the checker cannot see the ground:
  //  1. a Tailwind text utility with the accent (`text-hw`, `text-[#C6F135]`, behind any variant). Use `lift-on-ink`;
  //  2. an inline `color:` set to the accent (style attribute, style object, template string) unless the same line sets an
  //     ink background;
  //  3. the mark in the accent (the Lift mark file, a dark lockup, an accent fill/stroke utility, the mark path filled
  //     with the accent) on a tag that does not carry the `on-ink` marker, or that names a light ground;
  //  4. a CSS rule that sets `color:` to the accent unless EVERY selector in its list sits on an ink ground
  //     (`.on-ink` / `.bg-ink`) and the rule itself sets no other background. A comment does not count.
  const LIFT_V = `(?:${LIFT}|var\\(--(?:color-)?(?:hw|lift|lime)\\))`, INK_V = `(?:${C.ink}|${C.ink2}|var\\(--(?:color-)?ink-?2?\\)|transparent|none|inherit)`;
  const LIGHT_GROUND = /(?<![\w-])bg-(?:white|air|hw-tint|hairline)(?![\w-])/, ON_INK = /(?<![\w.-])on-ink(?![\w-])/;
  const tagAt = i => { const a = text.lastIndexOf('<', i), b = text.indexOf('>', i); return a < 0 ? text.slice(Math.max(0, i - 200), i + 200) : text.slice(a, b < 0 ? i + 200 : b + 1); };
  const lineAt = i => text.slice(text.lastIndexOf('\n', i) + 1, (text.indexOf('\n', i) + 1 || text.length + 1) - 1);
  const lift = (i, value, why) => out.push({ line: lineOf(text, i), kind: 'colour', value, why });
  if (['.tsx', '.jsx', '.ts', '.js', '.mjs', '.html', '.htm'].includes(ext)) {
    for (const m of text.matchAll(new RegExp(`(?<![\\w-])(?:[a-z-]+:)*text-(?:hw(?:\\/\\d+)?|\\[(?:color:)?${LIFT_V}\\](?:\\/\\d+)?)(?![\\w-])`, 'gi')))
      lift(m.index, m[0], 'accent as text on an unknown ground — use lift-on-ink (it resolves only on an ink ground)');
    for (const m of text.matchAll(new RegExp(`(?<![-\\w])color\\s*:\\s*["'\`]?\\s*${LIFT_V}`, 'gi')))
      if (!new RegExp(`background(?:-color|Color)?\\s*:\\s*["'\`]?\\s*(?:${C.ink}|${C.ink2})`, 'i').test(lineAt(m.index))) {
        if (['.html', '.htm'].includes(ext) && /<style[\s>]/i.test(text) && !/style\s*=\s*["'][^"']*$/.test(text.slice(text.lastIndexOf('<', m.index), m.index))) continue; // a <style> rule: judged below
        lift(m.index, m[0], 'accent as inline text colour without an ink background on the same line');
      }
    const markRe = new RegExp(`mark-lift\\.svg|lockup-[\\w-]+-dark\\.svg|(?<![\\w-])(?:[a-z-]+:)*(?:fill|stroke)-(?:hw|\\[${LIFT_V}\\])(?![\\w-])`, 'gi');
    for (const m of text.matchAll(markRe)) { const t = tagAt(m.index); if (!/^<[a-zA-Z]/.test(t)) continue; /* a file name in build code, not an element */ if (!ON_INK.test(t) || LIGHT_GROUND.test(t)) lift(m.index, m[0], 'accent mark without an on-ink marker on its tag (or on a light ground)'); }
    const P = T.mark.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const m of text.matchAll(new RegExp(`<path\\b[^>]*\\bd=["']${P}["'][^>]*>`, 'g')))
      if (new RegExp(`fill=["']${LIFT}["']`, 'i').test(m[0]) && !ON_INK.test(m[0])) lift(m.index, 'mark path fill=' + LIFT, 'accent mark without an on-ink marker on its tag');
  }
  if (['.css', '.html', '.htm'].includes(ext)) {
    const css = text.replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ' '));
    for (const m of css.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
      const d = m[2].match(new RegExp(`(?<![-\\w])color\\s*:\\s*${LIFT_V}`, 'i'));
      if (!d) continue;
      const sels = m[1].replace(/^[\s\S]*[>;]/, '').split(',').map(x => x.trim()).filter(Boolean);
      const grounded = sels.length && sels.every(x => /\.(?:on-ink|bg-ink)(?![\w-])/.test(x));
      const otherBg = new RegExp(`background(?:-color)?\\s*:(?!\\s*${INK_V})`, 'i').test(m[2]);
      if (!grounded || otherBg) lift(m.index + m[0].indexOf(d[0]), d[0], !grounded ? 'accent as text: every selector must sit on an ink ground (.on-ink / .bg-ink)' : 'accent as text in a rule that sets a non-ink background');
    }
  }
  // CSS colour names are colours too (`color:rebeccapurple` passed unseen before 2026-12-09). white and black are judged above.
  if (['.css', '.html', '.htm', '.svg'].includes(ext))
    for (const m of text.matchAll(/(?<![\w-])(?:color|fill|stroke|background(?:-color)?|border(?:-[a-z]+)*|outline(?:-color)?|text-decoration(?:-color)?|stop-color|flood-color)\s*[:=]\s*["']?(?:[\w.]+\s+)*?(aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|dark[a-z]+|deep[a-z]+|dimgr[ae]y|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gr[ae]y|green|greenyellow|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|light[a-z]+|lime|limegreen|linen|magenta|maroon|medium[a-z]+|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|pale[a-z]+|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategr[ae]y|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|whitesmoke|yellow|yellowgreen)(?![\w-])/gi))
      out.push({ line: lineOf(text, m.index), kind: 'colour', value: m[1], why: 'a CSS colour name is not a token' });

  const stack = (i, raw, css = false) => {
    // var(--x) names no family and is skipped; the fallback inside var(--x, Family) is a family and is read (2026-12-09).
    const fams = raw.replace(/var\(\s*--[\w-]+\s*,/g, '').replace(/var\(\s*--[\w-]+\s*\)/g, '').replace(/\)/g, '').split(',').map(f => f.trim().replace(/^['"]|['"]$/g, '').trim()).filter(Boolean);
    if (!fams.length || /^(inherit|initial|unset)/.test(fams[0])) return;
    fams.forEach((f, n) => {
      const lc = f.toLowerCase();
      if (FAM.has(lc)) return;
      if (n > 0 && FALL.has(lc)) return;
      out.push({ line: lineOf(text, i), kind: 'font', value: f, why: n === 0 && FALL.has(lc) ? 'a fallback may not lead a stack' : 'not a token family' });
    });
    // A Latin-only stack sends any Chinese character to a system font (PingFang, variable ⇒ Type3 in PDF). Measured in the
    // July SCM templates 2026-11-08: th / .sec / .party .role. Every CSS stack led by a Latin family names a CJK token family.
    if (css && LATIN.has(fams[0].toLowerCase()) && !fams.some(f => CJK.has(f.toLowerCase())))
      out.push({ line: lineOf(text, i), kind: 'font', value: raw.trim(), why: 'Latin-only stack: add a CJK token family (Noto Sans SC) before the generic' });
  };
  // Two forms of the CSS declaration: unquoted / single-quoted families, and a stack that opens with a double-quoted
  // family. (Before 2026-11-08 only the first form was read, so `font-family:"Inter"` passed unseen.)
  for (const m of text.matchAll(/font-family\s*:\s*([^;}"\n]+)/gi)) stack(m.index, m[1], true);
  for (const m of text.matchAll(/font-family\s*:\s*((?:"[^"\n]*"\s*,?\s*)+[^;}\n"<]*)/gi)) stack(m.index, m[1], true);
  for (const m of text.matchAll(/font-family\s*=\s*"([^"]+)"/gi)) stack(m.index, m[1].replace(/&quot;|&#39;/g, "'"), true);
  for (const m of text.matchAll(/fonts\.googleapis\.com\/css2?\?[^"'\s)]+/g))
    for (const f of m[0].matchAll(/family=([^:&]+)/g)) stack(m.index, decodeURIComponent(f[1].replace(/\+/g, ' ')));
  if (['.mjs', '.js', '.ts'].includes(ext)) for (const m of text.matchAll(/(?:ascii|hAnsi|eastAsia|font)\s*:\s*'([^']+)'/g)) stack(m.index, m[1]);
  // A web app hides fonts and colours in three places the declarations above never see (found re-skinning breezehw.com,
  // 2026-11-09): Tailwind v4 `@theme { --font-sans: … }`, `next/font/google` imports, and Tailwind's own palette classes.
  for (const m of text.matchAll(/--font-[\w-]+\s*:\s*([^;}\n]+)/g)) stack(m.index, m[1], true);
  for (const m of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/g))
    for (const n of m[1].split(',').map(s => s.trim().split(/\s+as\s+/)[0]).filter(Boolean)) stack(m.index, n.replace(/_/g, ' '));
  if (['.tsx', '.jsx', '.ts', '.js', '.html', '.htm'].includes(ext))
    for (const m of text.matchAll(/(?<![\w-])(?:bg|text|border(?:-[trblxy])?|from|to|via|ring|fill|stroke|divide|outline|decoration|shadow|accent|caret|placeholder)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}|black)(?![\w-])/g))
      out.push({ line: lineOf(text, m.index), kind: 'colour', value: m[0], why: 'Tailwind palette class, not a token — use the theme token (ink, sub, rule, hairline, hw, danger, caution …)' });
  // ReportLab and friends name fonts by file: Inter-Bold.ttf. Compare the family part with the token families, spaces removed.
  if (ext === '.py') for (const m of text.matchAll(/["']([A-Za-z]+)-(?:\d{3}|wdth\d+-\d{3}|Regular|Bold|Medium|SemiBold|Light|Italic|Thin|ExtraBold|Black)\w*\.ttf["']/g))
    if (![...FAM].some(f => f.replace(/\s+/g, '') === m[1].toLowerCase())) out.push({ line: lineOf(text, m.index), kind: 'font', value: m[1], why: 'font file is not a token family' });
  return out;
}

function walk(root, base = root, acc = []) {
  for (const n of readdirSync(root)) {
    const p = join(root, n), rel = relative(base, p);
    if (EXCLUDE.some(re => re.test(rel))) continue;
    const s = statSync(p);
    if (s.isDirectory()) walk(p, base, acc); else if (EXT.has(extname(n).toLowerCase())) acc.push({ p, rel });
  }
  return acc;
}

function selftest() {
  const cases = [
    ['clean CSS', '.css', `a{color:${C.ink};font-family:"Archivo","Noto Sans SC","PingFang SC",sans-serif;background:#fff}`, 0],
    ['double-quoted off-token font', '.css', 'a{font-family:"Inter",sans-serif}', 1],
    ['retired face', '.css', 'a{font-family:"IBM Plex Sans","Noto Sans SC",sans-serif}', 1],
    ['Latin-only stack (double quotes)', '.css', 'th{font-family:"Archivo";font-weight:700}', 1],
    ['Latin-only stack (single quotes)', '.css', "a{font-family:'JetBrains Mono',monospace}", 1],
    ['Latin + CJK stack', '.css', `a{font-family:'JetBrains Mono','Noto Sans SC',monospace}`, 0],
    ['CJK-led stack', '.css', 'a{font-family:"Noto Serif SC",serif}', 0],
    ['@font-face names a face, not a stack', '.css', '@font-face{font-family:"Archivo";font-weight:400;src:url(x.ttf)}', 0],
    ['@font-face does not hide the next rule', '.css', '@font-face{font-family:"Archivo";src:url(x.ttf)}th{font-family:"Archivo"}', 1],
    ['off-token hex', '.css', 'a{color:#123456}', 1],
    ['sister colour', '.css', 'a{color:#25C19B}', 1],
    ['retired ink', '.css', 'a{color:#1B2528}', 1],
    ['retired accent', '.html', '<rect fill="#2DD4A8"/>', 1],
    ['off-token font', '.css', 'a{font-family:Inter,sans-serif}', 1],
    ['fallback first', '.css', 'a{font-family:sans-serif}', 1],
    ['docx bare hex', '.mjs', "const X='3A4E51';", 1],
    ['all-digit string in app code is a number', '.ts', 'const V = new Set(["", "10000", "100000"]);', 0],
    ['all-digit bare hex in a builder still counts', '.mjs', "const G='333333';", 1],
    ['docx font', '.mjs', "const S={ascii:'Arial'};", 1],
    ['google fonts family', '.html', '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400">', 1],
    ['google fonts family with a width axis', '.html', '<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100,400;125,700&family=JetBrains+Mono:wght@500">', 0],
    ['entity not a colour', '.html', '&#123; and #section-1 anchor', 0],
    ['documented value in <code>', '.html', '<td><code>#FF6A1F</code> rejected</td>', 0],
    ['styled <code> still checked', '.html', '<code style="color:#123456">x</code>', 1],
    ['@theme font var off-token', '.css', '@theme inline{--font-sans:"Inter",ui-sans-serif,sans-serif}', 1],
    ['@theme font var on-token', '.css', '@theme inline{--font-sans:"Archivo","Noto Sans SC",sans-serif}', 0],
    ['@theme font var as var()', '.css', '@theme inline{--font-sans:var(--font-archivo)}', 0],
    ['next/font off-token', '.tsx', 'import { Inter, IBM_Plex_Mono } from "next/font/google";', 2],
    ['next/font on-token', '.tsx', 'import { Archivo, JetBrains_Mono } from "next/font/google";', 0],
    ['Tailwind palette class', '.tsx', '<p className="text-gray-400 border-red-500/20">', 2],
    ['token classes pass', '.tsx', '<p className="text-sub border-hairline bg-hw text-ink decoration-hw">', 0],
    ['palette word inside a longer name', '.tsx', '<p className="my-text-gray-400x prose-red-50">', 0],
    ['accent text utility', '.tsx', '<p className="text-hw">', 1],
    ['accent text utility behind a variant', '.tsx', '<a className="text-white hover:text-hw/90">', 1],
    ['accent text that resolves only on ink', '.tsx', '<p className="lift-on-ink">', 0],
    ['accent as CSS text colour, no ground', '.css', `.x{color:${C.hw.light}}`, 1],
    ['accent as CSS text colour via var, no ground', '.css', '.x{color:var(--color-hw)}', 1],
    ['accent as CSS text colour on ink', '.css', '.on-ink .lift-on-ink{color:var(--color-hw)}', 0],
    ['accent on ink, both selectors grounded', '.css', '.bg-ink .eyebrow, .on-ink .eyebrow{color:var(--color-hw)}', 0],
    ['accent text, arbitrary Tailwind value on white', '.tsx', `<p className="bg-white text-[${C.hw.light}]">`, 1],
    ['accent text, arbitrary value behind a variant', '.tsx', `<a className="hover:text-[${C.hw.light.toLowerCase()}]/80">`, 1],
    ['accent as inline colour in a template string', '.ts', 'const html = `<td style="color:' + C.hw.light + ';background:#FFFFFF">x</td>`;', 1],
    ['accent as inline colour in a style object', '.tsx', `<p style={{ color: "${C.hw.light}" }}>`, 1],
    ['accent as inline colour on an ink background', '.ts', 'const html = `<td style="background:' + C.ink + ';color:' + C.hw.light + '">x</td>`;', 0],
    ['on-ink rule that sets a white background', '.css', '.on-ink .x{color:var(--color-hw);background:#fff}', 1],
    ['on-ink only in a comment', '.css', '.x{color:var(--color-hw)} /* on-ink */', 1],
    ['one selector of the list is not grounded', '.css', '.x, .on-ink .y{color:var(--color-hw)}', 1],
    ['accent mark file on a white panel', '.tsx', '<div className="bg-white"><img src="/brand/mark-lift.svg" alt="" /></div>', 1],
    ['accent mark file marked on-ink', '.tsx', '<img src="/brand/mark-lift.svg" className="on-ink h-8" alt="" />', 0],
    ['accent fill utility, no ground', '.tsx', '<svg className="fill-hw w-6">', 1],
    ['accent in a <style> block of a page, grounded', '.html', '<style>.on-ink .t{color:' + C.hw.light + '}</style>', 0],
    ['accent in a <style> block of a page, no ground', '.html', '<style>.t{color:' + C.hw.light + '}</style>', 1],
    ['CSS colour name', '.css', 'a{color:rebeccapurple}', 1],
    ['CSS colour name in a border shorthand', '.css', 'a{border:1px solid tomato}', 1],
    ['off-token family inside var() fallback', '.css', 'a{font-family:var(--missing, Inter)}', 1],
    ['token stack after a bare var()', '.css', '@theme inline{--font-sans:var(--font-archivo),"Archivo","Noto Sans SC",sans-serif}', 0],
    ['off-token family after a bare var()', '.css', '@theme inline{--font-sans:var(--font-archivo),"Inter",sans-serif}', 1],
    ['accent as a fill is not text', '.css', `.x{background-color:${C.hw.light};text-decoration-color:var(--color-hw)}`, 0],
    ['py font file off-token', '.py', 'TTFont("Inter", os.path.join(D, "Inter-Regular.ttf"))', 1],
    ['py font file retired, numeric name', '.py', 'TTFont("Plex", os.path.join(D, "IBMPlexSans-400.ttf"))', 1],
    ['py font file on-token', '.py', 'TTFont("A", os.path.join(D, "Archivo-wdth125-700.ttf")); TTFont("M", "JetBrainsMono-500.ttf")', 0],
  ];
  let bad = 0;
  for (const [name, ext, src, want] of cases) { const got = scan(src, ext).length; const ok = want === 0 ? got === 0 : got >= want; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${got} finding(s), want ${want === 0 ? 0 : `>= ${want}`}`); }
  console.log(bad ? `SELFTEST FAILED: ${bad} case(s)` : `SELFTEST OK: ${cases.length} cases`);
  process.exit(bad ? 1 : 0);
}

const args = process.argv.slice(2);
if (args.includes('--selftest')) selftest();
const roots = [BRAND.replace(/\/$/, '')];
args.forEach((a, i) => { if (a === '--root') roots.push(args[i + 1]); });
let files = 0, findings = 0;
for (const root of roots) {
  if (!existsSync(root)) { console.error(`FAIL root not found: ${root}`); process.exit(2); }
  for (const { p, rel } of walk(root)) {
    files++;
    for (const f of scan(readFileSync(p, 'utf8'), extname(p).toLowerCase())) { findings++; console.log(`${root === roots[0] ? rel : p}:${f.line}  ${f.kind}  ${f.value}  — ${f.why}`); }
  }
}
let design = 'skipped (--no-design)';
if (!args.includes('--no-design')) {
  try { execFileSync(process.execPath, [`${BRAND}build-design.mjs`, '--check'], { stdio: 'pipe' }); design = 'current'; }
  catch (e) { design = `STALE — ${String(e.stderr || e.message).trim()}`; findings++; }
}
console.log(`\nbrand-check: ${files} files in ${roots.length} root(s) · palette ${PAL.size} colours · ${FAM.size} families · DESIGN.md ${design}`);
console.log(`not scanned: brand-check.mjs (its selftest fixtures are wrong on purpose) · records: review/ ·breeze-*-2026-07-29.html · PLAN · BRIEF · DESIGN (regions checked separately) · tokens.json · dot-dirs · binaries (.docx/.png/.pdf)`);
console.log(findings ? `FAIL ${findings} finding(s)` : 'OK no off-token colours or fonts');
process.exit(findings ? 1 : 0);
