/* يربط المتجر بـ Firebase بنفس الواجهة التي يستخدمها app.js: use('db'|'user'|'assets').
   بعد أي تعديل هنا: npm run build */
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const cfg = window.EZ_CONFIG || {}, ready = !!(cfg.apiKey && cfg.projectId);
const PART = 900 * 1024, MAX = 6 * 1024 * 1024;
let shop, desk, active;

if (ready && !window.claude?.use) {
  // جلسة الأدمن منفصلة عن جلسة الزبون، فلا تضيع طلبات هذا الجهاز عند دخول الأدمن
  shop = firebase.initializeApp(cfg);
  desk = firebase.initializeApp(cfg, 'desk');
  for (const a of [shop, desk]) {
    a.firestore().settings({ ignoreUndefinedProperties: true, merge: true });
    if (cfg.emulator) {
      a.auth().useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
      a.firestore().useEmulator('127.0.0.1', 8080);
    }
  }
}

const settled = app => new Promise((ok, no) => { const off = app.auth().onAuthStateChanged(u => { off(); ok(u); }, no); });
const isAdmin = async app => {
  const u = app.auth().currentUser;
  return !!u && (await app.firestore().doc('admins/' + u.uid).get()).exists;
};
const session = ready && shop ? (async () => {
  if (await settled(desk)) return (active = desk);
  if (!(await settled(shop))) await shop.auth().signInAnonymously().catch(e => console.warn(e));
  return (active = shop);
})() : Promise.resolve(null);

/* الصور والفيديو تحفظ في Firestore على أجزاء، فلا تحتاج خطة مدفوعة */
const urls = new Map(), pending = new Map(), BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
async function fetchMedia(id) {
  const key = '/ez-media/' + id, box = await window.caches?.open('ez-media').catch(() => null);
  const hit = await box?.match(key);
  if (hit) return URL.createObjectURL(await hit.blob());
  const root = (await session).firestore().doc('media/' + id), head = await root.get();
  if (!head.exists) throw Error('missing media ' + id);
  const { type, n } = head.data();
  const parts = await Promise.all(Array.from({ length: n }, (_, i) => root.collection('parts').doc(String(i)).get()));
  const blob = new Blob(parts.map(p => p.data().b.toUint8Array()), { type });
  box?.put(key, new Response(blob, { headers: { 'content-type': type } })).catch(() => {});
  return URL.createObjectURL(blob);
}
function load(id) {
  if (!pending.has(id)) pending.set(id, fetchMedia(id).then(u => (urls.set(id, u), u)).catch(e => { console.warn(e); setTimeout(() => pending.delete(id), 30000); throw e; }));
  return pending.get(id);
}
const assets = {
  async upload(blob) {
    if (blob.size > MAX) throw Object.assign(Error('too large'), { code: 'too_large' });
    const fs = desk.firestore(), root = fs.collection('media').doc(), n = Math.ceil(blob.size / PART), bytes = new Uint8Array(await blob.arrayBuffer());
    try {
      for (let i = 0; i < n; i++) await root.collection('parts').doc(String(i)).set({ b: firebase.firestore.Blob.fromUint8Array(bytes.subarray(i * PART, (i + 1) * PART)) });
      await root.set({ type: blob.type, size: blob.size, n });
    } catch (e) {
      for (let i = 0; i < n; i++) root.collection('parts').doc(String(i)).delete().catch(() => {});
      throw e;
    }
    const u = URL.createObjectURL(blob);
    urls.set(root.id, u); pending.set(root.id, Promise.resolve(u));
    return { id: root.id, url: u, sizeBytes: blob.size, contentType: blob.type };
  },
  async delete(id) {
    const root = desk.firestore().doc('media/' + id), s = await root.get();
    if (!s.exists) return { deleted: false };
    for (let i = 0; i < s.data().n; i++) await root.collection('parts').doc(String(i)).delete();
    await root.delete();
    return { deleted: true };
  }
};

window.EZ = {
  ready, maxFile: MAX, load,
  // يعيد رابط الصورة، أو صورة فارغة ثم يعيد الرسم عند اكتمال التحميل
  url(id) { if (!urls.has(id)) load(id).then(() => window.EZ.onmedia?.(), () => {}); return urls.get(id) || BLANK; },
  async use(name) {
    const app = await session;
    if (!app) return null;
    if (name === 'db') return app.firestore();
    if (name === 'user') return { id: async () => app.auth().currentUser?.uid || null, canEdit: () => app === desk ? isAdmin(desk) : Promise.resolve(false) };
    if (name === 'assets') return app === desk && await isAdmin(desk) ? assets : null;
    return null;
  },
  email: () => desk?.auth().currentUser?.email || '',
  async signIn(email, password) {
    const a = desk.auth();
    await a.setPersistence(firebase.auth.Auth.Persistence.SESSION);
    await a.signInWithEmailAndPassword(email, password);
    let ok = false;
    try { ok = await isAdmin(desk); } finally { if (!ok) await a.signOut(); }
    if (!ok) throw Object.assign(Error('not admin'), { code: 'not_admin' });
  },
  signOut: () => desk.auth().signOut(),
  async changePassword(old, next) {
    const u = desk.auth().currentUser;
    await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, old));
    await u.updatePassword(next);
  }
};
