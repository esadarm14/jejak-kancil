// Menyatukan seluruh situs menjadi satu berkas HTML yang bisa dibuka langsung, tanpa server dan tanpa internet.
// Pemakaian: npm run satukan. Penggabungnya (esbuild) diunduh npx dari npm pada pemakaian pertama.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { KONFIG } from '../js/konfig.js';

const akar = join(dirname(fileURLToPath(import.meta.url)), '..');
const baca = (p) => readFileSync(join(akar, p), 'utf8');
const data = (p, jenis) => `data:${jenis};base64,${readFileSync(join(akar, p)).toString('base64')}`;
const windows = process.platform === 'win32';

const js = execFileSync(windows ? 'npx.cmd' : 'npx', ['--yes', 'esbuild@0.28.2', 'js/app.js', '--bundle', '--minify', '--format=iife', '--target=es2021', '--charset=utf8'], { cwd: akar, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, shell: windows });
if (/<\/script/i.test(js)) throw new Error('Hasil gabungan memuat penutup script dan akan merusak halaman.');
const css = baca('css/gaya.css').replace(/url\(\.\.\/(font\/[\w-]+\.woff2)\)/g, (_, p) => `url(${data(p, 'font/woff2')})`);
if (css.includes('../')) throw new Error('Masih ada berkas luar di gaya.css.');

let html = baca('index.html');
const ganti = (lama, baru) => { if (!html.includes(lama)) throw new Error(`Tidak ketemu di index.html: ${lama}`); html = html.replace(lama, () => baru); };
ganti('<link rel="icon" href="gambar/ikon.svg" type="image/svg+xml">', `<link rel="icon" href="${data('gambar/ikon.svg', 'image/svg+xml')}">`);
ganti('<link rel="manifest" href="manifest.webmanifest">\n', '');
ganti('<link rel="preload" href="font/grandstander.woff2" as="font" type="font/woff2" crossorigin>\n', '');
ganti('<link rel="stylesheet" href="css/gaya.css">', `<!-- Huruf Grandstander dan Andika memakai SIL Open Font License 1.1: https://openfontlicense.org -->\n<style>${css}</style>`);
// Citra satelit dan foto lab ikut di dalam berkas, dibaca lewat __ASET.
const ASET = Object.fromEntries(['bumi', 'lab'].flatMap((d) => readdirSync(join(akar, 'gambar', d)).map((f) => [`gambar/${d}/${f}`, data(`gambar/${d}/${f}`, 'image/webp')])));
ganti('<script type="module" src="js/app.js"></script>', `<script>globalThis.__ASET=${JSON.stringify(ASET)}</script>\n<script>${js}</script>`);

const nama = `${KONFIG.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
mkdirSync(join(akar, 'rilis'), { recursive: true });
writeFileSync(join(akar, 'rilis', nama), html);
console.log(`rilis/${nama} (${Math.round(Buffer.byteLength(html) / 1024)} KB)`);
