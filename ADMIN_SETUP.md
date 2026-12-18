# RentCar House: akkaunt, bron va admin sozlamasi

Mijozlar email va parol bilan akkaunt ochadi. Saytdagi bron uchun tizimga kirish shart; akkauntsiz mijoz Telegram orqali bog‘lana oladi. Bronlar Supabase bazasiga yoziladi va admin `/admin` sahifasida ko‘radi.

## 1. Supabase sozlamasi

1. Supabase loyihasini yarating yoki mavjud loyihani tanlang.
2. SQL Editor’da [`supabase/schema.sql`](supabase/schema.sql) mazmunini bir marta ishga tushiring.
3. Project Settings’dan `Project URL`, `Secret key` (`sb_secret_...`) va `Publishable key` (`sb_publishable_...`) ni oling. Eski loyiha bo‘lsa, `anon` public key ham ishlaydi.
4. Authentication → URL Configuration ichida Site URL’ni `https://rentcarhouse.vercel.app` qiling va Redirect URLs ro‘yxatiga `https://rentcarhouse.vercel.app` qo‘shing.
5. Authentication → Sign In / Providers’da Email provider yoqilganini tekshiring. Email tasdiqlash yoqilgan bo‘lsa, mijoz tasdiqlash havolasini bosgandan keyin akkauntga kira oladi.
6. Ommaviy ro‘yxatdan o‘tish va parol tiklash xatlari uchun Authentication → Emails/SMTP Settings’da Custom SMTP’ni sozlang. Gmail uchun 2-Step Verification yoqib, Google App Password yarating. SMTP host `smtp.gmail.com`, port `465` (SSL) yoki `587` (TLS), username va sender email — Gmail manzilingiz, password — App Password, sender name — `RentCar House`. Oddiy Gmail parolini ishlatmang va App Password’ni chatga yoki GitHub’ga joylamang. Supabase’ning standart email yuborishi faqat loyiha a’zolari manzillariga cheklangan.

`Secret key` faqat server uchun. `Publishable key` (yoki eski `anon` key) brauzerda ishlatiladi; u bilan bron jadvaliga to‘g‘ridan-to‘g‘ri kirish berilmagan. Bron API mijozning Supabase Auth sessiyasini serverda tekshiradi va ma’lumotni server secret key bilan yozadi.

## 2. Vercel environment variables

Vercel Project → Settings → Environment Variables bo‘limida Production muhitiga quyidagi qiymatlarni qo‘shing. Preview’da ham sinamoqchi bo‘lsangiz, o‘sha muhitga ham kiriting. Keyin qayta deploy qiling.

- `ADMIN_PASSWORD` — `/admin` uchun o‘zingiz tanlagan maxfiy parol.
- `ADMIN_SESSION_SECRET` — kamida 32 belgili tasodifiy kalit.
- `SUPABASE_URL` — Supabase Project URL.
- `SUPABASE_SECRET_KEY` — Supabase Secret key (`sb_secret_...`).
- `SUPABASE_PUBLISHABLE_KEY` — Supabase Publishable key (`sb_publishable_...`); eski loyihada `SUPABASE_ANON_KEY` ishlatishingiz mumkin.

Sessiya kalitini o‘z kompyuteringizda Node.js bilan yarating:

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Maxfiy kalit va admin parolini chatga, HTML’ga yoki GitHub’ga yubormang. Ularni faqat Vercel environment variables ichiga kiriting. Admin manzili: `https://rentcarhouse.vercel.app/admin`.

## 3. Netlify

Site configuration → Environment variables bo‘limiga yuqoridagi besh qiymatni qo‘shib, qayta deploy qiling. `netlify.toml` funksiyalar papkasini, `_redirects` esa `/admin` va API manzillarini sozlaydi.

## Ishlash tartibi

- Email/parol bilan ro‘yxatdan o‘tish, kirish, chiqish va parolni tiklash Supabase Auth orqali bajariladi.
- Saytdan bron yuborish uchun haqiqiy mijoz sessiyasi talab qilinadi; Telegram orqali akkauntsiz murojaat qilish mumkin.
- Bronlar admin panelda boshqa qurilmalardan ham ko‘rinadi; admin holatini o‘zgartirishi yoki o‘chirishi mumkin.
- Mijoz profilida hozircha email ko‘rsatiladi. Qo‘shimcha profil ma’lumotlarini keyin belgilash mumkin.
- Avtomobillar narxi va faolligi hozircha har bir brauzerning `localStorage` xotirasida alohida saqlanadi.
