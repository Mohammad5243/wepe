## تحديث الصور الفوتوغرافية الحقيقية

بعد رفع ملفات المشروع إلى GitHub وفتح Codespaces شغّل الأمر `bash scripts/install-and-publish.sh` لتحميل الصور الفوتوغرافية الاثنتي عشرة وتثبيتها محليًا ثم فحص البناء ورفع التعديلات. إذا فشل أي تنزيل، راجع روابط المصادر في `PHOTO-CREDITS.md` أو أعد تشغيل الأمر. لا تعتبر النشر مكتملًا إلا بعد ظهور حالة Live في Render.

# دليل رفع مشروع Saffron & Sage على GitHub وRender

## بيانات المشروع
- الفكرة: موقع استكشاف وصفات غذائية بالإنجليزية
- اسم مستودع GitHub: `saffron-sage-recipe-discovery`
- اسم خدمة Render: `saffron-sage-recipe-discovery`
- حسابات GitHub: حساب مستقل لكل طالب من الطلاب الثلاثة
- المستودعات: مستودع عام واحد مشترك للفريق

## الطلاب
- Khalid Naji — 2233304
- Abd Alrahman Kayed — 2435850
- Mohammed Alshafee — 2439298

## 1 إنشاء مستودع GitHub
1. افتح https://github.com/new وسجل الدخول من حساب الطالب الذي سينشئ المستودع
2. اكتب اسم المستودع `saffron-sage-recipe-discovery`
3. انسخ الوصف الإنجليزي من `REPOSITORY_INFO.txt`
4. اختر Public ولا تنشئ README جديدًا لأن المشروع يحتوي بالفعل على README
5. اضغط Create repository

## 2 رفع الملفات
1. ارفع الملف `SAFFRON_SAGE_GitHub_Ready.zip` نفسه إلى المستودع من صفحة GitHub عبر `uploading an existing file` ثم اضغط Commit changes حتى يصبح المستودع غير فارغ
2. افتح `Code → Codespaces → Create codespace on main` داخل المستودع الجديد
3. داخل Terminal نفّذ الأوامر التالية لاستخراج الملفات في جذر المستودع وإزالة ZIP ثم فحص المشروع ورفعه

```bash
unzip -oq SAFFRON_SAGE_GitHub_Ready.zip
rm -f SAFFRON_SAGE_GitHub_Ready.zip
bash scripts/publish-to-github.sh
```

> يجب أن تكون في المجلد الجذر للمستودع الذي يحتوي على `.git`. لا تعِد تشغيل الكود قبل رفع ملف ZIP إلى المكان الصحيح.

## 3 مساهمات الطلاب
1. افتح المستودع في GitHub واختر Settings ثم Collaborators ثم Add people
2. أضف حسابي الطالبين الآخرين
3. كل طالب يجب أن يجري تعديلات حقيقية ويرفع Commit مستقلًا بحسابه
4. راجع سجل Commits للتأكد من مساهمات الفريق جميعًا

## 4 نشر الموقع على Render
1. ادخل إلى https://dashboard.render.com
2. اختر New ثم Static Site
3. اربط GitHub بمستودع `saffron-sage-recipe-discovery`
4. أدخل الإعدادات التالية

| الحقل | القيمة |
|---|---|
| Name | `saffron-sage-recipe-discovery` |
| Branch | `main` |
| Root Directory | فارغ |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |
| Environment Variables | لا حاجة لها في هذه المرحلة |

5. اضغط Deploy Static Site وانتظر ظهور Deploy succeeded ثم Live
6. ضمن Redirects/Rewrites أضف Rewrite من `/*` إلى `/index.html`
7. افتح الرابط الفعلي من Render واختبر صفحات الموقع والتصفية والترتيب على الهاتف

## 5 ملف Moodle
1. افتح `submission-links.txt`
2. أدخل رابط GitHub الفعلي وCommit SHA النهائي ورابط Render الفعلي
3. جهز ZIP من نفس نسخة الأكواد على GitHub دون node_modules أو dist أو .env
4. سلّم ZIP وsubmission-links.txt وREADME.md وAI-USE.md حسب تعليمات المادة
5. التقرير في docs مرفق كمرجع إضافي لا يغني عن تسليم الأكواد والروابط

**مهم:** لا تُكتب روابط أو نتائج نشر غير حقيقية ولا تُنسب مساهمات لطالب قبل تنفيذها فعليًا.
