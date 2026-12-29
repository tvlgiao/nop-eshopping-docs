// Checks the built site: every internal link, picture, font and #anchor is there, letter for letter; every picture has its
// size and alternative text; every page is in the menu; nothing is loaded from another host. Links to other sites are not opened.
// Run after `jekyll build`: node docs-site/scripts/check-links.mjs [--planned] [--site DIR]
// --planned: a picture that _data/shots.yml names but nobody has made yet is no fault.
// Exit code 1 on a fault, 2 when the check could not run.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
let planned = false;
let site = join(dirname(fileURLToPath(import.meta.url)), '..', '_site');
while (args.length) {
  const arg = args.shift();
  if (arg === '--planned') planned = true;
  else if (arg === '--site' && args.length) site = args.shift();
  else stop(`unknown option: ${arg}`);
}
if (!existsSync(join(site, 'index.html'))) stop(`no built site in ${site}: run "jekyll build" in docs-site first`);

function stop(message) {
  console.error(message);
  process.exit(2);
}

//the names as they are on disk: Windows would also find /FAQ/, the host of the site does not
const files = new Set();
(function walk(dir, prefix) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) walk(join(dir, entry.name), `${prefix}${entry.name}/`);
    else files.add(prefix + entry.name);
  }
})(site, '');

const read = (file) => readFileSync(join(site, file), 'utf8');
const decode = (text) => text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const tags = (html) => [...html.matchAll(/<([a-z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?|\s*\/)*)\s*>/gi)].map((m) => ({
  name: m[1].toLowerCase(),
  attrs: Object.fromEntries([...m[2].matchAll(/([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)].map((a) => [a[1].toLowerCase(), decode(a[2] ?? a[3] ?? a[4] ?? '')])),
}));

const pages = new Map([...files].filter((f) => f.endsWith('.html')).sort().map((f) => [f, tags(read(f))]));
const ids = new Map([...pages].map(([file, list]) => [file, new Set(list.map((t) => t.attrs.id).filter(Boolean))]));
const own = pages.get('index.html').find((t) => t.name === 'link' && t.attrs.rel === 'canonical')?.attrs.href?.match(/^https?:\/\/[^/]+/)?.[0];

const faults = [];
const notMade = new Set();
let listMissing = false;
let checked = 0;
const external = (url) => /^(https?:)?\/\//i.test(url) && !(own && (url === own || url.startsWith(`${own}/`)));

/** The file an address leads to, or null. */
function target(from, path) {
  let decoded;
  try { decoded = decodeURIComponent(path); } catch { return null; }
  const full = posix.normalize(decoded.startsWith('/') ? decoded.slice(1) || '.' : posix.join(posix.dirname(from), decoded)).replace(/^\.\/?$/, '');
  if (files.has(full)) return full;
  const index = `${full.replace(/\/$/, '')}/index.html`.replace(/^\//, '');
  return files.has(index) ? index : null;
}

function check(from, url) {
  if (/^(mailto|tel|data):/i.test(url) || external(url)) return;
  checked++;
  const [address, hash] = (own && url.startsWith(own) ? url.slice(own.length) || '/' : url).split('#');
  const path = address.split('?')[0];
  const file = path ? target(from, path) : from;
  if (!file) faults.push(`${from}: missing ${url}`);
  else if (hash && file.endsWith('.html') && !ids.get(file).has(decodeURIComponent(hash))) faults.push(`${from}: missing anchor ${url}`);
}

function load(from, url) {
  if (external(url)) faults.push(`${from}: request to another host: ${url}`);
  else check(from, url);
}

function checkCss(from, css) {
  for (const m of css.replace(/\/\*[^]*?\*\//g, '').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)|@import\s+["']([^"']+)["']/g)) load(from, (m[1] ?? m[2]).trim());
}

for (const [file, list] of pages) {
  for (const { name, attrs } of list) {
    if (name === 'a' && attrs.href !== undefined) check(file, attrs.href);
    if (name === 'link' && attrs.href) (attrs.rel === 'canonical' ? check : load)(file, attrs.href);
    if (attrs.src !== undefined) load(file, attrs.src);
    for (const part of (attrs.srcset ?? '').split(',').map((p) => p.trim().split(/\s+/)[0]).filter(Boolean)) load(file, part);
    if (attrs.style) checkCss(file, attrs.style);
    if (name === 'img') {
      if (!attrs.alt?.trim()) faults.push(`${file}: picture without alternative text: ${attrs.src}`);
      if (!/^\d+$/.test(attrs.width ?? '') || !/^\d+$/.test(attrs.height ?? '')) faults.push(`${file}: picture without width and height: ${attrs.src}`);
    }
    if (attrs['data-shot'] !== undefined) checkBox(file, attrs);
  }
  for (const m of read(file).matchAll(/<style\b[^>]*>([^]*?)<\/style>/gi)) checkCss(file, m[1]);
}
for (const file of files) if (file.endsWith('.css')) checkCss(file, read(file));

/** The empty box that figure.html draws for a picture without an entry in _data/images.yml. */
function checkBox(file, attrs) {
  const name = attrs['data-shot'];
  if (!attrs['aria-label']?.trim()) faults.push(`${file}: picture without alternative text: ${name}`);
  if (files.has(`assets/images/${name}.jpg`)) faults.push(`${file}: picture ${name} has no size yet: run scripts/image-sizes.mjs`);
  else if (!planned) faults.push(`${file}: picture ${name} is not made yet`);
  else if (attrs['data-listed'] === 'no') faults.push(`${file}: picture ${name} is not in shots.yml`);
  else {
    notMade.add(name);
    if (attrs['data-listed'] === 'unknown') listMissing = true;
  }
}

//the menu is the same on every page, so the overview's is enough
const menu = read('index.html').match(/<nav\b[^>]*class="sidebar[^]*?<\/nav>/)?.[0];
if (!menu) faults.push('index.html: no menu (<nav class="sidebar…">)');
else {
  const inMenu = new Set(tags(menu).filter((t) => t.name === 'a').map((t) => target('index.html', (t.attrs.href ?? '').split('#')[0] || '/')));
  for (const file of pages.keys()) if (file !== '404.html' && !inMenu.has(file)) faults.push(`${file}: not in the menu`);
}

console.log(`${pages.size} pages, ${checked} internal addresses checked`);
if (notMade.size) console.log(`${notMade.size} picture${notMade.size === 1 ? '' : 's'} not made yet: ${[...notMade].sort().join(', ')}`);
if (listMissing) console.log('_data/shots.yml is not there: the names of these pictures were not compared');
console.log([...faults, `${faults.length} faults`].join('\n'));
process.exit(faults.length ? 1 : 0);
