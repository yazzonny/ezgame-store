/* npm run bake: يحتاج playwright و sharp */
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const q = createRequire(import.meta.url), { chromium } = q('playwright'), sharp = q('sharp'), root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), only = process.argv[2];
const srv = http.createServer((a, r) => { if (a.url === '/') { r.setHeader('content-type', 'text/html'); return r.end('<html dir="rtl"><script src="/b.js"></script>'); } r.end(fs.readFileSync(a.url === '/b.js' ? process.env.BAKE_JS : root + '/public' + a.url)); }).listen(0);
const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const jobs = [], S = [['riyadh', false], ['riyadh', true], ['diriyah', false], ['hegra', false]];
if (only !== 'models') for (const [n, l] of S) for (const [t, w, h] of [['', 1920, 860], ['-m', 780, 1120]]) jobs.push([n + (l ? '-logo' : '') + t, p => p.evaluate(a => bakeScene(...a), [n, l, w, h]), 82]);
if (only !== 'models') for (const [n, l] of S) jobs.push([n + (l ? '-logo' : '') + '-ltr', p => p.evaluate(a => { document.documentElement.dir = 'ltr'; return bakeScene(...a).finally(() => { document.documentElement.dir = 'rtl'; }); }, [n, l, 1920, 860]), 82]);
if (only !== 'scenes') for (const n of ['coin', 'chest', 'gift', 'shirt', 'crown', 'pad', 'card', 'gem', 'star', 'play', 'key', 'bolt', 'dallah', 'plane', 'phone']) jobs.push([n, p => p.evaluate(a => bakeModel(a), n), 88]);
await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('C', m.text().slice(0, 300))); await p.goto(U); for (let j; j = jobs.shift();) { const d = await j[1](p); let i = sharp(Buffer.from(d.split(',')[1], 'base64')); await i.webp({ quality: j[2] }).toFile(`${root}/public/3d/${j[0]}.webp`); } }));
await b.close(); srv.close();
