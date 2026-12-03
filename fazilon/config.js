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
    phone: '+998770904747',
    phoneDisplay: '+998 77 090 47 47',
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

  // --- Mahsulotlar katalogi -------------------------------------------------
  // cat: clothes | drinkware | office | tech | bags | sets
  // img: 'assets/products/fayl.jpg' qo'shsangiz rasm chiqadi, bo'lmasa ikonka ko'rinadi.
  products: [
    {
      cat: 'clothes',
      icon: 'tshirt',
      uz: 'Futbolka va polo',
      ru: 'Футболки и поло',
      img: '',
    },
    {
      cat: 'clothes',
      icon: 'hoodie',
      uz: 'Xudi va svitshot',
      ru: 'Худи и свитшоты',
      img: '',
    },
    {
      cat: 'clothes',
      icon: 'cap',
      uz: 'Kepka va beysbolka',
      ru: 'Кепки и бейсболки',
      img: '',
    },
    { cat: 'drinkware', icon: 'mug', uz: 'Krujkalar', ru: 'Кружки', img: '' },
    {
      cat: 'drinkware',
      icon: 'bottle',
      uz: 'Termos va termokrujka',
      ru: 'Термосы и термокружки',
      img: '',
    },
    {
      cat: 'drinkware',
      icon: 'bottle',
      uz: 'Suv uchun butilkalar',
      ru: 'Бутылки для воды',
      img: '',
    },
    {
      cat: 'office',
      icon: 'notebook',
      uz: 'Kundalik va bloknotlar',
      ru: 'Ежедневники и блокноты',
      img: '',
    },
    { cat: 'office', icon: 'pen', uz: 'Ruchkalar', ru: 'Ручки', img: '' },
    {
      cat: 'office',
      icon: 'calendar',
      uz: 'Kalendarlar',
      ru: 'Календари',
      img: '',
    },
    {
      cat: 'tech',
      icon: 'battery',
      uz: 'Powerbanklar',
      ru: 'Пауэрбанки',
      img: '',
    },
    { cat: 'tech', icon: 'usb', uz: 'Fleshkalar', ru: 'Флешки', img: '' },
    {
      cat: 'tech',
      icon: 'key',
      uz: 'Brelok va bejlar',
      ru: 'Брелоки и бейджи',
      img: '',
    },
    {
      cat: 'bags',
      icon: 'bag',
      uz: 'Shopper sumkalar',
      ru: 'Шопперы',
      img: '',
    },
    { cat: 'bags', icon: 'backpack', uz: 'Ryukzaklar', ru: 'Рюкзаки', img: '' },
    { cat: 'bags', icon: 'umbrella', uz: 'Soyabonlar', ru: 'Зонты', img: '' },
    {
      cat: 'sets',
      icon: 'gift',
      uz: 'Welcome pack (yangi xodimlar uchun)',
      ru: 'Welcome pack для новых сотрудников',
      img: '',
    },
    {
      cat: 'sets',
      icon: 'gift',
      uz: 'Bayram sovgʻa toʻplamlari',
      ru: 'Праздничные подарочные наборы',
      img: '',
    },
    {
      cat: 'sets',
      icon: 'box',
      uz: 'Brendlangan qadoq va qutilar',
      ru: 'Брендированная упаковка и коробки',
      img: '',
    },
  ],

  // --- Portfolio: rasm va videolar ------------------------------------------
  // type: 'image' | 'video'. src: 'assets/gallery/1.jpg' yoki 'assets/gallery/1.mp4'.
  // Videoda poster (muqova rasm) ham berish mumkin.
  gallery: [
    // { type: 'image', src: 'assets/gallery/1.jpg', uz: 'Futbolkalarga logotip', ru: 'Логотип на футболках' },
    // { type: 'video', src: 'assets/gallery/1.mp4', poster: 'assets/gallery/1.jpg', uz: 'Ishlab chiqarish', ru: 'Производство' },
  ],

  // --- Mijoz va hamkorlar fikrlari ------------------------------------------
  // Faqat haqiqiy fikrlarni qo'shing. video: 'assets/reviews/1.mp4' (ixtiyoriy).
  testimonials: [
    // { name: 'Ism Familiya', company: 'Kompaniya nomi', uz: 'Fikr matni', ru: 'Текст отзыва', photo: '', video: '' },
  ],

  // --- Hamkorlar logotiplari ------------------------------------------------
  // { name: 'Kompaniya', logo: 'assets/partners/kompaniya.png' }
  partners: [],
};
