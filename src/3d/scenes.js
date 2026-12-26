/* ثلاثة مشاهد سعودية ليلية بألوان الشعار: الرياض، الدرعية، الحِجر */
import { T, C, seed, rnd, noise, std, metal, glow, mesh, box, poly, extrude, canvas, sadu, mergeGeometries } from './kit.js';
import { coinMesh, chestMesh } from './models.js';

function sky(scene) {
  const g = canvas(4, 512, (c, w, h) => { const l = c.createLinearGradient(0, 0, 0, h); [[0, '#020817'], [.28, '#05163c'], [.42, '#0a3587'], [.492, '#1c74e4'], [.51, '#1660c8'], [1, '#07265c']].forEach(a => l.addColorStop(...a)); c.fillStyle = l; c.fillRect(0, 0, w, h); });
  const m = new T.Mesh(new T.SphereGeometry(420, 32, 32), new T.MeshBasicMaterial({ map: g, side: T.BackSide, fog: false, toneMapped: false })); scene.add(m);
  const p = []; seed(11); for (let i = 0; i < 620; i++) { const a = rnd(6.283), e = rnd(.09, 1.2), r = 400; p.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r); }
  const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute(p, 3)); scene.add(new T.Points(s, new T.PointsMaterial({ color: 0xcfe6ff, size: 1.7, sizeAttenuation: false, fog: false, transparent: true, opacity: .85 })));
}
function moon(scene, x, y, z, r) {
  const t = canvas(256, 256, (c, w) => { c.fillStyle = '#e8f1fb'; c.fillRect(0, 0, w, w); seed(5); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(150,176,212,${rnd(.12, .34)})`; c.beginPath(); c.arc(rnd(w), rnd(40, 216), rnd(6, 30), 0, 7); c.fill(); } });
  const m = new T.Mesh(new T.SphereGeometry(r, 48, 32), new T.MeshBasicMaterial({ map: t, fog: false, toneMapped: false })); m.position.set(x, y, z); scene.add(m);
  const h = new T.Sprite(new T.SpriteMaterial({ fog: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending, map: canvas(256, 256, (c, w) => { const g = c.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(120,190,255,.75)'); g.addColorStop(.3, 'rgba(56,140,251,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); }) })); h.scale.setScalar(r * 6.5); h.position.set(x, y, z - 1); scene.add(h);
}
export const dune = (x, z, flat) => {
  const w = noise(x * .016 + 9, z * .02 + 4) * 7, a = 1 - Math.abs(Math.sin(x * .034 + z * .05 + w * .55)), b = 1 - Math.abs(Math.sin(x * .08 - z * .06 + w));
  const h = Math.pow(a, 1.7) * 6.2 + Math.pow(b, 1.8) * 1.2 + noise(x * .05, z * .05) * 1.2, k = T.MathUtils.smoothstep(Math.hypot(x * .8, z + 6), flat * .55, flat * 1.5); const n = T.MathUtils.smoothstep(z, 13, 27) * .5; return (h - 1.1) * Math.max(k, n);
};
function sand(scene, flat, color = 0x0d47b4) {
  const g = new T.PlaneGeometry(420, 260, 300, 200); g.rotateX(-Math.PI / 2); g.translate(0, 0, -62); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, dune(p.getX(i), p.getZ(i), flat)); g.computeVertexNormals();
  const rip = canvas(256, 256, (c, w) => { c.fillStyle = '#808080'; c.fillRect(0, 0, w, w); for (let y = 0; y < w; y += 8) { c.strokeStyle = y % 16 ? '#a4a4a4' : '#5c5c5c'; c.lineWidth = 4; c.beginPath(); for (let x = -4; x <= w + 4; x += 4) c.lineTo(x, y + Math.sin(x / w * 12.566) * 5 + Math.sin(x / w * 25.13) * 2); c.stroke(); } }, 70, 46); rip.colorSpace = T.NoColorSpace;
  const m = mesh(g, std(color, { roughness: .92, bumpMap: rip, bumpScale: 1.6 }), 0, 0, 0, scene); m.castShadow = false; return m;
}
function base(flat, o = {}) {
  const s = new T.Scene(); s.fog = new T.Fog(0x0f4db4, 80, 270); sky(s); sand(s, flat, o.sand);
  s.add(new T.HemisphereLight(0x4a90ff, 0x06194a, .95));
  const l = new T.DirectionalLight(0xd4e8ff, 3.4); l.position.set(...(o.sun || [-52, 30, 26])); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0006; l.shadow.normalBias = .06; const c = l.shadow.camera; c.left = -48; c.right = 48; c.top = 44; c.bottom = -20; c.far = 160; s.add(l);
  const r = new T.DirectionalLight(0x38bdfb, 1.5); r.position.set(40, 14, -36); s.add(r); return s;
}
function palm() {
  const trunk = new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(), new T.Vector3(.35, 3, 0), new T.Vector3(.1, 6, 0)), 34, .24, 9), p = trunk.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 1 + (Math.floor(i / 10) % 2 ? .22 : 0), y = p.getY(i), cx = .7 * (y / 6) * (1 - y / 6) + .1 * (y / 6) ** 2; p.setX(i, cx + (p.getX(i) - cx) * k); p.setZ(i, p.getZ(i) * k); } trunk.computeVertexNormals();
  const v = []; seed(21);
  for (let f = 0; f < 26; f++) { const a = f * 2.4, up = 1.5 - f * .085, len = rnd(2.6, 3.3), ca = Math.cos(a), sa = Math.sin(a), at = t => { const r = len * t * (1 - .12 * t), y = up * t * 1.5 - 2.5 * t * t; return [.1 + ca * r, 6 + y, sa * r]; };
    for (let i = 1; i < 20; i++) { const t = i / 20, q = at(t), q2 = at(Math.min(1, t + .035)), l = .78 * Math.sin(Math.PI * Math.pow(t, .62)) + .08; for (const s of [1, -1]) v.push(...q, ...q2, q[0] - sa * l * s + ca * .34, q[1] - .26 * l - .1, q[2] + ca * l * s + sa * .34); } }
  const leaf = new T.BufferGeometry(); leaf.setAttribute('position', new T.Float32BufferAttribute(v, 3)); leaf.computeVertexNormals(); return { trunk, leaf };
}
function palms(scene, list, flat) {
  const { trunk, leaf } = palm(), M = [[trunk, std(0x2b5fb4, { roughness: 1 })], [leaf, std(0x1f8fe0, { side: T.DoubleSide, roughness: .55 })]].map(([g, m]) => { const q = new T.InstancedMesh(g, m, list.length); q.castShadow = q.receiveShadow = true; scene.add(q); return q; }), o = new T.Object3D();
  list.forEach(([x, z, s, r], i) => { o.position.set(x, dune(x, z, flat) - .1, z); o.scale.setScalar(s); o.rotation.set(0, r ?? i * 2.1, 0); o.updateMatrix(); M.forEach(m => m.setMatrixAt(i, o.matrix)); }); M.forEach(m => m.computeBoundingSphere());
}
const windows = (rx, ry, lit = .42, c = 16, r = 32) => canvas(c * 16, r * 16, (g, w, h) => { g.fillStyle = '#05102b'; g.fillRect(0, 0, w, h); for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) { const k = rnd(); g.fillStyle = k < lit ? (k < lit * .3 ? '#ffffff' : k < lit * .7 ? '#8fd6ff' : '#2f8df0') : '#0b2a68'; g.fillRect(x * 16 + 3, y * 16 + 3, 10, 8); } }, rx, ry);
const facade = (t, tint = 0x9cc4f5, e = 1.05) => new T.MeshStandardMaterial({ color: tint, map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: e, roughness: .28, metalness: .55 });

export function logo3d(tex) {
  const g = new T.Group(), w = 21, h = w * 497 / 866, geo = new T.PlaneGeometry(w, h);
  const side = new T.MeshStandardMaterial({ map: tex, alphaTest: .5, color: 0x3f7fe0, roughness: .35, metalness: .5 });
  for (let i = 1; i <= 18; i++) { const m = new T.Mesh(geo, side); m.position.z = -i * .085; m.castShadow = i % 6 === 0; if (i % 6 === 0) m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: tex, alphaTest: .5 }); g.add(m); }
  const f = new T.Mesh(geo, new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: .02, toneMapped: false, fog: false })); g.add(f); return g;
}

function riyadh(logo) {
  const F = 34, s = base(F); moon(s, 74, 78, -230, 11); seed(3); const move = [];
  // المملكة
  const W = 8.4, H = 30, top = .88, sh = new T.Shape(); sh.moveTo(-W / 2, 0); sh.quadraticCurveTo(-W / 2 - .5, H * .5, -W / 2 * top, H); sh.lineTo(-W / 2 * top + .75, H);
  sh.bezierCurveTo(-W * .34, H * .8, -W * .2, H * .67, 0, H * .665); sh.bezierCurveTo(W * .2, H * .67, W * .34, H * .8, W / 2 * top - .75, H); sh.lineTo(W / 2 * top, H); sh.quadraticCurveTo(W / 2 + .5, H * .5, W / 2, 0); sh.closePath();
  const kt = windows(.16, .085, .3, 8, 16), K = new T.Group(); mesh(extrude(sh, 2.6, .5, 5), facade(kt, 0xaecdf7, .8), 0, 0, 0, K); mesh(box(W * top - .3, .55, 1.3), glow(0x9fdcff, 2.4), 0, H - .5, 0, K);
  const arc = new T.CubicBezierCurve3(new T.Vector3(-W / 2 * top + .75, H, 0), new T.Vector3(-W * .34, H * .8, 0), new T.Vector3(-W * .2, H * .67, 0), new T.Vector3(0, H * .665, 0)); for (const z of [1.82, -1.82]) for (const k of [1, -1]) { const e = mesh(new T.TubeGeometry(arc, 30, .13, 8), glow(C.sky, 3), 0, 0, z, K); e.scale.x = k; e.material.side = T.DoubleSide; e.castShadow = false; }
  mesh(box(13, 2.4, 7), facade(windows(3, .4, .5), 0x9cc4f5, .7), 0, 1.2, 0, K); K.position.set(-2, 0, -17); K.rotation.y = .16; s.add(K);
  // الفيصلية
  const A = new T.Group(), fh = 26, r = t => 3.5 * Math.pow(1 - t, .72) + .05, pts = []; for (let i = 0; i <= 40; i++) pts.push(new T.Vector2(r(i / 40) * .82, i / 40 * fh * .74)); const fb = new T.LatheGeometry(pts, 4); const ft = windows(5, 4, .4); mesh(fb.toNonIndexed(), facade(ft, 0xa6caf6, .85), 0, 0, 0, A).geometry.computeVertexNormals();
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, c = []; for (let i = 0; i <= 30; i++) { const t = i / 30; c.push(new T.Vector3(Math.sin(a) * r(t), t * fh, Math.cos(a) * r(t))); } mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c), 50, .2, 8), metal(C.silver, .3), 0, 0, 0, A); }
  mesh(new T.SphereGeometry(1.32, 24, 16), new T.MeshStandardMaterial({ color: C.sky, emissive: C.sky, emissiveIntensity: 1.5, metalness: .4, roughness: .2, flatShading: true }), 0, fh * .81, 0, A); mesh(new T.CylinderGeometry(.03, .16, 6, 8), metal(C.silver), 0, fh + 2.4, 0, A); A.rotation.y = Math.PI / 4 + .3; A.position.set(15.5, 0, -13); s.add(A);
  // برج صندوق الاستثمارات في المركز المالي
  const P = new T.Group(), pg = new T.CylinderGeometry(2.7, 3.3, 35, 8, 9).toNonIndexed(), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const y = pp.getY(i) + 17.5, row = Math.round(y / 35 * 9), a = Math.atan2(pp.getZ(i), pp.getX(i)) + (row % 2) * Math.PI / 8, R = Math.hypot(pp.getX(i), pp.getZ(i)); if (R > .1) { pp.setX(i, Math.cos(a) * R); pp.setZ(i, Math.sin(a) * R); } if (row === 9) pp.setY(i, pp.getY(i) + (R > .1 ? Math.cos(a) * 2.4 : 0)); } pg.computeVertexNormals();
  mesh(pg, new T.MeshPhysicalMaterial({ color: 0x4f93ea, metalness: .85, roughness: .16, emissive: 0x0b49b8, emissiveIntensity: .55, clearcoat: 1 }), 0, 17.5, 0, P); P.add(new T.LineSegments(new T.EdgesGeometry(pg, 4), new T.LineBasicMaterial({ color: 0x8fd6ff, transparent: true, opacity: .75 }))); P.children[1].position.y = 17.5; P.position.set(-20, 0, -31); s.add(P);
  // برج المياه
  const w = new T.Group(), st = canvas(8, 128, (c, a, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#dce4ed' : '#0f72dc'; c.fillRect(0, i * 8, a, 8); } }); mesh(new T.LatheGeometry([[.85, 0], [.6, 1.5], [.55, 5], [.9, 6.2], [2.5, 8.3], [2.6, 8.8], [.2, 9.2]].map(a => new T.Vector2(...a)), 40), new T.MeshStandardMaterial({ map: st, roughness: .5 }), 0, 0, 0, w); w.position.set(24.5, 0, -5); w.scale.setScalar(.8); s.add(w);
  // باقي المدينة
  seed(42); const mats = [0, 1, 2, 3].map(i => facade(windows(.8, .9 + i * .15, .16 + i * .05), 0x8db8f0, .75)); for (let i = 0; i < 86; i++) { const x = rnd(-66, 66), z = rnd(-62, -21), h = rnd(3, 9) + (z < -34 ? rnd(8) : 0); if (Math.abs(x + 2) < 8 && z > -26 || Math.abs(x - 15.5) < 5 && z > -24) continue; const b = mesh(box(rnd(2.6, 5), h, rnd(2.6, 5)), mats[i % 4], x, h / 2 - .3, z, s); b.rotation.y = rnd(-.2, .2); if (i % 5 === 0) mesh(box(.08, 2.4, .08), metal(C.silver), x, h + 1, z, s); }
  palms(s, [[-27, 3, 1.05], [-23.5, 7, .8], [-31, 8, 1.2], [27, 4, 1], [31, 8, 1.2], [21, 6, .75], [-12, -6, .8], [6, -6, .85], [10.5, -4, .7]], F);
  if (logo) { const l = logo3d(logo); l.position.set(-1, 11.4, 13); s.add(l); move.push(t => { l.rotation.y = Math.sin(t * .55) * .3 + .1; l.rotation.x = Math.sin(t * .4) * .05; l.position.y = 11.4 + Math.sin(t * .9) * .35; }); }
  return { s, cam: [0, 7.5, 58], at: [0, 12.4, 0], half: 16, move };
}

/* قطعة نجدية: جدار طيني مائل بشرفات مثلثة وفتحات مثلثة */
const mud = () => { const t = canvas(256, 256, (c, w) => { c.fillStyle = '#c4d4ea'; c.fillRect(0, 0, w, w); seed(9); for (let i = 0; i < 1500; i++) { c.fillStyle = rnd() > .5 ? 'rgba(255,255,255,.12)' : 'rgba(20,50,110,.12)'; c.fillRect(rnd(w), rnd(w), rnd(2, 16), rnd(1, 3)); } }, .14, .14); return std(0x6f9be2, { map: t, bumpMap: t, bumpScale: 1.2, roughness: .95 }); };
const shuraf = () => extrude(poly([[-.5, 0], [.5, 0], [.5, .28], [.34, .28], [.34, .56], [.18, .56], [.18, .84], [0, 1.2], [-.18, .84], [-.18, .56], [-.34, .56], [-.34, .28], [-.5, .28]]), .34);
function najdi(s, m, lite, x, z, w, h, d, ry = 0) {
  const g = new T.Group(), b = box(w, h, d), p = b.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * (1 - .5 / w)); p.setZ(i, p.getZ(i) * (1 - .5 / d)); } b.computeVertexNormals();
  const uv = b.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h); mesh(b, m, 0, h / 2, 0, g);
  const c = [], u = shuraf(), L = [[w, d / 2 - .4, 0], [w, -d / 2 + .4, 0], [d, w / 2 - .4, Math.PI / 2], [d, -w / 2 + .4, Math.PI / 2]]; for (const [len, off, r] of L) { const n = Math.max(2, Math.round((len - .6) / 1.12)); for (let i = 0; i < n; i++) { const q = u.clone(), a = (i + .5) / n * (len - .7) - (len - .7) / 2; if (r) q.rotateY(r); q.translate(r ? off : a, h, r ? a : off); c.push(q); } } mesh(mergeGeometries(c), m, 0, 0, 0, g);
  const tri = extrude(poly([[-.24, 0], [.24, 0], [0, .46]]), .1), v = [], n = Math.floor((w - 1.4) / .9); for (const [y, o] of [[h - 1.5, 0], [h - 2.2, .45]]) for (let i = 0; i < n; i++) { const q = tri.clone(), a = (i - (n - 1) / 2) * .9 + o; if (Math.abs(a) > w / 2 - .7) continue; q.translate(a, y, d / 2 - .25 * y / h + .02); v.push(q); } if (v.length && h > 4) { const e = mesh(mergeGeometries(v), lite, 0, 0, 0, g); e.castShadow = false; }
  for (const y of [h - .55, h - 2.6]) if (h > 4) mesh(box(w - .1, .14, d - .1), m, 0, y, 0, g);
  g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); return g;
}
function diriyah() {
  const F = 36, s = base(F, { sun: [-46, 32, 34] }), m = mud(), lite = glow(C.sky, 1.9), move = []; moon(s, 66, 70, -230, 12);
  najdi(s, m, lite, 0, -8, 13, 11, 8); najdi(s, m, lite, -11.5, -7, 11, 7.6, 8); najdi(s, m, lite, 12, -9, 12, 8.4, 8, -.08); najdi(s, m, lite, -3.6, -17, 9, 16, 7); najdi(s, m, lite, 7.5, -20, 10, 13.5, 8); najdi(s, m, lite, -23, -12, 13, 6, 8, .12); najdi(s, m, lite, 24.5, -13, 13, 6.4, 8, -.16); najdi(s, m, lite, -16, -22, 11, 10, 8); najdi(s, m, lite, 19, -25, 12, 10.5, 8);
  for (const [x, z, h, r] of [[-17.4, -3.6, 12.5, 2.5], [18.4, -5, 11, 2.3]]) { const g = new T.Group(); mesh(new T.LatheGeometry([[r, 0], [r * .74, h], [r * .74 - .5, h], [r * .74 - .5, h - .6], [0, h - .6]].map(a => new T.Vector2(...a)), 40), m, 0, 0, 0, g); const c = [], v = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, q = shuraf(); q.scale(.95, 1, .9); q.translate(0, h, r * .74 - .22); q.rotateY(a); c.push(q); for (const y of [h - 1.6, h - 2.4]) { const e = extrude(poly([[-.2, 0], [.2, 0], [0, .42]]), .12); e.translate(0, y, r * (1 - .26 * y / h) + .02); e.rotateY(a + (y < h - 2 ? .31 : 0)); v.push(e); } } mesh(mergeGeometries(c), m, 0, 0, 0, g); mesh(mergeGeometries(v), lite, 0, 0, 0, g).castShadow = false; g.position.set(x, 0, z); s.add(g); }
  // الباب النجدي المنقوش
  const door = canvas(256, 384, (c, w, h) => { c.fillStyle = '#0a2f7c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#dce4ed'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#dce4ed'; c.fillRect(125, 6, 6, h - 12); for (let y = 0; y < 5; y++) { c.fillStyle = '#062057'; c.fillRect(14, 20 + y * 72, 104, 60); c.fillRect(138, 20 + y * 72, 104, 60); for (const ox of [14, 138]) for (let i = 0; i < 4; i++) { c.fillStyle = y % 2 ? '#38bdfb' : '#dce4ed'; c.beginPath(); if (y % 2) { c.moveTo(ox + 4 + i * 25, 74 + y * 72); c.lineTo(ox + 26 + i * 25, 74 + y * 72); c.lineTo(ox + 15 + i * 25, 28 + y * 72); } else c.arc(ox + 14 + i * 25, 50 + y * 72, 9, 0, 7); c.fill(); } } });
  mesh(box(4.4, 6.1, .5), m, 0, 3, -3.95, s); mesh(new T.PlaneGeometry(3.5, 5.3), new T.MeshStandardMaterial({ map: door, emissive: 0xffffff, emissiveMap: door, emissiveIntensity: .3, roughness: .6 }), 0, 2.65, -3.67, s);
  for (const x of [-3.4, 3.4]) { mesh(box(.5, .8, .5), glow(0xa8e2ff, 3), x, 4.7, -3.5, s); const l = new T.PointLight(C.sky, 46, 16, 1.8); l.position.set(x, 4.7, -2.4); s.add(l); }
  const carpet = mesh(new T.PlaneGeometry(4.4, 14), std(0xffffff, { map: sadu(1, 7), roughness: 1 }), 0, .07, 4, s); carpet.rotation.x = -Math.PI / 2; carpet.castShadow = false;
  // أكوام العملات
  seed(8); const pile = (x, z, n) => { for (let i = 0; i < n; i++) { const c = coinMesh(); c.rotation.x = Math.PI / 2; c.scale.setScalar(1.25); c.position.set(x + rnd(-.12, .12), .16 + i * .3, z + rnd(-.12, .12)); s.add(c); } }; pile(5.2, 5.6, 8); pile(12, 5.6, 6); pile(8.4, 4.6, 4); pile(10.4, 7.6, 3); pile(6.6, 7.8, 2); pile(-5.2, 5.4, 4); pile(-7.8, 4.8, 2);
  const c = coinMesh(); c.scale.setScalar(2.7); s.add(c); const hl = new T.PointLight(0x9fdcff, 60, 22, 1.7); s.add(hl); hl.position.set(8.6, 6, 11); move.push(t => { c.position.set(7.8, 5.6 + Math.sin(t * 1.1) * .3, 7); c.rotation.y = Math.sin(t * .7) * .75 + .2; });
  palms(s, [[-24, 2, 1.25], [-27.5, 5, 1], [25, 1, 1.25], [29, 5, 1.05], [-9.5, -13, 1.75], [13.5, -15, 1.7]], F); return { s, cam: [0, 7, 47], at: [0, 6.7, 0], half: 14.5, move };
}

function rock(r, sx, sy, sz, sd, m) {
  const g = new T.IcosahedronGeometry(r, 26), p = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = noise(v.x * .34 + sd, v.y * .5 + v.z * .34 + sd), n2 = noise(v.x * 1.1 + sd, v.y * 1.6 + v.z * 1.1), l = Math.sin(v.y * 2.2 + n * 3) * .035; v.multiplyScalar(.82 + n * .34 + n2 * .06 + l); p.setXYZ(i, v.x * sx, v.y * sy, v.z * sz); } g.deleteAttribute('uv'); g.deleteAttribute('normal'); const { position } = g.attributes, u = new Float32Array(position.count * 2); for (let i = 0; i < position.count; i++) { u[i * 2] = position.getX(i); u[i * 2 + 1] = position.getY(i); } g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.computeVertexNormals(); return new T.Mesh(g, m);
}
function hegra() {
  const F = 30, s = base(F, { sun: [-48, 32, 36] }), m = mud(), move = []; m.map.repeat.set(.05, .2); moon(s, 62, 74, -230, 12);
  const add = (r, x, y, z, ry = 0) => { r.position.set(x, y, z); r.rotation.y = ry; r.castShadow = r.receiveShadow = true; s.add(r); };
  add(rock(9, 1.14, 1.2, .95, 3, m), 0, 6.8, -12.4); add(rock(9, 1.9, .9, 1, 8, m), -36, 3, -40, .3); add(rock(9, 1.5, 1.35, 1, 15, m), 34, 4, -48, .5); add(rock(9, 2.6, 1, 1, 22, m), 4, 2, -86); add(rock(4, 1.3, .8, 1, 31, m), 19, .4, -5); add(rock(3, 1.2, .8, 1, 37, m), -17, .3, -3); add(rock(9, 1.5, 1.9, 1, 41, m), -70, 5, -90);
  // واجهة منحوتة: أعمدة وكورنيش ودرجات نبطية
  const f = new T.Group(), w = 11.6, H = 15.4, st = std(0x9dbdf0, { map: m.map, bumpMap: m.map, bumpScale: .8, roughness: .85 }), b = (a, h, d, x, y, z) => mesh(box(a, h, d), st, x, y, z, f);
  b(w, H - 2.4, 3, 0, (H - 2.4) / 2, -1.4); for (const x of [-5.1, -1.95, 1.95, 5.1]) { b(1.05, 8.4, .5, x, 4.4, .25); b(1.35, .32, .7, x, 8.5, .3); b(1.6, .3, .82, x, 8.85, .32); b(1.3, .5, .66, x, .3, .28); }
  b(w + .5, .5, 1, 0, 9.35, .2); b(w + .1, .8, .5, 0, 10, .1); b(w + .8, .34, 1.15, 0, 10.5, .2); b(w + 1.1, .4, 1.35, 0, 10.85, .2); b(w, 1.6, .4, 0, 11.8, 0); b(w + .7, .4, 1.1, 0, 12.8, .15);
  for (const k of [1, -1]) for (let i = 0; i < 5; i++) b(1.02 * (5 - i), .78, 2.4, k * (w / 2 - 1.02 * (5 - i) / 2), 13.4 + i * .78, -1.1);
  b(3, .4, .9, 0, 5.75, .3); mesh(extrude(poly([[-1.6, 0], [1.6, 0], [0, 1.05]]), .5), st, 0, 5.95, .35, f); for (const x of [-1.2, 1.2]) b(.5, 5.4, .6, x, 2.9, .25); const gl = mesh(new T.PlaneGeometry(1.95, 5.3), glow(C.sky, 1.7), 0, 2.85, .13, f); gl.castShadow = false; const e = mesh(extrude(poly([[-.7, 0], [.7, 0], [0, .5]]), .1), glow(C.sky, 2), 0, 6.15, .62, f); e.castShadow = false; f.position.set(0, 0, -1.2); s.add(f);
  const dl = new T.PointLight(C.sky, 120, 24, 1.7); dl.position.set(0, 3.4, 2.2); s.add(dl);
  const ch = chestMesh(1.05); ch.scale.setScalar(2.35); ch.position.set(6.6, .05, 5.5); ch.rotation.y = -.3; s.add(ch); const cl = new T.PointLight(0x7fd4ff, 80, 16, 1.8); cl.position.set(6.6, 4.6, 6.5); s.add(cl);
  const fly = [0, 1, 2, 3, 4].map(i => { const c = coinMesh(); c.scale.setScalar(.62 + (i % 3) * .13); s.add(c); return c; }); move.push(t => fly.forEach((c, i) => { const a = i * 1.257 + t * .28; c.position.set(6.6 + Math.cos(a) * 2.8, 4.9 + i * .55 + Math.sin(t * .9 + i * 2) * .4, 5.6 + Math.sin(a) * 1.5); c.rotation.set(.2, t * .8 + i, .15); }));
  palms(s, [[-11, 4, 1.05], [-14.5, 7, .85], [15.5, 2, 1.15], [20, 6, .9]], F); return { s, cam: [0, 6.6, 48], at: [0, 8, 0], half: 12, move };
}
export const SCENES = { riyadh, diriyah, hegra };
