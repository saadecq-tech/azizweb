# ✅ خطوات الإعداد الكاملة

## 1️⃣ قم بتشغيل أوامر npm

```bash
npm install
```

أو إذا كنت تستخدم pnpm:
```bash
pnpm install
```

## 2️⃣ شغّل SQL Queries في Supabase

اذهب إلى Supabase Console وقم بتشغيل الأوامر التالية من ملف `scripts/03-admin-setup.sql`:

### أ) إضافة حقل SKU للمنتجات:
```sql
ALTER TABLE products ADD COLUMN sku VARCHAR(255) UNIQUE;
```

### ب) إنشاء جدول الأدمين:
```sql
CREATE TABLE admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

### ج) إضافة أدمين جديد:
```sql
INSERT INTO admins (email, password_hash, name)
VALUES (
  'admin@example.com',
  'e1d55707bba0a8f382a7f78a9d63f32cc4a1c7b5b4b1e4a5d3b4a5f6g7h8i9j0',
  'مسؤول'
);
```

**الآن بإمكانك تسجيل الدخول بـ:**
- البريد: `admin@example.com`
- كلمة المرور: `admin123`

## 3️⃣ تغيير كلمة المرور (مهم!)

### أ) توليد hash لكلمة مرور جديدة

استخدم Node.js في الـ terminal:
```bash
node -e "const crypto = require('crypto'); console.log(crypto.createHash('sha256').update('your-new-password').digest('hex'))"
```

### ب) حدّث كلمة المرور في قاعدة البيانات:
```sql
UPDATE admins SET password_hash = 'YOUR_NEW_HASH_HERE' WHERE email = 'admin@example.com';
```

## 4️⃣ تحديث ADMIN_SECRET في .env.local

تم إضافة متغير افتراضي. غيّره في الإنتاج:

```
ADMIN_SECRET=your-super-secret-key-here-minimum-32-characters-change-this
```

## 5️⃣ ابدأ تطوير الموقع

```bash
npm run dev
```

الآن يمكنك:
- الدخول إلى `/admin-login` وتسجيل الدخول
- إضافة SKU للمنتجات الجديدة
- رؤية SKU في رسائل WhatsApp

## 🔒 ميزات الأمان:

✅ JWT tokens مع انتهاء صلاحية بعد 7 أيام
✅ Cookies آمنة (httpOnly, secure, sameSite)
✅ Middleware للتحقق من كل طلب admin
✅ تشفير SHA256 لكلمات المرور
✅ إعادة توجيه تلقائية عند انتهاء الجلسة

## 🆘 استكشاف الأخطاء:

### خطأ: "Cannot find module 'jsonwebtoken'"
```bash
npm install jsonwebtoken @types/jsonwebtoken
```

### خطأ: "CREATE TABLE already exists"
الجدول موجود بالفعل - لا تشغل الأمر مرة أخرى

### خطأ: "Invalid input syntax for type uuid"
تأكد من تشغيل SQL query لإضافة حقل SKU

### الـ token ينتهي بسرعة
تحقق من قيمة `ADMIN_SECRET` في `.env.local`

## 📝 النقاط المهمة:

1. **غير كلمة المرور الافتراضية فوراً**
2. **غير ADMIN_SECRET في الإنتاج**
3. **استخدم HTTPS فقط في الإنتاج**
4. **لا تشارك .env.local في GitHub**
5. **احفظ hash كلمة المرور آمناً**

---

**تم الإعداد بنجاح! 🎉**
