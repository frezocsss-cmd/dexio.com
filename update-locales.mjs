import fs from 'fs'

const data = {
  en: {
    work: {
      eyebrow: '04 / Our work',
      title1: 'BUILT WITH PURPOSE.',
      title2: 'DESIGNED TO PERFORM.',
      description: 'Every project is a new challenge, a new idea and a digital experience built to make a difference.',
      filters: { all: 'All Projects', ecommerce: 'E-commerce', education: 'Education', fashion: 'Fashion', food: 'Food & Gifts', other: 'Other' },
      filterLabel: 'Filter projects',
      view: 'View Live Project',
      details: 'Project details',
      visit: 'Visit Website',
      features: 'Project characteristics',
      items: [
        { name: 'OZBECROSS', category: 'E-commerce / Fashion', description: 'A modern clothing e-commerce experience with a focus on presenting fashion products and creating a convenient online shopping experience.', features: ['Product catalogue', 'Telegram ordering', 'Uzbekistan-wide delivery', 'UZ / RU / EN'] },
        { name: 'NEXUS EDUCATION', category: 'Education / Dashboard', description: 'An educational management dashboard designed to organise information and provide a structured digital management experience.', features: ['Admin login', 'Students & groups', 'Payments & debt control', 'Attendance & analytics', 'Light mode'] },
        { name: 'ZUNO TOYS', category: 'E-commerce / Toys & Gifts', description: 'A modern online store for premium soft toys and gifts, designed to present products attractively and make shopping convenient.', features: ['Six product categories', 'Product catalogue', 'Order flow', 'Delivery information', 'Store location'] },
        { name: 'LABERRY', category: 'E-commerce / Chocolate & Gifts', description: 'A premium digital storefront for chocolate-covered strawberries, gift collections and beautifully presented sweet experiences.', features: ['Product collections', 'Gift boxes', 'Telegram & WhatsApp ordering', 'UZ / RU / EN', 'Light / dark mode'] },
        { name: 'CHOCOBERRY', category: 'E-commerce / Food & Gifts', description: 'A premium online store for chocolate-covered strawberries, gift boxes and special occasions, featuring product collections and ordering information.', features: ['Product catalogue', 'Customer reviews', 'Delivery & branches', 'UZ / RU', 'Direct ordering'] },
        { name: 'FIANO FLOWERS', category: 'E-commerce / Flowers', description: 'A floral shopping experience focused on beautiful bouquets, gifts and presenting flower collections in an elegant digital environment.', features: ['Bouquets & compositions', 'Category filters', '24/7 delivery', 'UZ / RU / EN', 'Admin panel'] },
        { name: "LONDON MEN'S WEAR", category: "E-commerce / Men's Fashion", description: "A premium men's fashion storefront focused on clothing, sneakers and modern style.", features: ['Product catalogue', 'Shopping cart', 'New arrivals & sneakers', 'Lookbook', 'EN / RU / UZ'] },
      ],
    },
    theme: { label: 'Theme', light: 'Light mode', dark: 'Dark mode', switch: 'Switch theme' },
  },
  uz: {
    work: {
      eyebrow: '04 / Bizning ishlarimiz',
      title1: 'MAQSAD BILAN QURILGAN.',
      title2: 'ISHLASH UCHUN YARATILGAN.',
      description: "Har bir loyiha — yangi muammo, yangi g'oya va farq yaratadigan raqamli tajriba.",
      filters: { all: 'Barcha loyihalar', ecommerce: 'Elektron tijorat', education: "Ta'lim", fashion: 'Moda', food: "Oziq-ovqat va sovg'alar", other: 'Boshqa' },
      filterLabel: 'Loyihalarni filtrlash',
      view: "VEB-SAYTNI KO'RISH",
      details: 'Loyiha tafsilotlari',
      visit: "Veb-saytga o'tish",
      features: 'Loyiha xususiyatlari',
      items: [
        { name: 'OZBECROSS', category: 'Elektron tijorat / Moda', description: "Zamonaviy kiyim elektron tijorati tajribasi — moda mahsulotlarini namoyish etish va qulay onlayn xarid qilish muhitini yaratishga qaratilgan.", features: ['Mahsulotlar katalogi', 'Telegram orqali buyurtma', "O'zbekiston bo'ylab yetkazib berish", 'UZ / RU / EN'] },
        { name: 'NEXUS EDUCATION', category: "Ta'lim / Boshqaruv paneli", description: "Ma'lumotlarni tartibga solish va tizimli raqamli boshqaruv tajribasini ta'minlash uchun mo'ljallangan o'quv boshqaruv paneli.", features: ['Administrator kirishi', 'O‘quvchilar va guruhlar', "To'lovlar va qarzdorlik", 'Davomat va tahlil', 'Kunduzgi rejim'] },
        { name: 'ZUNO TOYS', category: "Elektron tijorat / O'yinchoq va sovg'alar", description: "Premium yumshoq o'yinchoqlar va sovg'alar uchun zamonaviy onlayn do'kon — mahsulotlarni jozibali taqdim etish va xaridni qulay qilish.", features: ['Olti mahsulot toifasi', 'Mahsulotlar katalogi', 'Buyurtma jarayoni', 'Yetkazib berish ma’lumoti', 'Do‘kon manzili'] },
        { name: 'LABERRY', category: "Elektron tijorat / Shokolad va sovg'alar", description: "Shokoladli qulupnaylar, sovg'a to'plamlari va chiroyli taqdim etilgan shirin tajribalar uchun premium raqamli do'kon.", features: ['Mahsulot to‘plamlari', 'Sovg‘a qutilari', 'Telegram va WhatsApp buyurtma', 'UZ / RU / EN', 'Yorug‘ / qorong‘u rejim'] },
        { name: 'CHOCOBERRY', category: "Elektron tijorat / Oziq-ovqat va sovg'alar", description: "Shokoladli qulupnaylar, sovg'a qutilari va maxsus holatlar uchun mahsulot to'plamlari hamda buyurtma ma'lumotlarini o'z ichiga olgan premium onlayn do'kon.", features: ['Mahsulotlar katalogi', 'Mijozlar sharhlari', 'Yetkazib berish va filiallar', 'UZ / RU', 'To‘g‘ridan-to‘g‘ri buyurtma'] },
        { name: 'FIANO FLOWERS', category: 'Elektron tijorat / Gullar', description: "Chiroyli guldastalar, sovg'alar va gul to'plamlarini nafis raqamli muhitda taqdim etishga qaratilgan gul xarid tajribasi.", features: ['Guldastalar va kompozitsiyalar', 'Toifa filtrlari', '24/7 yetkazib berish', 'UZ / RU / EN', 'Administrator paneli'] },
        { name: "LONDON MEN'S WEAR", category: "Elektron tijorat / Erkaklar modasi", description: "Kiyim, krossovkalar va zamonaviy uslubga e'tibor qaratadigan premium erkaklar modasi do'koni.", features: ['Mahsulotlar katalogi', 'Savatcha', 'Yangi kelgumalar va krossovkalar', 'Lukbuk', 'EN / RU / UZ'] },
      ],
    },
    theme: { label: 'Mavzu', light: 'Yorug‘ rejim', dark: 'Qorong‘u rejim', switch: 'Mavzuni almashtirish' },
  },
  ru: {
    work: {
      eyebrow: '04 / Наши работы',
      title1: 'СОЗДАНО СО СМЫСЛОМ.',
      title2: 'СДЕЛАНО ДЛЯ РЕЗУЛЬТАТА.',
      description: 'Каждый проект — новый вызов, новая идея и цифровой опыт, который меняет мир к лучшему.',
      filters: { all: 'Все проекты', ecommerce: 'Электронная коммерция', education: 'Образование', fashion: 'Мода', food: 'Еда и подарки', other: 'Другое' },
      filterLabel: 'Фильтр проектов',
      view: 'ОТКРЫТЬ САЙТ',
      details: 'Подробнее о проекте',
      visit: 'Перейти на сайт',
      features: 'Характеристики проекта',
      items: [
        { name: 'OZBECROSS', category: 'Электронная коммерция / Мода', description: 'Современный магазин одежды с акцентом на презентацию модных товаров и удобный процесс покупки онлайн.', features: ['Каталог товаров', 'Заказ через Telegram', 'Доставка по Узбекистану', 'UZ / RU / EN'] },
        { name: 'NEXUS EDUCATION', category: 'Образование / Панель управления', description: 'Панель управления учебным центром, созданная для организации информации и структурированного цифрового управления.', features: ['Вход администратора', 'Ученики и группы', 'Платежи и задолженность', 'Посещаемость и аналитика', 'Светлый режим'] },
        { name: 'ZUNO TOYS', category: 'Электронная коммерция / Игрушки и подарки', description: 'Современный интернет-магазин премиальных мягких игрушек и подарков с привлекательной подачей товаров и удобным шопингом.', features: ['Шесть категорий товаров', 'Каталог товаров', 'Оформление заказа', 'Информация о доставке', 'Адрес магазина'] },
        { name: 'LABERRY', category: 'Электронная коммерция / Шоколад и подарки', description: 'Премиальная цифровая витрина клубники в шоколаде, подарочных коллекций и красиво оформленных сладких впечатлений.', features: ['Коллекции товаров', 'Подарочные коробки', 'Заказ через Telegram и WhatsApp', 'UZ / RU / EN', 'Светлый / тёмный режим'] },
        { name: 'CHOCOBERRY', category: 'Электронная коммерция / Еда и подарки', description: 'Премиальный интернет-магазин клубники в шоколаде, подарочных коробок и особых поводов с коллекциями товаров и информацией о заказе.', features: ['Каталог товаров', 'Отзывы клиентов', 'Доставка и филиалы', 'UZ / RU', 'Прямой заказ'] },
        { name: 'FIANO FLOWERS', category: 'Электронная коммерция / Цветы', description: 'Опыт покупки цветов, ориентированный на красивые букеты, подарки и элегантную подачу цветочных коллекций.', features: ['Букеты и композиции', 'Фильтры категорий', 'Доставка 24/7', 'UZ / RU / EN', 'Панель администратора'] },
        { name: "LONDON MEN'S WEAR", category: 'Электронная коммерция / Мужская мода', description: 'Премиальная витрина мужской моды с акцентом на одежду, кроссовки и современный стиль.', features: ['Каталог товаров', 'Корзина', 'Новинки и кроссовки', 'Лукбук', 'EN / RU / UZ'] },
      ],
    },
    theme: { label: 'Тема', light: 'Светлая тема', dark: 'Тёмная тема', switch: 'Сменить тему' },
  },
}

for (const [lng, additions] of Object.entries(data)) {
  const path = `src/locales/${lng}/translation.json`
  const json = JSON.parse(fs.readFileSync(path, 'utf8'))
  delete json.projects
  json.work = additions.work
  json.theme = additions.theme
  fs.writeFileSync(path, `${JSON.stringify(json, null, 2)}\n`)
  console.log(lng, Object.keys(json).join(', '))
}
