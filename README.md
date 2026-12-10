# وفّر معنا مول | Waffer Maana Mall

الموقع الرسمي لـ **وفّر معنا مول** في بروقين — وسط البلد (بالقرب من مدرسة بنات بروقين الثانوية).

## التشغيل المحلي

```bash
npm install
npm run dev
```

## فحص الجودة والبناء

```bash
npm run lint
npm test
npm run build
```

## النشر عبر GitHub Pages

المشروع مهيأ بالكامل للنشر التلقائي عبر GitHub Actions (`.github/workflows/deploy.yml`):

1. ارفع المشروع إلى مستودع GitHub (`https://github.com/hsg145/waffermall.git`) على فرع `main`.
2. من إعدادات المستودع في GitHub افتح **Settings → Pages** واختر **Source: GitHub Actions**.
3. سيعمل الموقع تلقائياً على الرابط: `https://hsg145.github.io/waffermall/` مع ظهور صورة المعاينة (`IMG_5540_0e678e3a.jpeg`) عند المشاركة في واتساب وفيسبوك ودسكورد.

## النشر عبر Vercel (اختياري)

1. اربط مستودع GitHub بلوحة تحكم **Vercel** عبر **Add New Project**.
2. يكتشف Vercel إعدادات **Vite** تلقائياً من ملف `vercel.json` (`npm run build` و`dist`).
