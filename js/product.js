(() => {
    const details = {
        motion: {
            description: 'Беспроводная мышь для повседневной работы.',
            overview: 'USB-приёмник занимает один порт и позволяет работать без кабеля. Чувствительность можно подобрать под размер экрана и привычную скорость курсора.',
            uses: ['Документы и таблицы', 'Работа с ноутбуком', 'Просмотр сайтов'],
            specs: { 'Подключение': 'USB-приёмник', 'Разрешение': '800–2400 DPI', 'Вес': '72 г' },
        },
        focus: {
            description: 'Наушники с микрофоном для звонков.',
            overview: 'Съёмный микрофон можно оставить для совещаний и снять, когда нужны только наушники. Подключение USB-C подходит для совместимых компьютеров и ноутбуков.',
            uses: ['Видеозвонки', 'Вебинары и онлайн-занятия', 'Прослушивание речи и музыки'],
            specs: { 'Подключение': 'USB-C', 'Микрофон': 'Съёмный', 'Вес': '240 г' },
        },
        view: {
            description: 'Веб-камера для видеозвонков и онлайн-занятий.',
            overview: 'Камера передаёт изображение Full HD через USB. Крепление позволяет установить её на верхнюю кромку монитора, чтобы освободить место на столе.',
            uses: ['Рабочие видеовстречи', 'Онлайн-занятия', 'Запись коротких видео за столом'],
            specs: { 'Разрешение': '1920 × 1080', 'Подключение': 'USB', 'Крепление': 'На монитор' },
        },
        hub: {
            description: 'USB-концентратор на четыре порта.',
            overview: 'Подходит для рабочего места, где свободных USB-портов мало. Через один порт компьютера можно подключить несколько аксессуаров, например клавиатуру, мышь и флешку.',
            uses: ['Подключение периферии к ноутбуку', 'Организация проводов на столе', 'Подключение флешек'],
            specs: { 'Подключение': 'USB', 'Выходы': '4 порта USB', 'Назначение': 'Периферия и USB-накопители' },
        },
        desk: {
            description: 'Тканевый коврик для клавиатуры и мыши.',
            overview: 'Широкая поверхность вмещает клавиатуру и оставляет место для движений мыши. Нескользящее основание помогает удерживать коврик на столе.',
            uses: ['Единая рабочая поверхность', 'Защита столешницы от потёртостей', 'Работа с мышью'],
            specs: { 'Размер': '800 × 300 мм', 'Поверхность': 'Ткань', 'Основание': 'Нескользящее' },
        },
        rise: {
            description: 'Складная подставка с регулируемым наклоном.',
            overview: 'Поднимает экран ноутбука над столом. Наклон можно подобрать под высоту рабочего места.',
            uses: ['Работа с внешней клавиатурой', 'Настройка высоты экрана', 'Поездки с ноутбуком'],
            specs: {'Диагональ ноутбука': 'До 16″', 'Материал': 'Алюминий', 'Наклон': '6 положений'},
        },
        link: {
            description: 'Двухметровый кабель для зарядки и передачи данных.',
            overview: 'Кабель с разъёмами USB-C на обоих концах. Длины 2 м хватит, чтобы подключить устройство к зарядному блоку под столом.',
            uses: ['Зарядка телефона', 'Подключение аксессуаров', 'Передача файлов'],
            specs: {'Разъёмы': 'USB-C ↔ USB-C', 'Длина': '2 м', 'Мощность зарядки': 'До 60 Вт'},
        },
        voice: {
            description: 'Настольный USB-микрофон для звонков и записи голоса.',
            overview: 'Микрофон ставится на стол и подключается по USB. Кнопка на корпусе позволяет быстро отключить звук во время звонка.',
            uses: ['Видеовстречи', 'Запись голоса', 'Онлайн-занятия'],
            specs: {'Подключение': 'USB', 'Размещение': 'Настольная подставка', 'Управление': 'Кнопка отключения звука'},
        },
    };

    const section = document.querySelector('.product-details');
    const specs = document.getElementById('specifications');
    const breadcrumb = document.querySelector('.breadcrumbs__current');
    const id = new URLSearchParams(location.search).get('id') ?? 'quiet';
    const product = products.find(item => item.id === id);
    if (!product) {
        document.querySelector('[data-missing-product]').hidden = false;
        section.hidden = true;
        specs.hidden = true;
        breadcrumb.textContent = 'Товар не найден';
        document.title = 'Товар не найден — ShopProject';
        return;
    }

    document.title = `${product.name} — ShopProject`;
    const detail = details[id];
    if (!detail) return;

    section.dataset.productId = id;
    section.querySelector('h1').textContent = product.name;
    document.querySelector('meta[name="description"]').content = detail.description;
    breadcrumb.textContent = product.name;
    section.querySelector('figure').hidden = true;
    section.querySelector('[data-product-description]').textContent = detail.description;
    section.querySelector('[data-product-overview]').textContent = detail.overview;
    section.querySelector('.product-details__price').textContent = `Цена: ${formatPrice(calculateFinalPrice(product))}`;
    section.querySelector('[data-product-order]').href = 'order.html?id=' + id;

    const uses = detail.uses.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
    });
    section.querySelector('[data-product-uses]').replaceChildren(...uses);

    specs.querySelector('caption').textContent = product.name;
    const rows = Object.entries(detail.specs).map(([label, value]) => {
        const row = document.createElement('tr');
        const heading = document.createElement('th');
        const cell = document.createElement('td');
        heading.scope = 'row';
        heading.className = cell.className = 'product-table__cell';
        heading.textContent = label;
        cell.textContent = value;
        row.append(heading, cell);
        return row;
    });
    specs.querySelector('tbody').replaceChildren(...rows);
})();
