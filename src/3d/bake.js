/* يولّد صور المجسمات والمشاهد الثابتة. لا يدخل في الموقع */
import { renderer, scene, product, camera } from './main.js';
const shot = (v, w, h) => { const R = renderer(); R.setPixelRatio(1); R.setSize(w, h, false); R.shadowMap.needsUpdate = true; v.camera = camera(v, w, h); return () => { R.render(v.s, v.camera); return R.domElement.toDataURL('image/png'); }; };
window.bakeScene = async (n, logo, w, h) => { renderer({ preserveDrawingBuffer: true }); const v = await scene(n, logo), s = shot(v, w, h); v.move.forEach(f => f(1)); v.camera.position.set(...v.cam); v.camera.lookAt(...v.at); return s(); };
window.bakeModel = (n, ry = -.5) => { renderer({ preserveDrawingBuffer: true }); const v = product(n); v.g.rotation.y += ry; v.g.rotation.x += .12; return shot(v, 640, 640)(); };
