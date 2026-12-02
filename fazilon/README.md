# fazilon.uz — sayt

Korporativ sovgʻalar va suvenirlar uchun lead yigʻuvchi sayt. Uch tilda ishlaydi: oʻzbek (lotin), oʻzbek (kirill) va rus.
Arizalar Telegram orqali admin lichkasiga keladi.

## Tuzilma

| Fayl                                 | Nima uchun                                                                             |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| `config.js`                          | **Asosiy sozlamalar**: Pixel ID, kontaktlar, mahsulotlar, galereya, fikrlar, hamkorlar |
| `i18n.js`                            | Barcha matnlar (`uz` va `ru`). Kirillcha matn lotinchadan avtomatik yasaladi           |
| `index.html`, `styles.css`, `app.js` | Sahifa, dizayn va mantiq                                                               |
| `analytics.js`                       | Meta Pixel, GA4 va Yandex Metrika                                                      |
| `api/lead.js`                        | Arizani Telegramga yuboradigan server funksiyasi (Vercel)                              |
| `assets/`                            | Logotip, rasmlar va videolar                                                           |

## 1. Telegram bot (arizalar uchun)

1. Telegramda **@BotFather** → `/newbot` → nom bering (masalan, `Fazilon Arizalar`). Bot **token** beradi.
2. Admin oʻz akkauntidan yangi botga kirib, **/start** ni bosadi. Busiz bot adminga yoza olmaydi.
3. Admin **@userinfobot** ga yozib, oʻz **chat ID** raqamini oladi (masalan, `123456789`).
   Bir nechta admin boʻlsa, har biri 2–3-qadamlarni bajaradi, IDlar vergul bilan yoziladi: `111,222`.

## 2. Vercelga joylash

1. https://vercel.com ga GitHub orqali kiring → **Add New → Project** → shu repozitoriyni tanlang.
2. **Root Directory** maydoniga `fazilon` deb yozing. Bu muhim, chunki repoda boshqa loyiha ham bor.
3. **Environment Variables** boʻlimiga qoʻshing:
   - `TELEGRAM_BOT_TOKEN` = BotFather bergan token
   - `TELEGRAM_CHAT_ID` = admin chat ID
4. **Deploy** tugmasini bosing. Sayt `xxx.vercel.app` manzilida ochiladi, formani sinab koʻring.

> Token faqat Vercelda saqlanadi va sayt kodiga yozilmaydi, shuning uchun uni hech kim koʻra olmaydi.

## 3. Domen: fazilon.uz

1. Vercel → Project → **Settings → Domains** → `fazilon.uz` va `www.fazilon.uz` ni qoʻshing.
2. Domen registratori panelida (ahost, webhost.uz, cctld.uz va h.k.) **DNS yozuvlari**ni qoʻying:

   | Turi    | Nom (host) | Qiymat                 |
   | ------- | ---------- | ---------------------- |
   | `A`     | `@`        | `76.76.21.21`          |
   | `CNAME` | `www`      | `cname.vercel-dns.com` |

   Vercel sizga boshqa qiymat koʻrsatsa, oʻshani yozing. Eski `A` yoki `CNAME` yozuvlarini oʻchiring.

3. DNS 15 daqiqadan bir necha soatgacha yangilanadi. SSL (https) avtomatik yoqiladi.
   `www.fazilon.uz` avtomatik ravishda `fazilon.uz` ga yoʻnaltiriladi.

## 4. Meta Pixel (Facebook/Instagram reklama)

1. https://business.facebook.com/events_manager → **Connect data sources → Web** → Pixel yarating.
2. Pixel ID'ni (15–16 xonali raqam) `config.js` dagi `metaPixelId` ga yozing:
   ```text
   metaPixelId: '1234567890123456',
   ```
3. Kuzatiladigan hodisalar:
   - `PageView` — har bir tashrif;
   - `Lead` — ariza muvaffaqiyatli yuborilganda (reklamani shu hodisaga optimallashtiring);
   - `Contact` — telefon, Telegram yoki Instagram tugmasi bosilganda;
   - `ViewContent` — mahsulot kartasidagi “Narxini bilish” bosilganda.
4. Tekshirish uchun Chrome'ga **Meta Pixel Helper** kengaytmasini oʻrnating.

Google Analytics va Yandex Metrika uchun ham IDni `config.js` ga yozish kifoya.

## 5. Kontentni yangilash

**Mahsulot rasmi.** Rasmni `assets/products/` papkasiga qoʻying (masalan, `krujka.jpg`) va `config.js` dagi kerakli mahsulotga yozing:

```text
{ cat: 'drinkware', icon: 'mug', uz: 'Krujkalar', ru: 'Кружки', img: 'assets/products/krujka.jpg' },
```

**Portfolio (rasm va video).** Fayllarni `assets/gallery/` papkasiga qoʻying va `gallery` roʻyxatiga qoʻshing:

```text
{ type: 'image', src: 'assets/gallery/1.jpg', uz: 'Futbolkalarga logotip', ru: 'Логотип на футболках' },
{ type: 'video', src: 'assets/gallery/1.mp4', poster: 'assets/gallery/1.jpg', uz: 'Ishlab chiqarish', ru: 'Производство' },
```

Video uchun 15 MB dan kichik `.mp4` fayl tavsiya qilinadi. Kattaroq videoni YouTube yoki Instagram'ga joylagan maʼqul.

**Fikrlar.** Faqat haqiqiy mijozlarning ruxsati bilan qoʻshing (`testimonials`). **Hamkorlar logotiplari** esa `partners` roʻyxatiga yoziladi.

## Lokal koʻrish

```bash
cd fazilon && python3 -m http.server 8080   # http://localhost:8080
```

Forma faqat Vercelda (yoki `vercel dev` bilan) ishlaydi.
