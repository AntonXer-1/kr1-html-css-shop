// Демонстрационные данные магазина. Цена и скидка хранятся числами.
export const products = [
  {
    id: "quiet",
    name: "Клавиатура Quiet",
    price: 4990,
    discount: 0,
    inStock: true,
    popular: true,
    isNew: false,
    href: "product.html?id=quiet",
  },
  {
    id: "motion",
    name: "Мышь Motion",
    price: 2490,
    discount: 0,
    inStock: true,
    popular: true,
    isNew: false,
    href: "product.html?id=motion",
  },
  {
    id: "focus",
    name: "Наушники Focus",
    price: 6990,
    discount: 0,
    inStock: true,
    popular: true,
    isNew: false,
    href: "product.html?id=focus",
  },
  {
    id: "view",
    name: "Веб-камера View",
    price: 2990,
    discount: 0,
    inStock: true,
    popular: false,
    isNew: true,
    href: "product.html?id=view",
  },
  {
    id: "hub",
    name: "USB-концентратор Hub",
    price: 1790,
    discount: 0,
    inStock: true,
    popular: false,
    isNew: true,
    href: "product.html?id=hub",
  },
  {
    id: "desk",
    name: "Коврик Desk",
    price: 1100,
    discount: 10,
    inStock: true,
    popular: false,
    isNew: true,
    href: "product.html?id=desk",
  },
  {
    id: "rise",
    name: "Подставка для ноутбука Rise",
    price: 2290,
    discount: 0,
    inStock: true,
    popular: false,
    isNew: true,
    href: "product.html?id=rise",
  },
  {
    id: "link",
    name: "Кабель USB-C Link",
    price: 790,
    discount: 0,
    inStock: true,
    popular: false,
    isNew: true,
    href: "product.html?id=link",
  },
  {
    id: "voice",
    name: "Микрофон Voice",
    price: 3490,
    discount: 0,
    inStock: true,
    popular: false,
    isNew: true,
    href: "product.html?id=voice",
  },
];

const priceFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function calculateDiscount(product) {
  return Math.round(product.price * product.discount) / 100;
}

export function calculateFinalPrice(product) {
  return product.price - calculateDiscount(product);
}

export function getProductStatus(product) {
  return product.inStock && product.price > 0 ? "В наличии" : "Недоступен";
}

export function createProductSummary(product) {
  return `${product.name} · ${formatPrice(calculateFinalPrice(product))} · ${getProductStatus(product)}`;
}

export const details = {
  quiet: {
    description: "Компактная проводная клавиатура.",
    overview:
      "Формат 75% оставляет больше места для мыши. Кабель USB-C обеспечивает питание и передачу данных.",
    uses: [
      "Набор конспектов и работа с документами",
      "Написание кода",
      "Организация компактного рабочего места",
    ],
    specs: {
      Подключение: "USB-C",
      Формат: "Компактная, 75%",
      Раскладка: "Русская и английская",
      Размеры: "320 × 125 × 20 мм",
    },
  },
  motion: {
    description: "Беспроводная мышь для повседневной работы.",
    overview:
      "USB-приёмник занимает один порт и позволяет работать без кабеля. Чувствительность можно подобрать под размер экрана и привычную скорость курсора.",
    uses: ["Документы и таблицы", "Работа с ноутбуком", "Просмотр сайтов"],
    specs: {
      Подключение: "USB-приёмник",
      Разрешение: "800–2400 DPI",
      Вес: "72 г",
    },
  },
  focus: {
    description: "Наушники с микрофоном для звонков.",
    overview:
      "Съёмный микрофон можно оставить для совещаний и снять, когда нужны только наушники. Подключение USB-C подходит для совместимых компьютеров и ноутбуков.",
    uses: [
      "Видеозвонки",
      "Вебинары и онлайн-занятия",
      "Прослушивание речи и музыки",
    ],
    specs: { Подключение: "USB-C", Микрофон: "Съёмный", Вес: "240 г" },
  },
  view: {
    description: "Веб-камера для видеозвонков и онлайн-занятий.",
    overview:
      "Камера передаёт изображение Full HD через USB. Крепление позволяет установить её на верхнюю кромку монитора, чтобы освободить место на столе.",
    uses: [
      "Рабочие видеовстречи",
      "Онлайн-занятия",
      "Запись коротких видео за столом",
    ],
    specs: {
      Разрешение: "1920 × 1080",
      Подключение: "USB",
      Крепление: "На монитор",
    },
  },
  hub: {
    description: "USB-концентратор на четыре порта.",
    overview:
      "Подходит для рабочего места, где свободных USB-портов мало. Через один порт компьютера можно подключить несколько аксессуаров, например клавиатуру, мышь и флешку.",
    uses: [
      "Подключение периферии к ноутбуку",
      "Организация проводов на столе",
      "Подключение флешек",
    ],
    specs: {
      Подключение: "USB",
      Выходы: "4 порта USB",
      Назначение: "Периферия и USB-накопители",
    },
  },
  desk: {
    description: "Тканевый коврик для клавиатуры и мыши.",
    overview:
      "Широкая поверхность вмещает клавиатуру и оставляет место для движений мыши. Нескользящее основание помогает удерживать коврик на столе.",
    uses: [
      "Единая рабочая поверхность",
      "Защита столешницы от потёртостей",
      "Работа с мышью",
    ],
    specs: {
      Размер: "800 × 300 мм",
      Поверхность: "Ткань",
      Основание: "Нескользящее",
    },
  },
  rise: {
    description: "Складная подставка с регулируемым наклоном.",
    overview:
      "Поднимает экран ноутбука над столом. Наклон можно подобрать под высоту рабочего места.",
    uses: [
      "Работа с внешней клавиатурой",
      "Настройка высоты экрана",
      "Поездки с ноутбуком",
    ],
    specs: {
      "Диагональ ноутбука": "До 16″",
      Материал: "Алюминий",
      Наклон: "6 положений",
    },
  },
  link: {
    description: "Двухметровый кабель для зарядки и передачи данных.",
    overview:
      "Кабель с разъёмами USB-C на обоих концах. Длины 2 м хватит, чтобы подключить устройство к зарядному блоку под столом.",
    uses: ["Зарядка телефона", "Подключение аксессуаров", "Передача файлов"],
    specs: {
      Разъёмы: "USB-C ↔ USB-C",
      Длина: "2 м",
      "Мощность зарядки": "До 60 Вт",
    },
  },
  voice: {
    description: "Настольный USB-микрофон для звонков и записи голоса.",
    overview:
      "Микрофон ставится на стол и подключается по USB. Кнопка на корпусе позволяет быстро отключить звук во время звонка.",
    uses: ["Видеовстречи", "Запись голоса", "Онлайн-занятия"],
    specs: {
      Подключение: "USB",
      Размещение: "Настольная подставка",
      Управление: "Кнопка отключения звука",
    },
  },
};
