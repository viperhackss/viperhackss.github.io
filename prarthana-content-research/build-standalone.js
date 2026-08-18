/* Inline every local asset into one self-contained HTML file.
   Used to produce a shareable preview; the served app uses index.html unchanged. */
const fs = require('fs');
const path = require('path');
const root = __dirname;
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

let html = read('index.html');
const css  = read('assets/css/app.css');
const data = read('assets/js/data.js');
const app  = read('assets/js/app.js');

// strip the document skeleton — the host wraps the fragment itself
html = html.replace(/^[\s\S]*?<head>\s*/, '').replace(/\s*<\/head>\s*<body>\s*/, '\n').replace(/\s*<\/body>\s*<\/html>\s*$/, '\n');
// Keep <meta charset> — without it the browser falls back to windows-1252 and every
// Devanagari string and em-dash in the catalogue renders as mojibake.
if (!/<meta charset/i.test(html)) throw new Error('build: charset meta went missing');
html = html.replace(/^\s*<meta charset[^>]*>\n/m, '');
html = '<meta charset="utf-8">\n' + html;

// the gallery wants a name, not a name plus an explainer
html = html.replace(
  '<title>Prarthana Content Research — Vedic &amp; Indian Scriptural Content Library</title>',
  () => '<title>Prarthana Content Research</title>');

/* Function replacers, not strings: inlined JS contains $$ and $' sequences that
   String.replace would otherwise expand as replacement patterns and corrupt the output. */
const sub = (h, needle, replacement) => {
  if (!h.includes(needle)) throw new Error('build: needle not found -> ' + needle.slice(0, 60));
  return h.replace(needle, () => replacement);
};

html = sub(html, '<link rel="stylesheet" href="assets/css/app.css">', '<style>\n' + css + '\n</style>');
html = sub(html,
  '<script src="assets/js/data.js"></script>\n<script src="assets/js/app.js"></script>',
  '<script>window.PCR_STANDALONE = true;</script>\n<script>\n' + data + '\n</script>\n<script>\n' + app + '\n</script>');
html = sub(html, '<a href="RESEARCH-SOURCE.md">Source brief</a>',
  '<span>Preview build — if a video does not play, this page’s sandbox is blocking YouTube; use “Watch on YouTube”.</span>');

const out = path.join(root, 'dist-standalone.html');
fs.writeFileSync(out, html);
console.log('wrote', out, (html.length / 1024).toFixed(1) + ' KB');
for (const bad of ['assets/css/app.css', 'assets/js/data.js', 'assets/js/app.js', '</body>', '<html'])
  if (html.includes(bad)) throw new Error('build: output still references ' + bad);

const count = (h, n) => h.split(n).length - 1;
for (const [label, marker] of [['app.js', "const $  = (s, r) =>"], ['data.js', 'const LIBRARY = {'], ['css', '--font-deva:']]) {
  const n = count(html, marker);
  if (n !== 1) throw new Error('build: ' + label + ' inlined ' + n + ' times, expected 1');
}
console.log('integrity: each source inlined exactly once');
