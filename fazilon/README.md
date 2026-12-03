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
| `functions/api/lead.js`              | Arizani Telegramga yuboradigan server funksiyasi (Cloudflare Pages Functions)          |
| `assets/`                            | Logotip, rasmlar va videolar                                                           |

## 1. Telegram bot (arizalar uchun)

1. Telegramda **@BotFather** → `/newbot` → nom bering (masalan, `Fazilon Arizalar`). Bot **token** beradi.
2. Admin oʻz akkauntidan yangi botga kirib, **/start** ni bosadi. Busiz bot adminga yoza olmaydi.
3. Admin **@userinfobot** ga yozib, oʻz **chat ID** raqamini oladi (masalan, `123456789`).
   Bir nechta admin boʻlsa, har biri 2–3-qadamlarni bajaradi, IDlar vergul bilan yoziladi: `111,222`.

## 2. Cloudflare Pages'ga joylash (bepul)

1. https://dash.cloudflare.com da roʻyxatdan oʻting (bepul **Free** tarif).
2. Chap menyuda **Workers & Pages** → **Create** → **Pages** → **Connect to Git** ni tanlang.
3. GitHub akkauntingizni ulang va `learn` repozitoriyini tanlang → **Begin setup**.
4. Sozlamalar:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** boʻsh qoldiring
   - **Build output directory:** `/`
   - **Root directory (advanced):** `fazilon` — bu muhim, chunki repoda boshqa loyiha ham bor.
5. **Save and Deploy** ni bosing. Sayt `fazilon-xxx.pages.dev` manzilida ochiladi.
6. Loyiha → **Settings → Variables and Secrets** (Production) boʻlimiga qoʻshing:
   - `TELEGRAM_BOT_TOKEN` — turi **Secret**, qiymati BotFather bergan token
   - `TELEGRAM_CHAT_ID` — admin chat ID
7. **Deployments** → oxirgi deploy → **Retry deployment** (oʻzgaruvchilar kuchga kirishi uchun). Formani sinab koʻring.

> Token faqat Cloudflare'da saqlanadi, sayt kodida yoʻq — uni hech kim koʻra olmaydi.

## 3. Domen: fazilon.uz

Asosiy domenni (`fazilon.uz`) Pages'ga ulash uchun domen Cloudflare DNS'ida boʻlishi kerak:

1. Cloudflare → **Add a domain** → `fazilon.uz` → **Free** tarif. Cloudflare mavjud DNS yozuvlarini oʻzi koʻchiradi.
2. Cloudflare sizga **2 ta nameserver** beradi (masalan, `xxx.ns.cloudflare.com`).
3. Domen registratori panelida (ahost, webhost.uz, cctld.uz va h.k.) domenning **NS (nameserver)**larini shu ikkitasiga almashtiring.
   Pochta (masalan, `@fazilon.uz` email) ishlatsangiz, Cloudflare'da MX yozuvlari koʻchganini tekshiring.
4. Bir necha soat ichida Cloudflare domenni **Active** qiladi.
5. Pages loyihasi → **Custom domains** → **Set up a custom domain** → `fazilon.uz`, keyin yana `www.fazilon.uz`. DNS yozuvlari va SSL avtomatik qoʻyiladi.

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

Forma faqat Cloudflare Pages'da (yoki `npx wrangler pages dev .` bilan) ishlaydi.
