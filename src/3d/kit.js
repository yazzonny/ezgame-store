/* أدوات ومواد مشتركة لكل المجسمات */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export { T, mergeGeometries };
export const C = { night: 0x030b1e, navy: 0x07265c, royal: 0x0b49b8, blue: 0x0f72dc, sky: 0x38bdfb, silver: 0xdce4ed, white: 0xffffff };

let s = 7;
export const seed = n => { s = n; };
export const rnd = (a = 1, b) => { s = (s * 16807) % 2147483647; const r = s / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}
export const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .8, metalness: 0, ...o });
export const metal = (color, r = .24) => new T.MeshPhysicalMaterial({ color, roughness: r, metalness: 1, clearcoat: .6, clearcoatRoughness: .15 });
export const gloss = (color, r = .3) => new T.MeshPhysicalMaterial({ color, roughness: r, metalness: .12, clearcoat: 1, clearcoatRoughness: .12 });
export const glow = (color, i = 2) => new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: i });
export function mesh(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent?.add(m); return m;
}
export const box = (w, h, d) => new T.BoxGeometry(w, h, d);
export function poly(pts) { const p = new T.Shape(); pts.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p; }
export const extrude = (shape, depth, bevel = 0, seg = 3) => { const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 28 }); g.translate(0, 0, -depth / 2); return g; };
export function rounded(w, h, r) {
  const p = new T.Shape(), x = -w / 2, y = -h / 2;
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.quadraticCurveTo(x + w, y, x + w, y + r); p.lineTo(x + w, y + h - r); p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h); p.quadraticCurveTo(x, y + h, x, y + h - r); p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y); return p;
}
export function canvas(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
/* نقشة سدو: معينات ومثلثات بألوان الشعار */
export const sadu = (rx = 1, ry = 1) => canvas(256, 128, (g, w, h) => {
  g.fillStyle = '#07265c'; g.fillRect(0, 0, w, h);
  const tri = (x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x + a, y); g.lineTo(x + a / 2, y + b); g.fill(); };
  for (const y of [0, 116]) { g.fillStyle = '#dce4ed'; g.fillRect(0, y, w, 12); }
  for (let i = 0; i < 8; i++) { tri(i * 32, 16, 32, 18, '#38bdfb'); tri(i * 32, 112, 32, -18, '#38bdfb'); }
  for (let i = 0; i < 4; i++) for (const [k, c] of [[28, '#dce4ed'], [20, '#0f72dc'], [10, '#ffffff']]) { const x = i * 64 + 32; g.fillStyle = c; g.beginPath(); g.moveTo(x, 64 - k); g.lineTo(x + k, 64); g.lineTo(x, 64 + k); g.lineTo(x - k, 64); g.fill(); }
}, rx, ry);
export const boltShape = (k = 1) => poly([[.12, 1], [-.62, -.12], [-.06, -.12], [-.16, -1], [.62, .2], [.06, .2]].map(([x, y]) => [x * k, y * k]));
