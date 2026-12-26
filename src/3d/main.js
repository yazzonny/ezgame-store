/* مشغل المشاهد: لوحة رسم واحدة تنتقل بين البنر الظاهر وصفحة المنتج */
import { T, C, sadu, mesh, metal } from './kit.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SCENES } from './scenes.js';
import { model } from './models.js';
let R, env, tex, cur, raf = 0, last = 0, clock = 0, ratio = 0, slow = 0, frames = 0, aim = [0, 0], eye = [0, 0], fail = false, weak = false, want = false, seen = true;
const cache = {};
export function renderer(o = {}) {
  if (R) return R;
  R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', ...o });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const p = new T.PMREMGenerator(R); env = p.fromScene(new RoomEnvironment(), .04).texture;
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); fail = true; stop(); R.domElement.remove(); });
  return R;
}
const texture = () => tex ||= new T.TextureLoader().loadAsync('logo.webp').then(t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; });
export async function scene(name, logo) {
  const k = name + (logo ? '+' : ''); if (cache[k]) return cache[k];
  const l = logo && name === 'riyadh' ? await texture() : null, v = (SCENES[name] || SCENES.riyadh)(l); v.s.environment = env; v.s.environmentIntensity = .16; v.s.traverse(o => { if (o.material?.metalness > .5) { o.material.envMap = env; o.material.envMapIntensity = .95; } }); v.kind = 'scene'; return cache[k] = v;
}
export function product(name) {
  const s = new T.Scene(), g = model(name); s.environment = env; s.environmentIntensity = .62; s.add(g);
  const l = new T.DirectionalLight(0xffffff, 2.6); l.position.set(-3, 5, 5); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.radius = 5; Object.assign(l.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); l.shadow.bias = -.0008; s.add(l); const r = new T.DirectionalLight(C.sky, 2.4); r.position.set(4, 1, -4); s.add(r);
  return { s, g, kind: 'model' };
}
function stage(v) { const g = new T.Group(); mesh(new T.CylinderGeometry(1.75, 1.85, .22, 72), metal(C.silver, .3), 0, -1.62, 0, g); const b = mesh(new T.CylinderGeometry(1.86, 1.96, .3, 72, 1, true), new T.MeshPhysicalMaterial({ map: sadu(9, 1), roughness: .35, clearcoat: 1 }), 0, -1.88, 0, g); b.receiveShadow = true; v.s.add(g); v.stage = true; }
export function camera(v, w, h) {
  const a = w / h;
  if (v.kind === 'model') { const c = new T.PerspectiveCamera(30, a, .1, 60); c.position.set(0, v.stage ? 1 : .55, (v.stage ? 9.6 : 6.1) * Math.max(1, 1.12 / a)); c.lookAt(0, v.stage ? -.38 : 0, 0); return c; }
  const c = new T.PerspectiveCamera(32, a, 1, 900), d = v.cam[2], wide = a > 1.15, tan = v.half / d / (wide ? Math.min(a, 1.7) * .62 : a * .98); c.fov = Math.min(64, Math.max(27, 2 * Math.atan(tan) * 57.3)); if (wide && a < 1.7) c.fov = Math.min(c.fov, 38);
  c.setViewOffset(w, h, wide ? w * (document.documentElement.dir === 'ltr' ? -.2 : .2) : 0, wide ? h * .03 : h * .2, w, h); return c;
}
function frame(t) {
  const v = cur; if (!v) return; clock = t; v.move?.forEach(f => f(t));
  eye[0] += (aim[0] - eye[0]) * .045; eye[1] += (aim[1] - eye[1]) * .045;
  if (v.kind === 'scene') { const [x, y, z] = v.cam; v.camera.position.set(x + Math.sin(t * .13) * 5 + eye[0] * 4, y + Math.sin(t * .1) * .5 - eye[1] * 1.6, z); v.camera.lookAt(...v.at); }
  else { if (!v.drag) v.spin += (v.vel = (v.vel || 0) * .94) + .0065; v.g.rotation.y = v.spin; v.g.position.y = Math.sin(t * 1.2) * .05; }
  R.render(v.s, v.camera);
}
function loop(now) {
  raf = requestAnimationFrame(loop); const d = now - last; if (d < 15) return; last = now; frame(clock + Math.min(100, d) / 1000);
  // الأجهزة الضعيفة: خفّض الدقة، ثم اكتفِ بصورة ثابتة
  if (++frames > 3 && !document.hidden) { slow = Math.max(0, slow + (d > 350 ? 30 : d > 120 ? 8 : d > 45 ? 1 : -1)); if (slow > 25) { slow = 0; if (ratio > 1) { ratio = 1; size(); } else if (ratio > .7) { ratio = .7; size(); } else { weak = true; stop(); } if (d > 350) { weak = true; stop(); } } }
}
function size() { const v = cur, el = R.domElement.parentElement; if (!v || !el) return; const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setPixelRatio(ratio); R.setSize(w, h, false); v.camera = camera(v, w, h); frame(clock); }
const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (!seen) stop(); else if (want) go(); });
const ro = new ResizeObserver(() => cur && size());
function stop() { cancelAnimationFrame(raf); raf = 0; }
function go() { want = true; if (!raf && !fail && !weak && seen) { last = performance.now(); frames = 0; raf = requestAnimationFrame(loop); } }
let ask = 0;
async function put(el, make, still) {
  if (fail) return; const me = ++ask; try { renderer(); const v = await make(); if (me !== ask || !el.isConnected) return; stop();
    if (R.domElement.parentElement !== el) { ro.disconnect(); io.disconnect(); io.observe(el); R.domElement.classList.remove('in'); el.append(R.domElement); ro.observe(el); }
    ratio ||= Math.min(devicePixelRatio || 1, 1.75); R.shadowMap.autoUpdate = v.kind === 'model'; R.shadowMap.needsUpdate = true; cur = v; want = false; eye = [0, 0]; size(); requestAnimationFrame(() => R.domElement.classList.add('in')); if (!still) go();
  } catch (e) { console.warn(e); fail = true; }
}
addEventListener('pointermove', e => { aim = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
export const api = {
  scene: (el, name, logo) => cur?.id === name + !!logo && R?.domElement.parentElement === el ? go() : put(el, async () => { const v = await scene(name, logo); v.id = name + !!logo; return v; }),
  model(el, name, still) {
    put(el, () => { if (cache['m' + name]) return cache['m' + name]; const v = product(name); stage(v); v.spin = -.45; return cache['m' + name] = v; }, still); if (el._drag) return; el._drag = true; let x = 0;
    el.addEventListener('pointerdown', e => { x = e.clientX; if (cur?.kind === 'model') { cur.drag = true; el.setPointerCapture(e.pointerId); } });
    el.addEventListener('pointermove', e => { if (cur?.drag) { const d = (e.clientX - x) * .011; x = e.clientX; cur.spin += d; cur.vel = d; if (!raf) frame(clock); } });
    for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { if (cur) cur.drag = false; });
  },
  pause() { want = false; stop(); }, off() { ask++; want = false; stop(); }
};
