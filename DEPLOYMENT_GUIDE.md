# دليل رفع الموقع على الإنترنت (Deployment Guide)

هذا الدليل سيشرح لك كيفية رفع مشروعك على الإنترنت باستخدام **Vercel** (للاستضافة) و **Supabase** (لقاعدة البيانات).

## 1️⃣ المتطلبات
- حساب على [GitHub](https://github.com)
- حساب على [Vercel](https://vercel.com)
- مشروع على [Supabase](https://supabase.com)

## 2️⃣ إعداد قاعدة البيانات (Supabase)
إذا لم تقم بذلك مسبقًا، يجب عليك إعداد جداول قاعدة البيانات:
1. اذهب إلى لوحة تحكم Supabase.
2. انتقل إلى **SQL Editor**.
3. انسخ محتويات الملفات التالية من مجلد `scripts/` وشغلها بالترتيب:
   - `scripts/01-create-products-table.sql`
   - `scripts/02-create-orders-customers-tables.sql`
   - `scripts/03-admin-setup.sql`

## 3️⃣ رفع الكود إلى GitHub
1. أنشئ Repository جديد على GitHub.
2. ارفع ملفات مشروعك باستخدام الأوامر التالية (في الـ Terminal):
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO_NAME.git
   git push -u origin main
   ```
   *(استبدل `USERNAME` و `REPO_NAME` بالقيم الصحيحة)*

## 4️⃣ النشر على Vercel
1. اذهب إلى [Vercel Dashboard](https://vercel.com/dashboard) واضغط على **Add New... > Project**.
2. اختر الـ Repository الذي قمت برفع الكود إليه.
3. اضغط **Import**.
4. في قسم **Environment Variables**، أضف المتغيرات التالية:

| Variable Name | Value | الوصف |
|---------------|-------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` | رابط مشروع Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-key` | مفتاح الـ Anon العام |
| `ADMIN_SECRET` | `your-secure-secret-key` | مفتاح سري للأدمن (32 حرف على الأقل) |

5. اضغط **Deploy**.

## 5️⃣ إعداد تخزين الصور (Vercel Blob)
لتمكين رفع الصور في النسخة الحية:
1. في لوحة تحكم مشروعك على Vercel، اذهب إلى **Storage**.
2. اضغط **Connect Database** واختر **Vercel Blob**.
3. اتبع التعليمات لإنشاء Blob Store.
4. سيتم إضافة `BLOB_READ_WRITE_TOKEN` تلقائيًا إلى Environment Variables.
5. أعد نشر المشروع (Redeploy) في تبويب **Deployments** لتفعيل التغييرات.

## 6️⃣ التحقق النهائي
- افتح الرابط الذي وفره Vercel (مثلاً `https://project-name.vercel.app`).
- اذهب إلى `/admin-login` وجرب الدخول (تأكد من تحديث كلمة المرور في قاعدة البيانات كما هو مشروح في `SETUP_STEPS.md`).
- جرب رفع منتج جديد مع صورة للتأكد من أن التخزين يعمل.

---
**ملاحظة:** إذا واجهت أي مشاكل، راجع الـ Logs في Vercel Dashboard.
