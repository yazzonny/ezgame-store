/* مجسمات المنتجات والأقسام. كلها أصلية ومرسومة بالكود */
import { T, C, std, metal, gloss, glow, mesh, box, poly, extrude, rounded, sadu, boltShape } from './kit.js';
const G = () => new T.Group();
const cyl = (a, b, h, n = 64) => new T.CylinderGeometry(a, b, h, n);
const lathe = (pts, n = 64) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n);
const tube = (pts, r, n = 40) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 14);

export function coinMesh() {
  const g = G(), e = mesh(cyl(1, 1, .2, 72), metal(C.silver, .22), 0, 0, 0, g); e.rotation.x = Math.PI / 2;
  for (const s of [1, -1]) {
    const r = mesh(new T.TorusGeometry(.9, .09, 16, 72), metal(C.white, .16), 0, 0, .1 * s, g); r.castShadow = false;
    const f = mesh(new T.CircleGeometry(.84, 64), gloss(C.blue, .25), 0, 0, .112 * s, g); if (s < 0) f.rotation.y = Math.PI;
    mesh(extrude(boltShape(.56), .1, .03), gloss(C.white, .2), 0, 0, .14 * s, g);
  }
  return g;
}
export function chestMesh(open = 0) {
  const g = G(), body = gloss(C.royal, .35), trim = metal(C.silver, .22), w = 2.2, d = 1.4, h = .95;
  mesh(box(w, h, d), body, 0, h / 2, 0, g);
  const band = new T.MeshStandardMaterial({ map: sadu(2, 1), roughness: .6 });
  mesh(new T.PlaneGeometry(w - .3, .42), band, 0, h * .42, d / 2 + .006, g);
  for (const x of [-w / 2 + .09, w / 2 - .09]) mesh(box(.22, h + .04, d + .08), trim, x, h / 2, 0, g);
  mesh(box(w + .06, .1, d + .08), trim, 0, .05, 0, g);
  const lid = G(); lid.position.set(0, h, -d / 2); g.add(lid);
  const half = new T.Shape(); half.absellipse(0, 0, d / 2, .56, 0, Math.PI); half.closePath();
  const arch = (len, k, m, x) => { const q = mesh(extrude(half, len, 0), m, x, .02, d / 2, lid); q.rotation.y = Math.PI / 2; q.scale.set(k, k, 1); return q; };
  arch(w, 1, body, 0); arch(.22, 1.06, trim, -w / 2 + .09); arch(.22, 1.06, trim, w / 2 - .09); arch(.22, 1.05, trim, 0);
  mesh(extrude(rounded(.42, .5, .08), .14, .02), metal(C.white, .15), 0, -.02, d + .08, lid);
  mesh(extrude(boltShape(.16), .05, .01), glow(C.sky, 1.6), 0, -.02, d + .18, lid);
  lid.rotation.x = -open;
  if (open) { const l = mesh(box(w - .3, .05, d - .2), glow(C.sky, 3.5), 0, h - .02, 0, g); l.castShadow = false; }
  return g;
}
const M = {
  coin() { const g = G(), a = coinMesh(), b = coinMesh(); b.scale.setScalar(.62); b.position.set(1.0, -.62, .62); b.rotation.y = -.5; a.rotation.y = .42; a.position.set(-.18, .12, 0); g.add(a, b); return g; },
  chest() { const g = chestMesh(.55); g.position.y = -.75; const c = coinMesh(); c.scale.setScalar(.34); c.position.set(-.35, 1.2, .15); c.rotation.set(.3, .5, .3); const e = c.clone(); e.position.set(.42, 1.12, 0); e.rotation.set(-.2, -.5, -.2); g.add(c, e); const o = G(); o.add(g); return o; },
  gift() {
    const g = G(), b = gloss(C.blue, .32), rib = new T.MeshPhysicalMaterial({ map: sadu(3, 1), roughness: .4, clearcoat: .6 }), s = metal(C.silver, .22);
    mesh(box(1.7, 1.15, 1.7), b, 0, -.42, 0, g); mesh(box(1.9, .36, 1.9), gloss(C.royal, .3), 0, .33, 0, g);
    for (const r of [0, Math.PI / 2]) { const q = mesh(box(1.93, .37, .4), s, 0, .335, 0, g); q.rotation.y = r; const v = mesh(box(1.73, 1.15, .4), rib, 0, -.42, 0, g); v.rotation.y = r; }
    for (const x of [1, -1]) { const l = mesh(new T.TorusGeometry(.34, .1, 16, 48), s, .32 * x, .82, 0, g); l.scale.set(1.15, .8, 1.5); l.rotation.z = .5 * x; }
    mesh(new T.SphereGeometry(.17, 32, 24), metal(C.white, .15), 0, .64, 0, g); return g;
  },
  shirt() {
    const p = poly([[-.42, 1], [-1.25, .55], [-.98, -.02], [-.7, .12], [-.7, -1.1], [.7, -1.1], [.7, .12], [.98, -.02], [1.25, .55], [.42, 1], [.2, .8], [0, .74], [-.2, .8]]), g = G();
    mesh(extrude(p, .34, .1, 5), gloss(C.blue, .45), 0, 0, 0, g); mesh(new T.PlaneGeometry(1.42, .36), new T.MeshStandardMaterial({ map: sadu(1.5, 1), roughness: .7 }), 0, -.62, .275, g);
    mesh(extrude(boltShape(.34), .08, .02), gloss(C.white, .2), 0, .16, .32, g); return g;
  },
  crown() {
    const g = G(), s = metal(C.silver, .18); mesh(cyl(.98, .9, .34, 64), new T.MeshPhysicalMaterial({ map: sadu(5, 1), roughness: .35, clearcoat: 1 }), 0, -.72, 0, g);
    for (const y of [-.53, -.9]) { const r = mesh(new T.TorusGeometry(y > -.6 ? .98 : .91, .06, 14, 72), s, 0, y, 0, g); r.rotation.x = Math.PI / 2; }
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, k = extrude(poly([[-.36, 0], [.36, 0], [0, i % 2 ? .85 : 1.2]]), .06, .03), q = mesh(k, s, Math.sin(a) * .97, -.52, Math.cos(a) * .97, g); q.rotation.set(.16, a, 0, 'YXZ'); mesh(new T.SphereGeometry(.12, 24, 18), gloss(i % 2 ? C.sky : C.blue, .1), Math.sin(a) * (i % 2 ? 1.12 : 1.18), i % 2 ? .4 : .76, Math.cos(a) * (i % 2 ? 1.12 : 1.18), g); }
    return g;
  },
  pad() {
    const p = new T.Shape(); p.moveTo(-.75, .62); p.bezierCurveTo(-1.4, .66, -1.5, -.1, -1.55, -.62); p.bezierCurveTo(-1.58, -1.15, -1.0, -1.1, -.78, -.7); p.quadraticCurveTo(-.62, -.42, -.35, -.42); p.lineTo(.35, -.42); p.quadraticCurveTo(.62, -.42, .78, -.7); p.bezierCurveTo(1.0, -1.1, 1.58, -1.15, 1.55, -.62); p.bezierCurveTo(1.5, -.1, 1.4, .66, .75, .62); p.closePath();
    const g = G(), d = gloss(0x0b2f78, .3), z = .3; mesh(extrude(p, .3, .16, 8), metal(C.silver, .3), 0, .15, 0, g);
    for (const [w, h] of [[.5, .17], [.17, .5]]) mesh(extrude(rounded(w, h, .04), .1, .02), d, -.82, .32, z + .04, g);
    [[0, .2], [.2, 0], [0, -.2], [-.2, 0]].forEach(([x, y], i) => { const q = mesh(cyl(.1, .1, .12, 32), i % 2 ? gloss(C.sky, .2) : gloss(C.blue, .2), .82 + x, .32 + y, z + .06, g); q.rotation.x = Math.PI / 2; });
    for (const x of [-.4, .4]) { const q = mesh(cyl(.2, .22, .16, 40), d, x, -.08, z + .06, g); q.rotation.x = Math.PI / 2; const r = mesh(new T.TorusGeometry(.17, .035, 12, 40), gloss(C.sky, .2), x, -.08, z + .15, g); r.castShadow = false; }
    mesh(extrude(boltShape(.15), .05, .01), glow(C.sky, 1.5), 0, .38, z + .02, g); return g;
  },
  card() {
    const g = G(); const one = (m, x, y, z, r) => { const q = G(); mesh(extrude(rounded(2.3, 1.45, .16), .06, .025), m, 0, 0, 0, q); q.position.set(x, y, z); q.rotation.z = r; g.add(q); return q; };
    one(metal(C.silver, .3), .16, .34, -.24, .16); const f = one(gloss(C.royal, .22), -.05, -.12, .1, -.06);
    mesh(new T.PlaneGeometry(2.28, .3), new T.MeshStandardMaterial({ map: sadu(3, 1), roughness: .5 }), 0, -.42, .062, f);
    mesh(extrude(rounded(.42, .32, .06), .03, .01), metal(C.silver, .2), -.72, .3, .06, f); mesh(extrude(boltShape(.3), .05, .015), gloss(C.white, .2), .7, .26, .08, f); return g;
  },
  gem() { const g = G(), m = new T.MeshPhysicalMaterial({ color: C.blue, roughness: .06, metalness: .35, clearcoat: 1, flatShading: true, emissive: C.royal, emissiveIntensity: .35 }); mesh(cyl(.72, 1.15, .42, 8), m, 0, .5, 0, g); mesh(cyl(1.15, .02, 1.45, 8), m, 0, -.435, 0, g); const r = mesh(new T.TorusGeometry(1.15, .03, 8, 8), metal(C.white), 0, .29, 0, g); r.rotation.x = Math.PI / 2; r.rotation.z = Math.PI / 8; g.rotation.x = .1; return g; },
  star() { const p = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + Math.PI / 8, r = i % 2 ? .84 : 1.18; p.push([Math.cos(a) * r, Math.sin(a) * r]); } const g = G(); mesh(extrude(poly(p), .3, .08, 4), metal(C.silver, .22), 0, 0, 0, g); mesh(extrude(poly(p.map(([x, y]) => [x * .74, y * .74])), .1, .03), gloss(C.blue, .2), 0, 0, .24, g); mesh(extrude(boltShape(.42), .1, .03), gloss(C.white, .2), 0, 0, .34, g); return g; },
  play() { const g = G(); mesh(extrude(rounded(2.5, 1.65, .24), .2, .06, 5), metal(C.silver, .26), 0, .12, 0, g); mesh(extrude(rounded(2.24, 1.4, .16), .06, .02), gloss(C.royal, .18), 0, .12, .14, g); mesh(extrude(poly([[-.3, .42], [-.3, -.42], [.46, 0]]), .12, .04), gloss(C.white, .2), 0, .12, .25, g); mesh(box(.9, .1, .5), metal(C.silver, .3), 0, -1, 0, g); mesh(box(.18, .3, .14), metal(C.silver, .3), 0, -.84, 0, g); return g; },
  key() { const g = G(), s = metal(C.silver, .2); mesh(new T.TorusGeometry(.52, .17, 20, 56), s, -.75, .1, 0, g); mesh(cyl(.36, .36, .14, 40), gloss(C.blue, .2), -.75, .1, 0, g).rotation.x = Math.PI / 2; const r = mesh(cyl(.13, .13, 1.7, 28), s, .72, .1, 0, g); r.rotation.z = Math.PI / 2; for (const [x, h] of [[1.38, .5], [1.05, .36]]) mesh(box(.2, h, .18), s, x, -.1 - h / 4, 0, g); g.rotation.z = -.5; g.scale.setScalar(1.05); return g; },
  bolt() { const g = G(); mesh(extrude(boltShape(1.2), .3, .09, 6), metal(C.silver, .2), 0, 0, 0, g); mesh(extrude(boltShape(.86), .1, .03), gloss(C.sky, .15), 0, 0, .24, g); return g; },
  /* دلة القهوة السعودية */
  dallah() {
    const g = G(), s = metal(C.silver, .2), b = gloss(C.royal, .25);
    mesh(lathe([[0, -1.2], [.62, -1.2], [.66, -1.12], [.5, -1.02], [.72, -.8], [.8, -.5], [.7, -.16], [.4, .12], [.27, .34], [.3, .56], [.44, .72], [.47, .78], [0, .78]]), s, 0, 0, 0, g);
    const band = new T.MeshPhysicalMaterial({ map: sadu(4, 1), roughness: .3, clearcoat: 1 }); mesh(lathe([[.728, -.8], [.808, -.6], [.808, -.42], [.745, -.22]]), band, 0, 0, 0, g);
    mesh(lathe([[.48, .78], [.46, .86], [.2, 1.12], [.08, 1.34], [.06, 1.5], [.11, 1.58], [.07, 1.68], [0, 1.78]]), b, 0, 0, 0, g);
    const sp = tube([[.5, -.2, 0], [.8, .02, 0], [1.02, .42, 0], [1.3, .78, 0], [1.52, .8, 0]], 1, 60), pp = sp.attributes.position, cv = new T.CatmullRomCurve3([[.5, -.2, 0], [.8, .02, 0], [1.02, .42, 0], [1.3, .78, 0], [1.52, .8, 0]].map(p => new T.Vector3(...p))); for (let i = 0; i < pp.count; i++) { const u = Math.floor(i / 15) / 60, c = cv.getPointAt(u), k = .3 - .24 * Math.pow(u, .7); pp.setXYZ(i, c.x + (pp.getX(i) - c.x) * k, c.y + (pp.getY(i) - c.y) * k, c.z + (pp.getZ(i) - c.z) * k); } sp.computeVertexNormals(); mesh(sp, s, 0, 0, 0, g);
    mesh(tube([[-.4, .68, 0], [-.8, .82, 0], [-1.16, .5, 0], [-1.1, -.1, 0], [-.92, -.5, 0], [-.7, -.6, 0]], .085), b, 0, 0, 0, g); g.position.y = -.2; const o = G(); o.add(g); o.scale.setScalar(.86); return o;
  },
  plane() {
    const v = (...a) => new T.Vector3(...a), n = v(1.4, .5, 0), tri = (a, b, c, m) => { const q = new T.BufferGeometry().setFromPoints([a, b, c]); q.computeVertexNormals(); m.side = T.DoubleSide; return mesh(q, m); }, g = G(), k = v(-.9, -.1, 0), low = v(-.55, -.75, 0);
    g.add(tri(n, v(-1.25, .35, .95), k, metal(C.white, .35)), tri(n, k, v(-1.25, .35, -.95), metal(C.silver, .35)), tri(n, k, low, gloss(C.blue, .3))); g.scale.setScalar(1.15); return g;
  },
  phone() { const g = G(); mesh(extrude(rounded(1.3, 2.4, .22), .14, .05, 5), metal(C.silver, .22), 0, 0, 0, g); mesh(new T.ShapeGeometry(rounded(1.16, 2.24, .16)), gloss(0x0b3a94, .15), 0, 0, .125, g); mesh(new T.PlaneGeometry(1.14, .32), new T.MeshStandardMaterial({ map: sadu(1.5, 1) }), 0, .7, .13, g); for (const [x, y, c] of [[-.27, .2, C.sky], [.27, .2, C.white], [-.27, -.34, C.white], [.27, -.34, C.blue]]) mesh(extrude(rounded(.42, .42, .08), .06, .015), gloss(c, .25), x, y, .17, g); mesh(extrude(rounded(.96, .24, .07), .06, .015), gloss(C.sky, .2), 0, -.82, .17, g); return g; }
};
M.box = M.chest; M.grid = M.pad;
export const model = name => (M[name] || M.gift)();
export const MODELS = Object.keys(M);
