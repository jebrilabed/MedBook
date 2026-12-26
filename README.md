# ميدي بوك (MediBook)

واجهة حجز مواعيد طبية بتصميم عربي RTL، مبنية بـ React وVite وReact Router.

## التشغيل

```bash
npm install
npm run dev
```

للبناء النهائي: `npm run build` ثم `npm run preview`.

## هيكل المشروع

- `src/lib.js` بيانات الأطباء ودوال التواريخ والمواعيد المتاحة وحفظ المواعيد في LocalStorage
- `src/App.jsx` الرأس والتنقل والمسارات
- `src/pages/` الرئيسية، الأطباء، الحجز (3 خطوات مع تحقق)، مواعيدي
- `src/components/` بطاقة الطبيب والصورة الرمزية
- `src/styles.css` كل التصميم وألوانه في متغيرات CSS أعلى الملف

المسارات تعمل بـ HashRouter فيمكن رفع مجلد `dist` على أي استضافة ثابتة.
