# Menna's 23rd Birthday Surprise 🎂

موقع عيد ميلاد تفاعلي لمنّة: هدية، عدّ تنازلي، صوت احتفال، بالونات، كونفيتي، صور وذكريات، شموع ورسالة أخيرة.

## 1) ضعي الصور

افتحي مجلد `public/images` وضعي الصور بالأسماء الموجودة في ملف `README.txt` داخله.

## 2) ارفعي المشروع على GitHub

افتحي Terminal داخل مجلد المشروع، ثم نفّذي:

```bash
git init
git add .
git commit -m "Menna birthday surprise"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

استبدلي `YOUR-USERNAME` باسم حسابك و`YOUR-REPOSITORY` باسم الريبو.

## 3) فعّلي GitHub Pages مرة واحدة

من صفحة الريبو: `Settings` → `Pages` → عند `Source` اختاري **GitHub Actions**.

بعد اكتمال الـAction سيصبح الرابط:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

## تشغيله على جهازك (اختياري)

```bash
npm install
npm run dev
```

ثم افتحي `http://localhost:3000`.
