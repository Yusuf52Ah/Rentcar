# RentCar House: bronlar va admin panel

Mijozlar akkaunt ochmasdan saytda bron so'rovi yuborishi mumkin. So'rov Supabase bazasida saqlanadi va `/admin` panelida ko'rinadi. Admin avtomobillarni, rasmlarini va narxlarini boshqaradi.

## 1. Supabase sozlamasi

1. Supabase loyihangizda **SQL Editor** ni oching.
2. [`supabase/schema.sql`](supabase/schema.sql) faylining to'liq mazmunini SQL Editor'ga joylab, ishga tushiring. Bu `cars` jadvalini, boshlang'ich avtoparkni va ommaviy ko'riladigan `rentcar-cars` rasm bucketini yaratadi. Oldin ishlatgan bo'lsangiz ham yangilangan faylni qayta ishga tushiring.
3. Project Settings'dan Project URL va Secret API key (`sb_secret_...`) ni toping. Yangi Supabase Secret key yoki eski service_role key ishlaydi.

## 2. Vercel sozlamasi

Vercel'da loyiha > **Settings > Environment Variables** bo'limida Production muhitiga quyidagilarni kiriting, so'ng Production deployment'ni qayta deploy qiling:

- `ADMIN_PASSWORD` > `/admin` uchun maxfiy parol.
- `ADMIN_SESSION_SECRET` > kamida 32 belgili tasodifiy qiymat.
- `SUPABASE_URL` > Supabase Project URL.
- `SUPABASE_SECRET_KEY` > Supabase Secret key (`sb_secret_...`) yoki service_role key.

Sessiya kalitini kompyuteringizda Node.js orqali yaratish mumkin:

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Secret key va admin parolini sayt kodiga yoki GitHub'ga yozmang. Ularni faqat Vercel Environment Variables'da saqlang.

## Ishlatish

- Admin manzili: `https://rentcarhouse.vercel.app/admin`.
- Admin paroli bilan kirgach, **Avtomobillar** bo'limida model, yil, narx va toifani kiriting. Rasmni JPG/PNG/WebP fayldan yuklang yoki HTTPS rasm havolasini kiriting.
- Avtomobillar, narxlari va rasmlari Supabase'da saqlanadi; saytdagi barcha mijozlarda bir xil avtopark ko'rinadi.
- Mijozlar katalogdan mashina tanlab, ism va telefon bilan bron yuboradi. Bronlar **Bronlar** bo'limida paydo bo'ladi.
- Admin sessiyasi 12 soatda tugaydi; qayta kirish uchun admin parolini ishlating.

Netlify'ga joylansa, shu environment variable'larni Site configuration > Environment variables ichiga qo'shing. `netlify.toml` va `_redirects` API manzillarini sozlaydi.
