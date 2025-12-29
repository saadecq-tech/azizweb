# نظام تسجيل دخول الأدمين ورقم المنتج

## المميزات المضافة:

### 1. رقم المنتج الفريد (SKU)
- أضيفنا حقل `sku` لكل منتج
- يظهر في:
  - نموذج إضافة/تعديل المنتج
  - صفحة تفاصيل المنتج
  - رسائل WhatsApp تلقائياً
  - جدول إدارة المنتجات

### 2. نظام تسجيل دخول الأدمين
- صفحة تسجيل دخول آمنة: `/admin-login`
- استخدام JWT tokens و Cookies آمنة
- middleware للتحقق من الصلاحيات
- زر logout في كل صفحة أدمين
- حماية تلقائية لجميع مسارات `/admin`

## خطوات الإعداد:

### 1. تثبيت المكتبات المطلوبة:
```bash
npm install
```

أو إذا كنت تستخدم pnpm:
```bash
pnpm install
```

### 2. إضافة متغيرات البيئة (.env.local):
```
ADMIN_SECRET=your-super-secret-key-here-minimum-32-characters-change-in-production
```

**تم إضافة هذا تلقائياً** ✓

### 3. تشغيل SQL queries:
نفذ البيانات من ملف `scripts/03-admin-setup.sql`:

1. أضيف حقل SKU للمنتجات:
```sql
ALTER TABLE products ADD COLUMN sku VARCHAR(255) UNIQUE;
```

2. أنشئ جدول الأدمين:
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

3. أضيف أدمين جديد (غير كلمة المرور!):
```sql
INSERT INTO admins (email, password_hash, name)
VALUES (
  'admin@example.com',
  'e1d55707bba0a8f382a7f78a9d63f32cc4a1c7b5b4b1e4a5d3b4a5f6g7h8i9j0',
  'مسؤول'
);
```

### 4. تغيير كلمة المرور الافتراضية:

استخدم هذا السكريبت لتوليد hash للكلمة المرور:
```javascript
const crypto = require('crypto');
const password = 'your-new-password';
const hash = crypto.createHash('sha256').update(password).digest('hex');
console.log(hash);
```

ثم حدّث جدول الأدمين:
```sql
UPDATE admins SET password_hash = 'YOUR_NEW_HASH' WHERE email = 'admin@example.com';
```

## الاستخدام:

### تسجيل الدخول:
1. اذهب إلى `/admin-login`
2. أدخل البريد الإلكتروني وكلمة المرور
3. ستحصل على token وتعاد التوجيه إلى `/admin`

### إضافة رقم منتج:
1. اذهب إلى `/admin/product/new` أو عدّل منتج موجود
2. أدخل رقم المنتج في حقل "رقم المنتج (SKU)"
3. مثال: `SHIRT-001`, `SHOE-XL-BLACK`, الخ

### الظهور في WhatsApp:
عندما يرسل العميل رسالة WhatsApp، سيشمل الرقم:
```
مرحبا، أريد طلب:
اسم المنتج
رقم المنتج: SHIRT-001
السعر: 59.99 MAD
...
```

## الملفات المعدلة/الجديدة:

### الملفات الجديدة:
1. `app/admin-login/page.tsx` - صفحة تسجيل الدخول
2. `app/api/admin/login/route.ts` - API تسجيل الدخول
3. `app/api/admin/logout/route.ts` - API تسجيل الخروج
4. `components/logout-button.tsx` - زر تسجيل الخروج
5. `middleware.ts` - حماية مسارات الأدمين
6. `scripts/03-admin-setup.sql` - SQL queries للإعداد

### الملفات المعدلة:
1. `lib/types.ts` - أضيفنا حقل SKU و Admin interface
2. `components/product-form.tsx` - أضيفنا حقل SKU في النموذج
3. `components/product-detail.tsx` - عرض SKU وإرساله في WhatsApp
4. `components/admin-product-list.tsx` - عرض SKU في جدول المنتجات
5. `package.json` - أضيفنا jsonwebtoken
6. `app/admin/page.tsx` - إضافة زر logout
7. `app/admin/orders/page.tsx` - إضافة زر logout
8. `.env.local` - إضافة ADMIN_SECRET

## ملاحظات أمان:
- غير `ADMIN_SECRET` إلى قيمة طويلة وآمنة في الإنتاج
- غير كلمة المرور الافتراضية فوراً
- استخدم HTTPS فقط في الإنتاج
- حافظ على tokens آمنة في الـ localStorage

## المشاكل الشائعة:

### "Could not be parsed" error:
✅ تم الحل بإضافة `await` لـ params في صفحة المنتج

### الصور لا ترسل في WhatsApp:
✅ نحن نرسل رابط الصورة مباشرة في الرسالة - العميل يمكنه النقر عليه

### رقم المنتج لا يظهر:
تأكد من:
1. قمت بتشغيل SQL query لإضافة حقل SKU
2. قمت بـ npm install لتحديث المكتبات
3. أعد تشغيل خادم التطوير (npm run dev)
