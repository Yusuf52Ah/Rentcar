# RentCar House: bronlar va admin sozlamasi

Bron saytning o‘zida yuboriladi va Supabase bazasiga yoziladi. Admin bronlarni `/admin` sahifasida ko‘radi. Admin paroli serverless funksiya tomonidan tekshiriladi; kodda saqlanmaydi. Admin paroli sozlanmaganida panel yopiq qoladi. Baza sozlanmaganida bron saqlanmaydi va admin panelda sozlama xabari chiqadi.

## 1. Supabase bazasi

1. Supabase loyihasini yarating.
2. Supabase SQL Editor ichida [`supabase/schema.sql`](supabase/schema.sql) mazmunini ishga tushiring.
3. Project URL va server uchun Secret key (`sb_secret_...`) ni oling.
4. Secret keyni faqat hosting sozlamalaridagi environment variables bo‘limiga kiriting. Uni HTML faylga yoki Git’ga qo‘shmang.

Bron jadvalida RLS yoqilgan. Brauzerga secret key berilmaydi; Supabase bilan aloqa faqat server funksiyasi orqali o‘tadi.

## 2. Vercel

Project → Settings → Environment Variables bo‘limida Production va ishlatiladigan Preview muhitlari uchun quyidagilarni qo‘shib, qayta deploy qiling:

- `ADMIN_PASSWORD` — uzun, boshqalarda ishlatilmaydigan maxfiy parol.
- `ADMIN_SESSION_SECRET` — 32 yoki undan ko‘p belgili tasodifiy kalit.
- `SUPABASE_URL` — Supabase loyiha URL manzili.
- `SUPABASE_SECRET_KEY` — `sb_secret_...` maxfiy kaliti.

Sessiya kalitini o‘z kompyuteringizda yaratish uchun Node.js bilan:

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Deploy’dan so‘ng `https://SAYTINGIZ/admin` manzilini oching. Muvaffaqiyatli kirgandan keyin sessiya 12 soat amal qiladi.

## 3. Netlify

Site configuration → Environment variables bo‘limida yuqoridagi to‘rtta qiymatni qo‘shib, qayta deploy qiling. `netlify.toml` funksiyalar papkasini, `_redirects` esa `/admin` va API manzillarini sozlaydi.

## Ishlash tartibi

- Bron formasi Supabase bazasiga yozadi; bron admin panelda boshqa qurilmalardan ham ko‘rinadi.
- Admin bronlarni ko‘radi, holatini o‘zgartiradi yoki o‘chiradi.
- Avtomobillar narxi va faolligi hozircha har bir brauzerning `localStorage` xotirasida alohida saqlanadi.
- Supabase secret keyni brauzerga yoki source control’ga hech qachon qo‘ymang.
