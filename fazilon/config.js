/*
 * FAZILON.UZ — SAYT SOZLAMALARI
 * Bu fayldagi qiymatlarni o'zgartirish orqali saytni kod yozmasdan yangilash mumkin.
 * Matnlar: uz = o'zbek (lotin), ru = rus. Kirill yozuvi lotinchadan avtomatik yasaladi.
 */
window.FAZILON = {
  // --- Analitika -----------------------------------------------------------
  // Meta (Facebook/Instagram) Pixel ID — Events Manager'dan oling. Bo'sh bo'lsa pixel yuklanmaydi.
  metaPixelId: '',
  // Google Analytics 4 (ixtiyoriy), masalan 'G-XXXXXXXXXX'
  ga4Id: '',
  // Yandex Metrika (ixtiyoriy), masalan 12345678
  yandexMetrikaId: '',

  // --- Aloqa ---------------------------------------------------------------
  contacts: {
    phone: '+998555124747',
    phoneDisplay: '+998 55 512 47 47',
    // Telegram kanal (Aloqa bo'limidagi havola)
    telegram: 'https://t.me/fazilonuz',
    // "Telegramda yozish" tugmalari ochadigan admin lichkasi, masalan 'https://t.me/admin_username'
    telegramAdmin: 'https://t.me/fazilonmenenjer1',
    instagram: 'https://www.instagram.com/fazilon_uz/',
    address: {
      uz: 'Toshkent shahri, Chilonzor tumani, 1-kvartal (Novza metrosi)',
      ru: 'г. Ташкент, Чиланзарский район, 1-квартал (метро Новза)',
    },
    mapQuery: 'Tashkent, Chilonzor, Novza metro',
  },

  // --- Bosh oynada aylanib turadigan ishlar ---------------------------------
  // Bo'sh bo'lsa, katalogdagi mahsulot rasmlari aylanadi.
  heroSlides: [
    {
      img: 'assets/hero/pcg-kitoblar.jpg',
      uz: 'PCG — brendlangan qoʻllanmalar',
      ru: 'PCG — брендированные пособия',
    },
    {
      img: 'assets/hero/pcg-ruchkalar.jpg',
      uz: 'PCG — logotipli ruchkalar',
      ru: 'PCG — ручки с логотипом',
    },
    {
      img: 'assets/hero/pcg-tablichkalar.jpg',
      uz: 'PCG — akril tablichkalar',
      ru: 'PCG — акриловые таблички',
    },
    {
      img: 'assets/hero/pcg-soat.jpg',
      uz: 'PCG — devor soati',
      ru: 'PCG — настенные часы',
    },
    {
      img: 'assets/products/kalendar.jpg',
      uz: 'Premo Energy Group — stol kalendarlari',
      ru: 'Premo Energy Group — настольные календари',
    },
    {
      img: 'assets/gallery/kalendarlar.jpg',
      uz: 'Premo Energy Group — kalendarlar toʻplami',
      ru: 'Premo Energy Group — партия календарей',
    },
    {
      img: 'assets/products/banner.jpg',
      uz: 'Art Deco — tadbir uchun press-wall',
      ru: 'Art Deco — пресс-волл для мероприятия',
    },
  ],

  // --- Mahsulotlar katalogi -------------------------------------------------
  // cat: clothes | sets | office | print
  // img: 'assets/products/fayl.jpg' qo'shsangiz rasm chiqadi, bo'lmasa ikonka ko'rinadi.
  products: [
    {
      cat: 'clothes',
      icon: 'tshirt',
      uz: 'Futbolka va polo',
      ru: 'Футболки и поло',
      img: 'assets/products/futbolka.jpg',
    },
    {
      cat: 'clothes',
      icon: 'hoodie',
      uz: 'Xudi',
      ru: 'Худи',
      img: 'assets/products/xudi.jpg',
    },
    {
      cat: 'clothes',
      icon: 'hoodie',
      uz: 'Svitshot',
      ru: 'Свитшоты',
      img: 'assets/products/svitshot.jpg',
    },
    {
      cat: 'clothes',
      icon: 'cap',
      uz: 'Kepka va beysbolka',
      ru: 'Кепки и бейсболки',
      img: 'assets/products/kepka.jpg',
    },
    {
      cat: 'clothes',
      icon: 'tshirt',
      uz: 'Nimcha (jilet)',
      ru: 'Жилеты',
      img: 'assets/products/nimcha.jpg',
    },
    {
      cat: 'clothes',
      icon: 'hoodie',
      uz: 'Maxsus ish kiyimi (spetsovka)',
      ru: 'Спецодежда',
      img: 'assets/products/spetsovka.jpg',
    },
    {
      cat: 'sets',
      icon: 'gift',
      uz: 'Korporativ sovgʻa toʻplamlari',
      ru: 'Корпоративные подарочные наборы',
      img: 'assets/products/sovga-toplami.jpg',
    },
    {
      cat: 'sets',
      icon: 'gift',
      uz: 'Kubok va mukofotlar',
      ru: 'Кубки и награды',
      img: 'assets/products/kubok.jpg',
    },
    {
      cat: 'sets',
      icon: 'bottle',
      uz: 'Termos va termokrujka',
      ru: 'Термосы и термокружки',
      img: 'assets/products/termos.jpg',
    },
    {
      cat: 'sets',
      icon: 'key',
      uz: 'Breloklar',
      ru: 'Брелоки',
      img: 'assets/products/brelok.jpg',
    },
    {
      cat: 'sets',
      icon: 'gift',
      uz: 'Yoʻl yostigʻi (boʻyin uchun)',
      ru: 'Дорожные подушки для шеи',
      img: 'assets/products/yol-yostigi.jpg',
    },
    {
      cat: 'sets',
      icon: 'backpack',
      uz: 'Ryukzaklar',
      ru: 'Рюкзаки',
      img: 'assets/products/ryukzak.jpg',
    },
    {
      cat: 'sets',
      icon: 'battery',
      uz: 'Telefon tutqichlari (podstavka)',
      ru: 'Подставки для телефона',
      img: 'assets/products/telefon-tutqich.jpg',
    },
    {
      cat: 'sets',
      icon: 'box',
      uz: 'Avtomobil raqam ramkalari',
      ru: 'Рамки для автономеров',
      img: 'assets/products/raqam-ramka.jpg',
    },
    {
      cat: 'office',
      icon: 'notebook',
      uz: 'Kundalik va bloknotlar',
      ru: 'Ежедневники и блокноты',
      img: 'assets/products/bloknot.jpg',
    },
    {
      cat: 'office',
      icon: 'pen',
      uz: 'Ruchkalar',
      ru: 'Ручки',
      img: 'assets/products/ruchka.jpg',
    },
    {
      cat: 'office',
      icon: 'calendar',
      uz: 'Devor soatlari',
      ru: 'Настенные часы',
      img: 'assets/products/soat.jpg',
    },
    {
      cat: 'office',
      icon: 'calendar',
      uz: 'Stol kalendarlari',
      ru: 'Настольные календари',
      img: 'assets/products/kalendar.jpg',
    },
    {
      cat: 'office',
      icon: 'gift',
      uz: 'Stol bayroqchalari',
      ru: 'Настольные флажки',
      img: 'assets/products/stol-bayrogi.jpg',
    },
    {
      cat: 'print',
      icon: 'notebook',
      uz: 'Vizitkalar',
      ru: 'Визитки',
      img: 'assets/products/vizitka.jpg',
    },
    {
      cat: 'print',
      icon: 'notebook',
      uz: 'Spiralli bloknotlar',
      ru: 'Блокноты на пружине',
      img: 'assets/products/spiral-bloknot.jpg',
    },
    {
      cat: 'print',
      icon: 'box',
      uz: 'Banner va press-wall',
      ru: 'Баннеры и пресс-воллы',
      img: 'assets/products/banner.jpg',
    },
    {
      cat: 'print',
      icon: 'bag',
      uz: 'Brendlangan paketlar',
      ru: 'Брендированные пакеты',
      img: 'assets/products/paket.jpg',
    },
  ],

  // --- Portfolio: rasm va videolar ------------------------------------------
  // type: 'image' | 'video'. src: 'assets/gallery/1.jpg' yoki 'assets/gallery/1.mp4'.
  // Videoda poster (muqova rasm) ham berish mumkin.
  gallery: [
    {
      type: 'video',
      src: 'assets/gallery/kuboklar.mp4',
      poster: 'assets/gallery/kuboklar.jpg',
      uz: 'Kristall kuboklar va mukofotlar — tayyor buyurtma',
      ru: 'Хрустальные кубки и награды — готовый заказ',
    },
    {
      type: 'video',
      src: 'assets/gallery/kalendarlar.mp4',
      poster: 'assets/gallery/kalendarlar.jpg',
      uz: 'Brendlangan stol kalendarlari',
      ru: 'Брендированные настольные календари',
    },
    {
      type: 'video',
      src: 'assets/gallery/menyu-papkalar.mp4',
      poster: 'assets/gallery/menyu-papkalar.jpg',
      uz: 'Restoran uchun menyu va hisob papkalari',
      ru: 'Меню и счёт-папки для ресторана',
    },
    {
      type: 'video',
      src: 'assets/gallery/soyabon-termos.mp4',
      poster: 'assets/gallery/soyabon-termos.jpg',
      uz: 'Sovgʻa toʻplami: soyabon va termos',
      ru: 'Подарочный набор: зонт и термос',
    },
    {
      type: 'video',
      src: 'assets/gallery/klaviatura-toplam.mp4',
      poster: 'assets/gallery/klaviatura-toplam.jpg',
      uz: 'Sovgʻa toʻplami: klaviatura, sichqoncha va fleshka',
      ru: 'Подарочный набор: клавиатура, мышь и флешка',
    },
    // { type: 'image', src: 'assets/gallery/1.jpg', uz: 'Futbolkalarga logotip', ru: 'Логотип на футболках' },
  ],

  // --- Instagram reels (portfolio ostida chiqadi) ----------------------------
  // Reel havolasidagi kod: instagram.com/reel/<KOD>/
  instagramReels: [
    'DgQDMrZuAJY',
    'DgIXWM3OprE',
    'Df__OpbO4yz',
    'DfzkWIex4wl',
    'Dfjf1e3Ocw7',
    'DfaHzAlO7_C',
    'DfPX0Wquk7E',
    'DdlccJMOpTo',
    'DZ2HKsvOlZq',
  ],

  // --- Mijoz va hamkorlar fikrlari ------------------------------------------
  // Faqat haqiqiy fikrlarni qo'shing. video: 'assets/reviews/1.mp4' (ixtiyoriy).
  testimonials: [
    {
      name: 'Mijozimiz',
      company: '',
      uz: '',
      ru: '',
      video: 'assets/reviews/mijoz-1.mp4',
      poster: 'assets/reviews/mijoz-1.jpg',
    },
    // { name: 'Ism Familiya', company: 'Kompaniya nomi', uz: 'Fikr matni', ru: 'Текст отзыва', photo: '', video: '' },
  ],

  // --- Hamkorlar logotiplari ------------------------------------------------
  // { name: 'Kompaniya', logo: 'assets/partners/kompaniya.png' }
  partners: [],
};
