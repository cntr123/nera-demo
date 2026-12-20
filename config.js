/* ==========================================================================
   SALON CONFIGURATION
   This is the only file you normally edit for a new client.

   Lines marked  ◆ REPLACE  hold fictional demo data and must be changed
   before the site goes live for a real salon.

   How text works: every visible text has three versions, side by side:
       { az: "…", ru: "…", en: "…" }
   If one is missing, the site shows the default language instead.
   {name} inside a text is replaced with the business name automatically.

   Editing tips: keep the quotes and the commas. If the page goes blank after
   an edit, press F12 in the browser and open "Console": it names the line.
   ========================================================================== */

window.SITE = {

  /* ------------------------------------------------------------------------
     1. BUSINESS
     ------------------------------------------------------------------------ */
  business: {
    name: "NÉRA Beauty Atelier",            // ◆ REPLACE  full name
    wordmark: "NÉRA",                       // ◆ REPLACE  short name, used as the logo
    logo: "",                               // Optional: "assets/images/logo.svg" replaces the text logo
    tagline: {                              // ◆ REPLACE  small line above the headline
      az: "Gözəllik studiyası, Bakı",
      ru: "Студия красоты, Баку",
      en: "Beauty studio, Baku"
    },
    description: {                          // ◆ REPLACE  shown by Google and in the browser tab
      az: "Saç, rəngləmə, manikür, qaş, makiyaj və üz qulluğu. Bakıda gözəllik studiyası.",
      ru: "Волосы, окрашивание, маникюр, брови, макияж и уход за лицом. Студия красоты в Баку.",
      en: "Hair, colour, nails, brows, makeup and skincare. A beauty studio in Baku."
    }
  },

  // true  = shows the small "demonstration" notes in the gallery and footer.
  // false = a real client's site. Set to false only after replacing everything marked ◆.
  demoMode: true,

  /* ------------------------------------------------------------------------
     2. CONTACT
     ------------------------------------------------------------------------ */
  contact: {
    // ◆ REPLACE  Digits only: country code first, no "+", no spaces. Example: "994501234567"
    // While it still contains X, WhatsApp buttons show a demo preview instead of a broken chat.
    whatsapp: "994XXXXXXXXX",

    // ◆ REPLACE  Shown on the page. Same rule: while it contains X it is not clickable.
    phone: "+994 XX XXX XX XX",

    email: "",                              // Optional. Leave "" to hide it.

    address: {                              // ◆ REPLACE  "Nümunə küçəsi" means "Example Street"
      az: "Nümunə küçəsi 12, Bakı",
      ru: "ул. Нумуне (пример), 12, Баку",
      en: "12 Numune (Example) Street, Baku"
    },
    addressNote: {                          // Optional landmark. Leave all three "" to hide it.
      az: "Giriş həyət tərəfdən, birinci mərtəbə",
      ru: "Вход со двора, первый этаж",
      en: "Entrance from the courtyard, ground floor"
    },

    // ◆ REPLACE  Google Maps > find the salon > Share > Copy link. "" hides the button.
    // The demo link opens the city of Baku only, because the address is fictional.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Baku",

    // ◆ REPLACE  Full links, e.g. "https://www.instagram.com/salon_name/".
    // Empty links are hidden on a real site; in demo mode they show a short explanation.
    social: [
      { label: "Instagram", url: "" },
      { label: "TikTok", url: "" },
      { label: "Facebook", url: "" }
    ]
  },

  /* ------------------------------------------------------------------------
     3. OPENING HOURS
     24-hour format. Use null for a day off.
     The appointment form reads these too: it refuses days off and offers
     only times when the salon is open.
     ------------------------------------------------------------------------ */
  hours: {                                  // ◆ REPLACE
    monday:    null,
    tuesday:   { open: "10:00", close: "20:00" },
    wednesday: { open: "10:00", close: "20:00" },
    thursday:  { open: "10:00", close: "20:00" },
    friday:    { open: "10:00", close: "20:00" },
    saturday:  { open: "10:00", close: "21:00" },
    sunday:    { open: "11:00", close: "18:00" }
  },
  timeZone: "Asia/Baku",
  timeSlotMinutes: 30,                      // Step between times offered in the form

  /* ------------------------------------------------------------------------
     4. LANGUAGES AND COLOURS
     ------------------------------------------------------------------------ */
  languages: ["az", "ru", "en"],            // Order of the buttons. Remove one to hide it.
  defaultLanguage: "az",

  theme: {                                  // Brand colours. Keep text dark on light, light on dark.
    ivory:  "#F7F2E9",                      // Main background
    paper:  "#FCFAF5",                      // Price list background
    cream:  "#E9DECC",                      // Appointment section background
    ink:    "#231B17",                      // Main text
    muted:  "#69594E",                      // Secondary text
    umber:  "#1F1613",                      // Dark sections
    accent: "#8C4526"                       // Buttons and links
  },

  /* ------------------------------------------------------------------------
     5. SERVICES AND PRICES
     Each service: id (unique, Latin letters), name, text, minutes, price.
     Add  from: true  when the price is a starting price ("from 80 AZN").
     To add a service: copy a { … } line, change the id, keep the comma.
     ------------------------------------------------------------------------ */
  currency: "AZN",

  services: [                               // ◆ REPLACE  all prices and durations are examples
    {
      id: "hair",
      name: { az: "Saç", ru: "Волосы", en: "Hair" },
      image: {
        files: { 560: "assets/images/hair-560.webp", 1000: "assets/images/hair-1000.webp" },
        ratio: [560, 997], position: "50% 45%",
        alt: { az: "Usta uzun şabalıdı saçı maşa ilə dalğalandırır", ru: "Мастер укладывает длинные каштановые волосы волнами", en: "Stylist curling long brown hair" }
      },
      items: [
        { id: "cut", minutes: 60, price: 45,
          name: { az: "Saç kəsimi və düzümü", ru: "Стрижка и укладка", en: "Cut and blow-dry" },
          text: { az: "Üz quruluşuna və gündəlik qulluğa uyğun forma.", ru: "Форма под черты лица и ваш привычный уход.", en: "A shape that suits your face and your mornings." } },
        { id: "styling", minutes: 45, price: 25,
          name: { az: "Saç düzümü", ru: "Укладка", en: "Blow-dry and styling" },
          text: { az: "Hamar, həcmli və ya yüngül dalğalı.", ru: "Гладкая, объёмная или с лёгкой волной.", en: "Sleek, full or softly waved." } },
        { id: "evening-hair", minutes: 75, price: 70, from: true,
          name: { az: "Axşam saç düzümü", ru: "Вечерняя причёска", en: "Evening hairstyle" },
          text: { az: "Toy, ad günü və çəkiliş üçün.", ru: "Для свадьбы, праздника или съёмки.", en: "For weddings, celebrations and photo shoots." } },
        { id: "repair", minutes: 50, price: 55,
          name: { az: "Bərpaedici saç qulluğu", ru: "Восстанавливающий уход", en: "Repair treatment" },
          text: { az: "Quru və rənglənmiş saçlar üçün.", ru: "Для сухих и окрашенных волос.", en: "For dry or coloured hair." } }
      ]
    },
    {
      id: "colour",
      name: { az: "Saç rəngləmə", ru: "Окрашивание", en: "Hair colour" },
      image: {
        files: { 700: "assets/images/colour-700.webp", 1300: "assets/images/colour-1300.webp" },
        ratio: [700, 467], position: "62% 50%",
        alt: { az: "Usta folqa üzərində saça boya çəkir", ru: "Мастер наносит краску на прядь в фольге", en: "Colourist painting a strand of hair on foil" }
      },
      items: [
        { id: "one-tone", minutes: 120, price: 80, from: true,
          name: { az: "Bir tonda rəngləmə", ru: "Окрашивание в один тон", en: "Single-tone colour" },
          text: { az: "Bütün uzunluq boyu bərabər, dərin rəng.", ru: "Ровный глубокий цвет по всей длине.", en: "Even, deep colour from root to tip." } },
        { id: "roots", minutes: 90, price: 55,
          name: { az: "Saç diblərinin rənglənməsi", ru: "Окрашивание корней", en: "Root touch-up" },
          text: { az: "Uzanan diblər əsas rəngə uyğunlaşdırılır.", ru: "Отросшие корни под основной цвет.", en: "Regrowth matched to your existing colour." } },
        { id: "balayage", minutes: 210, price: 180, from: true,
          name: { az: "Balayaj", ru: "Балаяж", en: "Balayage" },
          text: { az: "Əl ilə çəkilən yumşaq rəng keçidi.", ru: "Мягкий переход цвета, нанесённый вручную.", en: "Hand-painted colour with a soft transition." } },
        { id: "toning", minutes: 60, price: 50,
          name: { az: "Tonlama", ru: "Тонирование", en: "Toning" },
          text: { az: "Rəngi təzələyir, saça parlaqlıq verir.", ru: "Освежает оттенок и возвращает блеск.", en: "Refreshes the shade and brings back shine." } }
      ]
    },
    {
      id: "nails",
      name: { az: "Manikür və pedikür", ru: "Маникюр и педикюр", en: "Manicure and pedicure" },
      image: {
        files: { 560: "assets/images/nails-560.webp", 1000: "assets/images/nails-1000.webp" },
        ratio: [560, 995], position: "50% 62%",
        alt: { az: "Manikür ustası dırnağa açıq rəngli lak çəkir", ru: "Мастер маникюра наносит светлый лак", en: "Nail technician applying pale polish" }
      },
      items: [
        { id: "manicure", minutes: 45, price: 20,
          name: { az: "Klassik manikür", ru: "Классический маникюр", en: "Classic manicure" },
          text: { az: "Forma, kutikula qulluğu və nəmləndirmə.", ru: "Форма, уход за кутикулой и увлажнение.", en: "Shaping, cuticle care and moisture." } },
        { id: "gel-manicure", minutes: 90, price: 35,
          name: { az: "Gel-laklı manikür", ru: "Маникюр с гель-лаком", en: "Gel polish manicure" },
          text: { az: "Köhnə örtüyün çıxarılması qiymətə daxildir.", ru: "Снятие старого покрытия входит в цену.", en: "Removal of old polish is included." } },
        { id: "pedicure", minutes: 60, price: 35,
          name: { az: "Pedikür", ru: "Педикюр", en: "Pedicure" },
          text: { az: "Dırnaqlar və dabanlar üçün tam qulluq.", ru: "Полный уход за ногтями и стопами.", en: "Complete care for nails and heels." } },
        { id: "gel-pedicure", minutes: 100, price: 50,
          name: { az: "Gel-laklı pedikür", ru: "Педикюр с гель-лаком", en: "Gel polish pedicure" },
          text: { az: "Pedikür və uzunmüddətli rəng.", ru: "Педикюр и стойкий цвет.", en: "Pedicure with long-wearing colour." } }
      ]
    },
    {
      id: "brows",
      name: { az: "Qaş və kirpik", ru: "Брови и ресницы", en: "Brows and lashes" },
      image: {
        files: { 560: "assets/images/brows-560.webp", 1000: "assets/images/brows-1000.webp" },
        ratio: [560, 840], position: "50% 50%",
        alt: { az: "Səliqəli qaşın və qapalı göz qapağının yaxın planı", ru: "Ухоженная бровь и закрытое веко крупным планом", en: "Close-up of a groomed brow and closed eyelid" }
      },
      items: [
        { id: "brow-shape", minutes: 30, price: 15,
          name: { az: "Qaşlara forma verilməsi", ru: "Оформление бровей", en: "Brow shaping" },
          text: { az: "Təbii xəttinizi qoruyaraq.", ru: "С сохранением вашей естественной линии.", en: "Keeping your natural line." } },
        { id: "brow-lamination", minutes: 50, price: 35,
          name: { az: "Qaş laminasiyası", ru: "Ламинирование бровей", en: "Brow lamination" },
          text: { az: "Daha dolğun və səliqəli görünüş.", ru: "Брови выглядят гуще и аккуратнее.", en: "Fuller, neater-looking brows." } },
        { id: "lash-lift", minutes: 60, price: 45,
          name: { az: "Kirpik laminasiyası", ru: "Ламинирование ресниц", en: "Lash lift" },
          text: { az: "Öz kirpikləriniz, sadəcə daha qıvrım.", ru: "Ваши ресницы, только с красивым изгибом.", en: "Your own lashes, beautifully curled." } },
        { id: "lash-extensions", minutes: 120, price: 60, from: true,
          name: { az: "Kirpik qaynağı", ru: "Наращивание ресниц", en: "Lash extensions" },
          text: { az: "Klassik və ya yüngül həcmli effekt.", ru: "Классика или лёгкий объём.", en: "Classic or light volume." } }
      ]
    },
    {
      id: "makeup",
      name: { az: "Makiyaj", ru: "Макияж", en: "Makeup" },
      image: {
        files: { 560: "assets/images/makeup-560.webp", 1000: "assets/images/makeup-1000.webp" },
        ratio: [560, 840], position: "50% 35%",
        alt: { az: "Vizajist fırça ilə göz makiyajı edir", ru: "Визажист кистью наносит тени", en: "Makeup artist applying eyeshadow with a brush" }
      },
      items: [
        { id: "day-makeup", minutes: 45, price: 45,
          name: { az: "Gündüz makiyajı", ru: "Дневной макияж", en: "Day makeup" },
          text: { az: "Yüngül ton, təravətli dəri.", ru: "Лёгкий тон и свежая кожа.", en: "Light coverage, fresh skin." } },
        { id: "evening-makeup", minutes: 75, price: 80,
          name: { az: "Axşam makiyajı", ru: "Вечерний макияж", en: "Evening makeup" },
          text: { az: "İşıqda və fotoda eyni dərəcədə yaxşı görünür.", ru: "Одинаково хорош вживую и на фото.", en: "Looks as good in person as in photos." } },
        { id: "bridal-makeup", minutes: 120, price: 200, from: true,
          name: { az: "Gəlin makiyajı", ru: "Свадебный макияж", en: "Bridal makeup" },
          text: { az: "Sınaq makiyajı qiymətə daxildir.", ru: "Пробный макияж входит в цену.", en: "Trial session included." } }
      ]
    },
    {
      id: "care",
      name: { az: "Üz qulluğu", ru: "Уход за лицом", en: "Facial treatments" },
      image: {
        files: { 560: "assets/images/care-560.webp", 1000: "assets/images/care-1000.webp" },
        ratio: [560, 840], position: "50% 60%",
        alt: { az: "Kosmetoloq üzə maska çəkir", ru: "Косметолог наносит маску на лицо", en: "Facialist applying a mask" }
      },
      items: [
        { id: "cleansing", minutes: 75, price: 70,
          name: { az: "Üzün dərin təmizlənməsi", ru: "Глубокая чистка лица", en: "Deep cleansing facial" },
          text: { az: "Dəri tipinə uyğun seçilən vasitələrlə.", ru: "Средства подбираем по типу кожи.", en: "With products matched to your skin type." } },
        { id: "hydration", minutes: 60, price: 60,
          name: { az: "Nəmləndirici üz qulluğu", ru: "Увлажняющий уход", en: "Hydrating facial" },
          text: { az: "Quru və yorğun dəri üçün.", ru: "Для сухой и уставшей кожи.", en: "For dry, tired skin." } },
        { id: "face-massage", minutes: 40, price: 40,
          name: { az: "Üz masajı", ru: "Массаж лица", en: "Face massage" },
          text: { az: "Gərginliyi azaldır, dərini canlandırır.", ru: "Снимает напряжение, освежает кожу.", en: "Eases tension and freshens the skin." } }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     6. PHOTOS
     files:    width in pixels -> file. One file is enough: { 1200: "assets/images/photo.jpg" }
     ratio:    the photo's own [width, height]; prevents the page from jumping while loading.
     position: which part stays visible when the photo is cropped ("left/right top/bottom").
     alt:      short description for blind visitors and search engines.
     ------------------------------------------------------------------------ */
  images: {                                 // ◆ REPLACE  with the client's photos
    hero: {
      files: { 720: "assets/images/hero-720.webp", 1200: "assets/images/hero-1200.webp", 1600: "assets/images/hero-1600.webp" },
      ratio: [1200, 1800], position: "50% 40%",
      alt: { az: "Mis rəngli, hamar saçlı və qırmızı pomadalı qadının portreti", ru: "Портрет женщины с гладкими медными волосами и красной помадой", en: "Portrait of a woman with sleek copper hair and red lipstick" }
    },
    about: {
      files: { 560: "assets/images/studio-560.webp", 1000: "assets/images/studio-1000.webp" },
      ratio: [560, 840], position: "40% 50%",
      alt: { az: "İşıqlı salonda usta müştərinin saçını düzəldir", ru: "Мастер укладывает волосы гостье в светлом салоне", en: "Stylist drying a guest's hair in a bright salon" }
    },
    approach: {
      files: { 560: "assets/images/interior-560.webp", 1200: "assets/images/interior-1200.webp" },
      ratio: [560, 996], position: "40% 62%",
      alt: { az: "Tağvari işıqlı güzgülər və kreslolar olan salon interyeri", ru: "Интерьер салона с арочными зеркалами и креслами", en: "Salon interior with arched, backlit mirrors and chairs" }
    }
  },

  // ◆ REPLACE  Any number of photos. Six (or a multiple of six) fills the layout best.
  // The fifth photo of each six is shown wide, so choose a horizontal one for it.
  gallery: [
    { files: { 560: "assets/images/profile-560.webp", 1200: "assets/images/profile-1200.webp" }, ratio: [560, 839], position: "50% 30%",
      alt: { az: "Uzun, parlaq açıq şabalıdı saçlı qadının profildən görünüşü", ru: "Профиль женщины с длинными блестящими русыми волосами", en: "Profile of a woman with long, glossy light brown hair" } },
    { files: { 560: "assets/images/glow-560.webp", 1200: "assets/images/glow-1200.webp" }, ratio: [560, 840], position: "50% 40%",
      alt: { az: "Üz masajı zamanı isti işıqda parlayan dəri", ru: "Сияющая кожа во время массажа лица", en: "Glowing skin during a face massage" } },
    { files: { 560: "assets/images/waves-560.webp", 1200: "assets/images/waves-1200.webp" }, ratio: [560, 997], position: "50% 70%",
      alt: { az: "Açıq çalarlı uzun şabalıdı dalğalar", ru: "Длинные каштановые локоны со светлыми прядями", en: "Long brown waves with lighter strands" } },
    { files: { 560: "assets/images/hand-560.webp", 1200: "assets/images/hand-1200.webp" }, ratio: [560, 894], position: "50% 60%",
      alt: { az: "Açıq çəhrayı manikürlü əl", ru: "Рука с нежно-розовым маникюром", en: "Hand with a pale pink manicure" } },
    { files: { 700: "assets/images/wash-700.webp", 1400: "assets/images/wash-1400.webp" }, ratio: [700, 467], position: "50% 60%",
      alt: { az: "Salonda saçın yuyulması", ru: "Мытьё волос в салоне", en: "Hair being washed at the salon basin" } },
    { files: { 560: "assets/images/space-560.webp", 1200: "assets/images/space-1200.webp" }, ratio: [560, 840], position: "60% 60%",
      alt: { az: "Yaşıl bitkilərin arasından görünən işıqlı salon", ru: "Светлый салон за зелёными растениями", en: "Bright salon seen through green plants" } }
  ],

  /* ------------------------------------------------------------------------
     7. TEXTS
     Everything else the visitor reads. Sections follow the page top to bottom.
     ------------------------------------------------------------------------ */
  text: {
    languageNames: { az: "Azərbaycanca", ru: "Русский", en: "English" },

    nav: {
      skip:     { az: "Əsas məzmuna keç", ru: "Перейти к содержанию", en: "Skip to content" },
      label:    { az: "Əsas menyu", ru: "Главное меню", en: "Main menu" },
      language: { az: "Dil seçimi", ru: "Выбор языка", en: "Choose language" },
      open:     { az: "Menyunu aç", ru: "Открыть меню", en: "Open menu" },
      close:    { az: "Menyunu bağla", ru: "Закрыть меню", en: "Close menu" },
      home:     { az: "Səhifənin əvvəlinə", ru: "К началу страницы", en: "Back to top" },
      about:    { az: "Haqqımızda", ru: "О студии", en: "About" },
      services: { az: "Xidmətlər", ru: "Услуги", en: "Services" },
      approach: { az: "Yanaşmamız", ru: "Наш подход", en: "Our approach" },
      contact:  { az: "Əlaqə", ru: "Контакты", en: "Contact" },
      book:     { az: "Qəbula yazılın", ru: "Записаться", en: "Book a visit" }
    },

    hero: {                                 // ◆ REPLACE if the client has their own slogan
      title: { az: "Gözəllik tələsmir", ru: "Красота не терпит спешки", en: "Beauty, unhurried" },
      text:  {
        az: "Saç, manikür, qaş və üz qulluğu bir ünvanda. Hər müştəriyə ayrıca vaxt ayırırıq.",
        ru: "Волосы, маникюр, брови и уход за лицом по одному адресу. Каждому гостю мы отводим отдельное время.",
        en: "Hair, nails, brows and skincare at one address. Every guest has time set aside just for them."
      },
      secondary: { az: "Xidmətlər və qiymətlər", ru: "Услуги и цены", en: "Services and prices" }
    },

    about: {                                // ◆ REPLACE with the client's own story
      title: { az: "Hər kəsə ayrıca diqqət", ru: "Меньше гостей, больше внимания", en: "Fewer guests, more attention" },
      lead: {
        az: "{name} Bakıda kiçik gözəllik studiyasıdır. Əvvəlcə sizi dinləyirik, sonra saçınıza, dərinizə və həyat ritminizə uyğun olanı təklif edirik.",
        ru: "{name} — небольшая студия красоты в Баку. Сначала мы слушаем вас, а потом предлагаем то, что подойдёт вашим волосам, коже и ритму жизни.",
        en: "{name} is a small beauty studio in Baku. We listen first, then suggest what suits your hair, your skin and the way you live."
      },
      text: {
        az: "Qiymətlərimiz açıqdır, vaxta da əməl edirik. Hansısa prosedur sizə lazım deyilsə, onu da açıq deyirik.",
        ru: "Цены открыты, время назначено точно. А если процедура вам не нужна, мы так и скажем.",
        en: "Prices are open and appointments run on time. If you don't need a treatment, we will tell you so."
      }
    },

    services: {
      title: { az: "Xidmətlər və qiymətlər", ru: "Услуги и цены", en: "Services and prices" },
      note: {
        az: "Yekun qiymət saçın uzunluğundan və işin həcmindən asılıdır. Onu işə başlamazdan əvvəl deyirik.",
        ru: "Итоговая цена зависит от длины волос и объёма работы. Мы называем её до начала.",
        en: "The final price depends on hair length and the work involved. We confirm it before we start."
      },
      categories: { az: "Xidmət kateqoriyaları", ru: "Категории услуг", en: "Service categories" },
      priceFrom:  { az: "{price}-dən", ru: "от {price}", en: "from {price}" },
      minutes:    { az: "{n} dəq", ru: "{n} мин", en: "{n} min" },
      hours:      { az: "{n} saat", ru: "{n} ч", en: "{n} h" },
      choose:     { az: "Yazılın", ru: "Записаться", en: "Book" },
      chosen:     { az: "Seçildi: {service}", ru: "Выбрано: {service}", en: "Selected: {service}" }
    },

    approach: {                             // ◆ REPLACE if the client works differently
      title: { az: "Əvvəl söhbət, sonra güzgü", ru: "Сначала разговор, потом зеркало", en: "Conversation first, mirror second" },
      steps: [
        { when:  { az: "İlk dəqiqələr", ru: "Первые минуты", en: "The first minutes" },
          title: { az: "Dinləyirik", ru: "Слушаем", en: "We listen" },
          text:  { az: "Nə istədiyinizi və evdə qulluğa nə qədər vaxt ayırdığınızı soruşuruq.", ru: "Спрашиваем, чего вы хотите и сколько времени готовы уделять уходу дома.", en: "We ask what you want and how much time you have for care at home." } },
        { when:  { az: "Başlamazdan əvvəl", ru: "До начала", en: "Before we start" },
          title: { az: "Razılaşırıq", ru: "Договариваемся", en: "We agree" },
          text:  { az: "Nə edəcəyimizi, nə qədər çəkəcəyini və yekun qiyməti əvvəlcədən bilirsiniz.", ru: "Вы заранее знаете, что мы сделаем, сколько это займёт и сколько будет стоить.", en: "You know what we will do, how long it takes and the final price." } },
        { when:  { az: "Proses zamanı", ru: "Во время работы", en: "During the visit" },
          title: { az: "Tələsmirik", ru: "Не торопимся", en: "We take our time" },
          text:  { az: "Usta eyni vaxtda yalnız bir müştəri ilə işləyir. İstəsəniz, söhbət edirik, istəsəniz, sakitcə dincəlirsiniz.", ru: "Мастер работает только с одним гостем. Хотите — поговорим, хотите — помолчим.", en: "Your specialist works with one guest at a time. Talk if you like, or enjoy the quiet." } },
        { when:  { az: "Xidmətdən sonra", ru: "После визита", en: "Afterwards" },
          title: { az: "Yol göstəririk", ru: "Подсказываем", en: "We guide you" },
          text:  { az: "Nəticəni evdə necə qorumağı və nə vaxt yenidən gəlməyi izah edirik.", ru: "Объясняем, как сохранить результат дома и когда прийти снова.", en: "We explain how to keep the result at home and when to come back." } }
      ]
    },

    gallery: {
      title: { az: "Toxunuş, rəng, işıq", ru: "Фактура, цвет, свет", en: "Texture, colour, light" },
      demoNote: {
        az: "Bunlar nümunə üçün stok fotolardır. Burada salonun öz işləri olacaq.",
        ru: "В демо использованы стоковые фото. Здесь будут работы вашего салона.",
        en: "Stock photos are used in this demo. A salon's own work goes here."
      },
      open:     { az: "Şəkli böyüt: {alt}", ru: "Увеличить фото: {alt}", en: "Enlarge photo: {alt}" },
      dialog:   { az: "Foto baxışı", ru: "Просмотр фото", en: "Photo viewer" },
      previous: { az: "Əvvəlki foto", ru: "Предыдущее фото", en: "Previous photo" },
      next:     { az: "Növbəti foto", ru: "Следующее фото", en: "Next photo" },
      close:    { az: "Bağla", ru: "Закрыть", en: "Close" }
    },

    visit: {
      title:     { az: "Ünvan və iş saatları", ru: "Адрес и часы работы", en: "Address and opening hours" },
      map:       { az: "Xəritədə aç", ru: "Открыть на карте", en: "Open in maps" },
      phone:     { az: "Telefon", ru: "Телефон", en: "Phone" },
      email:     { az: "E-poçt", ru: "Эл. почта", en: "Email" },
      social:    { az: "Sosial şəbəkələr", ru: "Мы в соцсетях", en: "Social media" },
      write:     { az: "WhatsApp-da yazın", ru: "Написать в WhatsApp", en: "Message us on WhatsApp" },
      hours:     { az: "İş saatları", ru: "Часы работы", en: "Opening hours" },
      dayOff:    { az: "İstirahət günü", ru: "Выходной", en: "Closed" },
      today:     { az: "bu gün", ru: "сегодня", en: "today" },
      openNow:   { az: "İndi açıqdır, saat {time}-dək", ru: "Сейчас открыто до {time}", en: "Open now until {time}" },
      opensToday:{ az: "Bu gün saat {time}-də açılır", ru: "Сегодня откроемся в {time}", en: "Opens today at {time}" },
      closedNow: { az: "Hazırda bağlıdır", ru: "Сейчас закрыто", en: "Closed now" }
    },

    days: {
      monday:    { az: "Bazar ertəsi", ru: "Понедельник", en: "Monday" },
      tuesday:   { az: "Çərşənbə axşamı", ru: "Вторник", en: "Tuesday" },
      wednesday: { az: "Çərşənbə", ru: "Среда", en: "Wednesday" },
      thursday:  { az: "Cümə axşamı", ru: "Четверг", en: "Thursday" },
      friday:    { az: "Cümə", ru: "Пятница", en: "Friday" },
      saturday:  { az: "Şənbə", ru: "Суббота", en: "Saturday" },
      sunday:    { az: "Bazar", ru: "Воскресенье", en: "Sunday" }
    },

    booking: {
      title: { az: "Sizə uyğun vaxtı tapaq", ru: "Подберём удобное время", en: "Let's find a time for you" },
      lead: {
        az: "Formanı doldurun, WhatsApp-da hazır mesaj açılacaq. Onu göndərin, biz də boş vaxtı yoxlayıb cavab verək.",
        ru: "Заполните форму, и в WhatsApp откроется готовое сообщение. Отправьте его, а мы проверим свободное время и ответим.",
        en: "Fill in the form and WhatsApp opens with your message ready. Send it, and we will check our calendar and reply."
      },
      notice: {
        az: "Bu, hələ təsdiqlənmiş qəbul deyil. Studiya cavab yazandan sonra vaxtınız təsdiqlənir.",
        ru: "Это ещё не подтверждённая запись. Время закрепляется после ответа студии.",
        en: "This is not a confirmed appointment yet. Your time is set once the studio replies."
      },
      direct:   { az: "Formasız yazın", ru: "Написать без формы", en: "Skip the form and message us" },
      required: { az: "* işarəli xanalar vacibdir", ru: "Поля со звёздочкой * обязательны", en: "Fields marked * are required" },
      name:     { az: "Adınız", ru: "Ваше имя", en: "Your name" },
      namePh:   { az: "Məsələn, Aysel", ru: "Например, Айсель", en: "For example, Aysel" },
      phone:    { az: "Telefon nömrəniz", ru: "Номер телефона", en: "Phone number" },
      phonePh:  { az: "050 000 00 00", ru: "050 000 00 00", en: "050 000 00 00" },
      service:  { az: "Xidmət", ru: "Услуга", en: "Service" },
      servicePh:{ az: "Xidmət seçin", ru: "Выберите услугу", en: "Choose a service" },
      date:     { az: "Tarix", ru: "Дата", en: "Date" },
      time:     { az: "Saat (istəyə görə)", ru: "Время (по желанию)", en: "Time (optional)" },
      anyTime:  { az: "İstənilən vaxt", ru: "Любое время", en: "Any time" },
      message:  { az: "Qeyd (istəyə görə)", ru: "Комментарий (по желанию)", en: "Note (optional)" },
      messagePh:{ az: "Saçınızın uzunluğu, istədiyiniz rəng, suallarınız", ru: "Длина волос, желаемый цвет, вопросы", en: "Hair length, the colour you have in mind, questions" },
      submit:   { az: "WhatsApp mesajını hazırla", ru: "Подготовить сообщение в WhatsApp", en: "Prepare WhatsApp message" },
      ready: {
        az: "Mesajınız WhatsApp-da hazırdır. Qəbul üçün onu göndərməyi unutmayın.",
        ru: "Сообщение готово в WhatsApp. Чтобы записаться, не забудьте его отправить.",
        en: "Your message is ready in WhatsApp. Remember to send it to request your visit."
      },
      reopen:   { az: "WhatsApp açılmadısa, bura toxunun", ru: "Если WhatsApp не открылся, нажмите здесь", en: "If WhatsApp did not open, tap here" }
    },

    errors: {
      summary:      { az: "Zəhmət olmasa, qeyd olunan xanaları yoxlayın.", ru: "Пожалуйста, проверьте отмеченные поля.", en: "Please check the highlighted fields." },
      name:         { az: "Adınızı yazın.", ru: "Укажите ваше имя.", en: "Enter your name." },
      phoneMissing: { az: "Telefon nömrənizi yazın.", ru: "Укажите номер телефона.", en: "Enter your phone number." },
      phoneInvalid: { az: "Nömrəni tam yazın, məsələn 050 000 00 00.", ru: "Введите номер полностью, например 050 000 00 00.", en: "Enter the full number, for example 050 000 00 00." },
      service:      { az: "Xidməti seçin.", ru: "Выберите услугу.", en: "Choose a service." },
      dateMissing:  { az: "Sizə uyğun tarixi seçin.", ru: "Выберите удобную дату.", en: "Choose a date." },
      datePast:     { az: "Bu tarix artıq keçib. Başqa gün seçin.", ru: "Эта дата уже прошла. Выберите другую.", en: "That date has passed. Choose another." },
      dateClosed:   { az: "{day} istirahət günümüzdür. Başqa gün seçin.", ru: "{day} — выходной. Выберите другой день.", en: "We are closed on {day}. Choose another day." },
      dateTooLate:  { az: "Bu günə qəbul vaxtı bitib. Başqa gün seçin.", ru: "На сегодня приём уже закончен. Выберите другой день.", en: "We are done for today. Choose another day." }
    },

    whatsapp: {
      float:    { az: "WhatsApp-da yazın", ru: "Написать в WhatsApp", en: "Message us on WhatsApp" },
      general:  { az: "Salam! {name} haqqında məlumat almaq istəyirəm.", ru: "Здравствуйте! Хочу узнать подробнее о {name}.", en: "Hello! I would like to know more about {name}." },
      greeting: { az: "Salam! {name} studiyasında qəbula yazılmaq istəyirəm.", ru: "Здравствуйте! Хочу записаться в {name}.", en: "Hello! I would like to book a visit at {name}." },
      name:     { az: "Ad", ru: "Имя", en: "Name" },
      phone:    { az: "Telefon", ru: "Телефон", en: "Phone" },
      service:  { az: "Xidmət", ru: "Услуга", en: "Service" },
      date:     { az: "Tarix", ru: "Дата", en: "Date" },
      time:     { az: "Saat", ru: "Время", en: "Time" },
      note:     { az: "Qeyd", ru: "Комментарий", en: "Note" },
      closing:  { az: "Zəhmət olmasa, bu vaxtın boş olub-olmadığını yazın.", ru: "Подскажите, пожалуйста, свободно ли это время.", en: "Please let me know if this time is available." }
    },

    demo: {
      title: { az: "Demo: mesaj belə görünəcək", ru: "Демо: так выглядит сообщение", en: "Demo: this is the message" },
      text: {
        az: "WhatsApp nömrəsi hələ əlavə olunmayıb, ona görə heç nə göndərilmədi. Real saytda bu mesaj salonun söhbətində hazır açılır.",
        ru: "Номер WhatsApp ещё не добавлен, поэтому ничего не отправлено. На реальном сайте это сообщение откроется в чате салона.",
        en: "No WhatsApp number has been added yet, so nothing was sent. On a live site this message opens in the salon's chat."
      },
      close:  { az: "Aydındır", ru: "Понятно", en: "Got it" },
      social: { az: "Demo: burada salonun {label} səhifəsi açılacaq.", ru: "Демо: здесь откроется страница салона в {label}.", en: "Demo: this will open the salon's {label} page." }
    },

    footer: {
      pages:  { az: "Səhifə", ru: "Разделы", en: "Explore" },
      rights: { az: "Bütün hüquqlar qorunur.", ru: "Все права защищены.", en: "All rights reserved." },
      demoNote: {
        az: "Bu, nümunə saytdır. Studiya, ünvan və qiymətlər real deyil.",
        ru: "Демонстрационный сайт. Студия, адрес и цены вымышлены.",
        en: "Demonstration site. The studio, address and prices are fictional."
      }
    },

    languageChanged: { az: "Dil: Azərbaycanca", ru: "Язык: русский", en: "Language: English" }
  }
};
