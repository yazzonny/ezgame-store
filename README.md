# EZGAME Store

متجر عربي لبيع فيبوكس وحزم فورتنايت، مع لوحة تحكم للمنتجات والطلبات والأقسام والبنرات، ومشاهد ثلاثية الأبعاد مستوحاة من السعودية. يعمل على Firebase بالخطة المجانية (Spark).

المتجر مستقل وغير تابع لشركة Epic Games.

## الربط بـ Firebase
1. أنشئ مشروعًا من [console.firebase.google.com](https://console.firebase.google.com).
2. افتح **Firestore Database** واضغط Create database، واختر Production mode.
3. افتح **Authentication** ثم Sign-in method، وفعّل **Email/Password** و**Anonymous**.
4. من Authentication ثم Users، أضف حساب الأدمن ببريد وكلمة سر قوية، وانسخ **User UID**.
5. من Firestore أنشئ collection باسم `admins`، وداخله مستند يكون **Document ID** فيه هو الـ UID. أضف أي حقل، مثل `on` بقيمة `true`.
6. من Project settings أضف تطبيق **Web**، وانسخ قيم `firebaseConfig` إلى `public/firebase-config.js`.

## النشر على Vercel
1. افتح [vercel.com/new](https://vercel.com/new) واختر هذا المستودع، ثم Deploy. الإعدادات محفوظة في `vercel.json`، وكل تحديث على `main` ينشر تلقائيًا.
2. انسخ محتوى `firestore.rules` إلى Firestore ثم Rules ثم Publish. Vercel لا ينشر القواعد، وأعد النسخ كلما تغيّر الملف.

## أو النشر على Firebase Hosting
من [Google Cloud Shell](https://shell.cloud.google.com) أو جهازك. معرّف المشروع محفوظ في `.firebaserc`:

```bash
git clone https://github.com/yazzonny/ezgame-store && cd ezgame-store
```
```bash
npx firebase-tools login --no-localhost
```
```bash
npx firebase-tools deploy --only hosting,firestore:rules
```

لا تشغّل المتجر قبل نشر `firestore.rules`، فهي التي تحمي الطلبات والأكواد. لوحة التحكم على الرابط `/#admin`.

## ملاحظات
- الصور والفيديو تحفظ داخل Firestore، وأقصى حجم للفيديو 6 ميجابايت.
- الزبون يدخل تلقائيًا بحساب مجهول مربوط بمتصفحه. إذا مسح بيانات المتصفح لا تظهر له طلباته السابقة، وتبقى عند الأدمن.
- السعر يرسله متصفح الزبون. اللوحة تنبهك إذا اختلف عن سعر المتجر، فراجع المبلغ قبل التسليم.

## الملفات
- `public/`: الموقع. `firebase.js` ملف مبني، لا تعدله مباشرة.
- `src/firebase.js`: طبقة الربط. بعد تعديلها: `npm install` ثم `npm run build`.
- `public/i18n.js`: ترجمة الموقع واللوحة للإنجليزية. النص العربي هو المفتاح. ترجمة المنتجات والبنرات والأقسام وطرق الدفع تُكتب من لوحة التحكم.
- `src/3d/`: المجسمات والمشاهد السعودية (three.js). `npm run build:3d` يبني `public/scene3d.js`، و`npm run bake` يعيد توليد صور `public/3d` ويحتاج Playwright.
- `firestore.rules`: قواعد الحماية.
