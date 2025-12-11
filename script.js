// --- КОНФИГУРАЦИЯ И ДАННЫЕ ИГРЫ ---
    const DB_NAME = 'snakeEcoSave_final_mobile_menu_reset_v6';
    const LEADERBOARD_DB_NAME = 'snakeEcoLeaderboard_v2';

    const LEVELS = {
        0: { name: "Фарм", baseSpeed: 10, color: "#00bcd4", speedInc: 0,
            questions: []
        },
        1: { name: "Начинающий", baseSpeed: 5, color: "#4CAF50", speedInc: 0.4,
            questions: [
                { id: 1, q: "Основная проблема экономики?", a: ["Дефицит денег", "Ограниченность ресурсов", "Низкие зарплаты", "Высокие налоги"], c: 1 },
                { id: 2, q: "Как называется обмен товара на товар без денег?", a: ["Бартер", "Кража", "Подарок", "Кредит"], c: 0 },
                { id: 3, q: "Кто создает товары и услуги?", a: ["Потребитель", "Производитель", "Налогоплательщик", "Аналитик"], c: 1 },
                { id: 4, q: "Доход от фактора производства 'Земля' называется:", a: ["Прибыль", "Рента", "Процент", "Заработная плата"], c: 1 },
                { id: 5, q: "Что из перечисленного НЕ относится к факторам производства?", a: ["Труд", "Капитал", "Деньги", "Земля"], c: 2 },
                { id: 6, q: "Обязательный платеж государству:", a: ["Штраф", "Взятка", "Налог", "Акциз"], c: 2 },
                { id: 7, q: "Главная цель коммерческой фирмы:", a: ["Благотворительность", "Получение прибыли", "Сбор налогов", "Создание рабочих мест"], c: 1 },
                { id: 8, q: "Частная собственность — признак какой экономики?", a: ["Командной", "Традиционной", "Рыночной", "Плановой"], c: 2 },
                { id: 9, q: "Что показывает спрос?", a: ["Желание и возможность купить", "Только желание купить", "Количество товара на складе", "Качество товара"], c: 0 },
                { id: 10, q: "Что такое ВВП?", a: ["Валовой Внутренний Продукт", "Внешний Валовой Продукт", "Валютный Внутренний Проект", "Весь Внутренний Поток"], c: 0 }
            ]
        },
        2: { name: "Специалист", baseSpeed: 7, color: "#FFD700", speedInc: 0.5,
            questions: [
                { id: 11, q: "Рост общего уровня цен называется:", a: ["Дефляция", "Стагнация", "Инфляция", "Рецессия"], c: 2 },
                { id: 12, q: "Когда один продавец на рынке, это:", a: ["Олигополия", "Монополия", "Конкуренция", "Монопсония"], c: 1 },
                { id: 13, q: "Как называются затраты, не зависящие от объема производства?", a: ["Переменные", "Постоянные", "Маржинальные", "Средние"], c: 1 },
                { id: 14, q: "Что НЕ является функцией Центрального Банка?", a: ["Монопольная эмиссия", "Кредитование населения", "Хранение золотовалютных резервов", "Регулирование ставки рефинансирования"], c: 1 },
                { id: 15, q: "Какой налог является косвенным?", a: ["НДФЛ", "Налог на прибыль", "Акциз", "Транспортный налог"], c: 2 },
                { id: 16, q: "Что измеряет уровень безработицы?", a: ["Процент занятых", "Процент незанятых, активно ищущих работу", "Процент всего населения", "Процент молодежи"], c: 1 },
                { id: 17, q: "Экономические циклы включают фазы:", a: ["Рост и падение", "Подъем, пик, спад, дно", "Начало и конец", "Выброс и поглощение"], c: 1 },
                { id: 18, q: "Что такое 'либерализация цен'?", a: ["Государственное регулирование", "Свободное ценообразование", "Заморозка цен", "Повышение цен"], c: 1 },
                { id: 19, q: "Экономическая система, основанная на обычаях:", a: ["Рыночная", "Традиционная", "Командная", "Смешанная"], c: 1 },
                { id: 20, q: "Когда покупатель один, это:", a: ["Монополия", "Олигополия", "Монопсония", "Дуополия"], c: 2 }
            ]
        },
        3: { name: "Магнат", baseSpeed: 9, color: "#b388ff", speedInc: 0.6,
            questions: [
                { id: 21, q: "Что относится к интенсивным факторам роста?", a: ["Ввод новых земель", "Увеличение штата", "Повышение квалификации кадров", "Строительство новых заводов"], c: 2 },
                { id: 22, q: "Как называется ситуация, когда доходы бюджета превышают расходы?", a: ["Дефицит", "Профицит", "Стагнация", "Рецессия"], c: 1 },
                { id: 23, q: "Что такое государственный долг?", a: ["Сумма, которую государство должно внешним кредиторам", "Сумма, которую должны граждане", "Сумма налогов", "Сумма, которую должны банку"], c: 0 },
                { id: 24, q: "Изменение налогов и гос. расходов — это какая политика?", a: ["Монетарная", "Фискальная (бюджетно-налоговая)", "Социальная", "Внешнеэкономическая"], c: 1 },
                { id: 25, q: "Что такое номинальный ВВП?", a: ["ВВП в текущих ценах", "ВВП в ценах прошлого года", "ВВП с учетом инфляции", "ВВП на душу населения"], c: 0 },
                { id: 26, q: "Как называется продажа государственных предприятий частным лицам?", a: ["Национализация", "Приватизация", "Либерализация", "Инвестирование"], c: 1 },
                { id: 27, q: "К кому относится понятие 'экономически активное население'?", a: ["Все жители страны", "Пенсионеры и дети", "Занятые и безработные (активно ищущие)", "Только работающие"], c: 2 },
                { id: 28, q: "Что такое 'денежная масса'?", a: ["Общее количество денег в обращении", "Количество наличных денег", "Золтварез", "Бюджет страны"], c: 0 },
                { id: 29, q: "Что такое 'фритредерство'?", a: ["Ограничение импорта", "Свободная торговля", "Государственная монополия", "Контрабанда"], c: 1 },
                { id: 30, q: "Доход от фактора 'Капитал' это:", a: ["Рента", "Заработная плата", "Процент", "Прибыль"], c: 2 }
            ]
        },
        4: { name: "Эксперт", baseSpeed: 11, color: "#FF6347", speedInc: 0.7,
            questions: [
                { id: 31, q: "Что такое кривая Лаффера?", a: ["График зависимости налоговых поступлений от ставки налога", "Кривая производственных возможностей", "Кривая безразличия", "Кривая спроса"], c: 0 },
                { id: 32, q: "Что из перечисленного является признаком постиндустриального общества?", a: ["Преобладание сельского хозяйства", "Развитие сферы услуг", "Массовое промышленное производство", "Ручной труд"], c: 1 },
                { id: 33, q: "Что такое человеческий капитал?", a: ["Деньги, вложенные в образование", "Знания, умения и здоровье людей", "Количество работников на предприятии", "Основные фонды предприятия"], c: 1 },
                { id: 34, q: "Что такое фискальная политика?", a: ["Регулирование денежной массы", "Использование государственного бюджета для регулирования экономики", "Внешнеэкономическая деятельность", "Регулирование банковской системы"], c: 1 },
                { id: 35, q: "Что показывает индекс Джини?", a: ["Уровень инфляции", "Степень неравенства доходов", "Уровень безработицы", "Темпы роста ВВП"], c: 1 },
                { id: 36, q: "Что такое офшорная зона?", a: ["Территория с высокими налогами", "Территория со специальными условиями для бизнеса", "Зона свободной торговли", "Таможенный союз"], c: 1 },
                { id: 37, q: "Что такое валютный курс?", a: ["Цена иностранной валюты", "Процент по кредиту", "Ставка рефинансирования", "Уровень инфляции"], c: 0 },
                { id: 38, q: "Что такое диверсификация экономики?", a: ["Увеличение объема производства", "Расширение ассортимента продукции", "Уменьшение издержек", "Специализация на одном продукте"], c: 1 },
                { id: 39, q: "Что такое бюджетный дефицит?", a: ["Превышение расходов над доходами", "Превышение доходов над расходами", "Сбалансированный бюджет", "Государственный долг"], c: 0 },
                { id: 40, q: "Что такое олигополия?", a: ["Монополия одного продавца", "Много продавцов однородного товара", "Несколько крупных продавцов", "Один покупатель"], c: 2 }
            ]
        },
        5: { name: "Мировая экономика", baseSpeed: 13, color: "#9C27B0", speedInc: 0.9,
            questions: [
                { id: 41, q: "Что такое Всемирная торговая организация (ВТО)?", a: ["Организация, регулирующая мировую валютную систему", "Международная организация, устанавливающая правила торговли между странами", "Организация, предоставляющая кредиты развивающимся странам", "Объединение стран для совместного экономического развития"], c: 1 },
                { id: 42, q: "Что такое протекционизм в мировой торговле?", a: ["Политика свободной торговли", "Политика защиты внутреннего рынка от иностранной конкуренции", "Политика экспортных субсидий", "Политика снижения таможенных пошлин"], c: 1 },
                { id: 43, q: "Что такое сальдо торгового баланса?", a: ["Разница между экспортом и импортом товаров и услуг", "Разница между доходами и расходами государственного бюджета", "Разница между активами и пассивами страны", "Разница между сбережениями и инвестициями"], c: 0 },
                { id: 44, q: "Что такое международное разделение труда?", a: ["Распределение трудовых ресурсов между странами", "Специализация стран на производстве определенных товаров и услуг", "Миграция рабочей силы из одной страны в другую", "Обмен трудовыми ресурсами между странами"], c: 1 },
                { id: 45, q: "Что такое девальвация валюты?", a: ["Официальное снижение курса национальной валюты по отношению к иностранным валютам", "Повышение курса национальной валюты", "Стабилизация курса национальной валюты", "Замена национальной валюты на иностранную"], c: 0 },
                { id: 46, q: "Что такое транснациональная корпорация (ТНК)?", a: ["Компания, работающая только в одной стране", "Компания, имеющая филиалы в нескольких странах", "Государственная компания", "Компания, принадлежащая нескольким государствам"], c: 1 },
                { id: 47, q: "Что такое офшорная зона?", a: ["Территория с высокими налогами", "Территория со специальными условиями для ведения бизнеса (низкие налоги, упрощенные процедуры)", "Территория, где запрещена предпринимательская деятельность", "Территория, где действуют только государственные предприятия"], c: 1 },
                { id: 48, q: "Что такое валютные резервы страны?", a: ["Запасы иностранной валюты и золота, хранящиеся в центральном банке", "Запасы национальной валюты", "Запасы товаров для экспорта", "Запасы сырья и материалов"], c: 0 },
                { id: 49, q: "Что такое экономическая интеграция?", a: ["Процесс объединения экономик стран в единое хозяйственное пространство", "Процесс разделения экономик стран", "Процесс создания таможенных барьеров", "Процесс девальвации валюты"], c: 0 },
                { id: 50, q: "Что такое паритет покупательной способности (ППС)?", a: ["Соотношение между валютами разных стран, учитывающее разницу в ценах", "Соотношение между спросом и предложением на валюту", "Соотношение между экспортом и импортом", "Соотношение между инфляцией и безработицей"], c: 0 }
            ]
        }
    };

    const MAX_QUESTIONS = 10;
    const TOTAL_LEVELS = 5;
    const LEVEL_UNLOCK_COST = 10;

    // НОВЫЕ КОНСТАНТЫ
    const CHEST_COST = 30;
    const APPLE_CHEST_COST = 50;

    // Промокоды
    const AVAILABLE_PROMOCODES = {
    'фарм': { apples: 0, coins: 0, farmUnlock: true, name: 'Разблокировка фермы' },
    'змейка': { apples: 500, coins: 0, farmUnlock: false, name: 'Бонус разработчика' },
};

    // ЗЕЛЬЯ
    const POTIONS = {
        'double_apples': {
            name: 'Зелье x2 яблок',
            description: 'Удваивает количество собираемых яблок в фарм-режиме на 5 минут',
            price: 50,
            icon: '🧪',
            duration: 300,
            effect: 'doubleApples'
        },
        'demon_potion': {
            name: 'Зелье демона',
            description: 'На поле появляются дополнительные яблоки в фарм-режиме на 3 минуты',
            price: 80,
            icon: '👿',
            duration: 180,
            effect: 'extraApples'
        }
    };

    // НАСТРОЙКИ ЗВУКА ПО УМОЛЧАНИЮ
    let soundEnabled = true;
    let musicEnabled = false;
    let volumeLevel = 50;
    let newYearMode = false;

    // ОБНОВЛЕННЫЕ СКИНЫ
    const SKINS = {
        'default': { 
            name: 'Обычный (Зеленый)', 
            type: 'single', 
            color: '#4CAF50',
            rarity: 'common',
            price: 0
        },
        'red_gradient': { 
            name: 'Красный Градиент', 
            type: 'gradient', 
            colors: ['#FF0000', '#880000'],
            rarity: 'chromatic',
            price: 0
        },
        'tropical_diamond': { 
            name: 'Тропический Алмаз', 
            type: 'pattern', 
            colors: ['#00BCD4', '#FFEB3B', '#4CAF50', '#FF9800'],
            rarity: 'chromatic',
            price: 0
        },
        'rgb_cycle': { 
            name: 'RGB (Перелив)', 
            type: 'rgb_cycle', 
            colors: ['#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF'],
            rarity: 'chromatic',
            price: 0
        },
        'poisonous': { 
            name: 'Ядовитая змейка', 
            type: 'gradient', 
            colors: ['#00FF00', '#00AA00', '#008800'], 
            price: 150,
            rarity: 'rare'
        },
        'lawyer': { 
            name: 'Змейка юрист', 
            type: 'special', 
            color: '#000080',
            price: 500,
            rarity: 'epic',
            specialType: 'lawyer'
        },
        'dragon': { 
            name: 'Змей горыныч', 
            type: 'special', 
            color: '#8B0000',
            price: 1000,
            rarity: 'mythic',
            specialType: 'dragon'
        }
    };
    const CHEST_SKINS = ['red_gradient', 'tropical_diamond', 'rgb_cycle'];

    // ОБНОВЛЕННЫЕ СКИНЫ ДЛЯ ЯБЛОК С ТЕКСТУРОЙ
    const APPLE_SKINS = {
        'default': { 
            name: 'Обычное яблоко', 
            color: '#FF4444', 
            texture: true,
            pattern: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8) 2%, transparent 10%), radial-gradient(circle at 70% 70%, rgba(0,0,0,0.1) 2%, transparent 10%)',
            price: 0, 
            rarity: 'common' 
        },
        'golden': { 
            name: 'Золотое яблоко', 
            color: '#FFD700', 
            texture: true,
            pattern: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9) 2%, transparent 15%), linear-gradient(45deg, transparent 49%, rgba(255,215,0,0.3) 50%, transparent 51%)',
            price: 60, 
            effect: 'shine', 
            rarity: 'rare' 
        },
        'emerald': { 
            name: 'Изумрудное яблоко', 
            color: '#00FF00', 
            texture: true,
            pattern: 'repeating-radial-gradient(circle at 50% 50%, rgba(0,255,0,0.2) 0px, rgba(0,255,0,0.2) 2px, transparent 2px, transparent 4px)',
            price: 100, 
            effect: 'glow', 
            rarity: 'epic' 
        },
        'diamond': { 
            name: 'Алмазное яблоко', 
            color: '#00FFFF', 
            texture: true,
            pattern: 'linear-gradient(45deg, transparent 49%, rgba(255,255,255,0.5) 50%, transparent 51%), linear-gradient(-45deg, transparent 49%, rgba(255,255,255,0.5) 50%, transparent 51%)',
            price: 200, 
            effect: 'sparkle', 
            rarity: 'legendary' 
        },
        'matte': { 
            name: 'Матовое яблоко', 
            color: '#808080', 
            texture: true,
            pattern: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 2px, transparent 2px, transparent 4px)',
            price: 0, 
            rarity: 'common' 
        },
        'egg': { 
            name: 'Яблоко яйцо', 
            color: '#F0E68C', 
            texture: true,
            pattern: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.7) 5%, transparent 15%), radial-gradient(circle at 30% 70%, rgba(0,0,0,0.1) 5%, transparent 15%)',
            price: 0, 
            rarity: 'rare' 
        },
        'plant': { 
            name: 'Яблоко растение', 
            color: '#228B22', 
            texture: true,
            pattern: 'radial-gradient(circle at 50% 50%, rgba(0,255,0,0.3) 0%, transparent 70%), repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,100,0,0.1) 2px, rgba(0,100,0,0.1) 4px)',
            price: 0, 
            rarity: 'epic' 
        }
    };
    const APPLE_CHEST_SKINS = ['matte', 'egg', 'plant'];

    // ДАННЫЕ КЕЙСОВ
    const CHESTS = {
        'snake_chest': {
            name: 'Кейс змейки',
            description: 'Содержит случайный скин для змейки',
            price: CHEST_COST,
            icon: '🎁',
            type: 'snake',
            possibleRewards: CHEST_SKINS
        },
        'apple_chest': {
            name: 'Кейс яблок',
            description: 'Содержит случайный скин для яблока',
            price: APPLE_CHEST_COST,
            icon: '📦',
            type: 'apple',
            possibleRewards: APPLE_CHEST_SKINS
        }
    };

    // ОБЪЕКТ С ЗАДАНИЯМИ
    const DAILY_QUESTS = {
        eatApples: {
            id: 'eatApples',
            name: 'Съесть 50 яблок',
            description: 'Собери 50 яблок за сегодня',
            target: 50,
            reward: { apples: 100, coins: 10 },
            icon: '🍎'
        },
        buySkin: {
            id: 'buySkin',
            name: 'Купить новый скин',
            description: 'Приобрети любой новый скин в магазине',
            target: 1,
            reward: { apples: 50, coins: 5 },
            icon: '🎨'
        },
        openChest: {
            id: 'openChest',
            name: 'Прокрутить кейс',
            description: 'Открой любой кейс из инвентаря',
            target: 1,
            reward: { apples: 30, coins: 3 },
            icon: '🎁'
        }
    };

    // --- ПЕРЕМЕННЫЕ СОСТОЯНИЯ ---
    const canvas = document.getElementById('gc');
    const ctx = canvas.getContext('2d');
    let gridSize = 20;
    let tileCount = 17;

    let px, py, xv, yv, trail, tail, appleX, appleY;
    let friendship = 0, currentLevel = 1, levelProgress = 0, unlockedLevel = 1, nickname = '';
    let currentSpeed;
    let askedQuestions;

    let totalApplesCollected = 0;
    let coinsCollected = 0;
    let ownedSkins = ['default'];
    let activeSkin = 'default';
    let ownedAppleSkins = ['default'];
    let activeAppleSkin = 'default';
    let chestsOwned = {
        'snake_chest': 0,
        'apple_chest': 0
    };
    let potionsOwned = {
        'double_apples': 0,
        'demon_potion': 0
    };
    let activePotions = {};
    let bonusApples = [];
    let appleMultiplier = 1;
    
    let deviceMode = null;
    let isFarmLevelUnlocked = false;

    let isPaused = true;
    let gameLoopTimeout;
    let inputQueue = [];
    let frameCount = 0;

    // Профиль пользователя
    let profileCreationDate = null;
    let userAvatar = null;

    // Снежинки
    let snowflakes = [];
    let gameSnowflakes = [];

    // Пройденные уровни
    let completedLevels = {};

    // Ежедневные задания
    let dailyQuests = {
        date: null,
        questsProgress: {}
    };

    const controlsContainer = document.getElementById('controls-container');
    const gameStatsContent = document.getElementById('game-stats-content');

    // --- ФУНКЦИИ ДЛЯ ЗИМНЕГО РЕЖИМА (ОБНОВЛЕННЫЕ) ---
    function createSnowflake(isGame = false) {
        const snowflake = document.createElement('div');
        snowflake.className = isGame ? 'game-snowflake' : 'snowflake';
        
        const size = Math.random() * (isGame ? 4 : 8) + (isGame ? 2 : 4);
        const startX = isGame ? 
            (Math.random() > 0.5 ? -size : canvas.width + size) : 
            Math.random() * window.innerWidth;
        const startY = isGame ? Math.random() * canvas.height * 0.2 : -size;
        
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${startX}px`;
        snowflake.style.top = `${startY}px`;
        snowflake.style.opacity = Math.random() * 0.7 + 0.3;
        
        if (isGame) {
            document.getElementById('game-wrapper').appendChild(snowflake);
            gameSnowflakes.push({
                element: snowflake,
                x: startX,
                y: startY,
                speed: Math.random() * 1.5 + 0.5,
                sway: Math.random() * 2 - 1,
                swaySpeed: Math.random() * 0.05 + 0.02
            });
        } else {
            document.body.appendChild(snowflake);
            snowflakes.push({
                element: snowflake,
                x: startX,
                y: startY,
                speed: Math.random() * 2 + 1,
                sway: Math.random() * 3 - 1.5,
                swaySpeed: Math.random() * 0.03 + 0.01
            });
        }
        
        return snowflake;
    }

    function updateSnowflakes() {
        if (!newYearMode) return;
        
        snowflakes.forEach((snowflake, index) => {
            snowflake.y += snowflake.speed;
            snowflake.x += Math.sin(Date.now() * snowflake.swaySpeed) * snowflake.sway;
            
            snowflake.element.style.top = `${snowflake.y}px`;
            snowflake.element.style.left = `${snowflake.x}px`;
            
            if (snowflake.y > window.innerHeight) {
                snowflake.element.remove();
                snowflakes.splice(index, 1);
                createSnowflake(false);
            }
        });
        
        if (!isPaused) {
            gameSnowflakes.forEach((snowflake, index) => {
                snowflake.y += snowflake.speed;
                snowflake.x += Math.sin(Date.now() * snowflake.swaySpeed) * snowflake.sway;
                
                const gameRect = document.getElementById('game-wrapper').getBoundingClientRect();
                const isOnLeft = snowflake.x < gameRect.left;
                const isOnRight = snowflake.x > gameRect.right;
                
                if (isOnLeft || isOnRight) {
                    snowflake.element.style.top = `${snowflake.y}px`;
                    snowflake.element.style.left = `${snowflake.x}px`;
                }
                
                if (snowflake.y > gameRect.bottom) {
                    snowflake.element.remove();
                    gameSnowflakes.splice(index, 1);
                    createSnowflake(true);
                }
            });
            
            if (gameSnowflakes.length < 20 && Math.random() < 0.1) {
                createSnowflake(true);
            }
        }
        
        requestAnimationFrame(updateSnowflakes);
    }

    function createWreaths() {
        const buttons = document.querySelectorAll('.main-menu button, .level-select button');
        buttons.forEach(button => {
            if (button.querySelector('.wreath')) return;
            
            const wreath = document.createElement('div');
            wreath.className = 'wreath';
            wreath.style.top = `${Math.random() * 20 - 10}px`;
            wreath.style.left = `${Math.random() * 40 - 20}px`;
            button.style.position = 'relative';
            button.appendChild(wreath);
            
            const wreath2 = document.createElement('div');
            wreath2.className = 'wreath';
            wreath2.style.top = `${Math.random() * 20 - 10}px`;
            wreath2.style.right = `${Math.random() * 40 - 20}px`;
            wreath2.style.left = 'auto';
            button.appendChild(wreath2);
        });
    }

    // Новые новогодние украшения (без персонажей на поле)
    function createNewYearDecorations() {
        const gameWrapper = document.getElementById('game-wrapper');
        
        // Гирлянда вокруг поля
        const garlandTop = document.createElement('div');
        garlandTop.className = 'newyear-decoration garland';
        garlandTop.style.cssText = `
            top: -10px;
            left: 0;
            width: 100%;
            height: 20px;
            background: linear-gradient(90deg, 
                #ff0000 0%, #ff9900 25%, 
                #ffff00 50%, #00ff00 75%, 
                #00ffff 100%);
            border-radius: 10px;
            opacity: 0.7;
            box-shadow: 0 0 10px currentColor;
            animation: garlandTwinkle 2s infinite alternate;
        `;
        gameWrapper.appendChild(garlandTop);
        
        const garlandBottom = document.createElement('div');
        garlandBottom.className = 'newyear-decoration garland';
        garlandBottom.style.cssText = `
            bottom: -10px;
            left: 0;
            width: 100%;
            height: 20px;
            background: linear-gradient(90deg, 
                #00ffff 0%, #00ff00 25%, 
                #ffff00 50%, #ff9900 75%, 
                #ff0000 100%);
            border-radius: 10px;
            opacity: 0.7;
            box-shadow: 0 0 10px currentColor;
            animation: garlandTwinkle 2s infinite alternate reverse;
        `;
        gameWrapper.appendChild(garlandBottom);
        
        const garlandLeft = document.createElement('div');
        garlandLeft.className = 'newyear-decoration garland';
        garlandLeft.style.cssText = `
            top: 0;
            left: -10px;
            width: 20px;
            height: 100%;
            background: linear-gradient(0deg, 
                #ff0000 0%, #ff9900 25%, 
                #ffff00 50%, #00ff00 75%, 
                #00ffff 100%);
            border-radius: 10px;
            opacity: 0.7;
            box-shadow: 0 0 10px currentColor;
            animation: garlandTwinkle 3s infinite alternate;
        `;
        gameWrapper.appendChild(garlandLeft);
        
        const garlandRight = document.createElement('div');
        garlandRight.className = 'newyear-decoration garland';
        garlandRight.style.cssText = `
            top: 0;
            right: -10px;
            width: 20px;
            height: 100%;
            background: linear-gradient(0deg, 
                #00ffff 0%, #00ff00 25%, 
                #ffff00 50%, #ff9900 75%, 
                #ff0000 100%);
            border-radius: 10px;
            opacity: 0.7;
            box-shadow: 0 0 10px currentColor;
            animation: garlandTwinkle 3s infinite alternate reverse;
        `;
        gameWrapper.appendChild(garlandRight);
        
        // Новогодние шары по углам
        const colors = ['#ff0000', '#00ff00', '#ffff00', '#00ffff', '#ff00ff', '#ff9900'];
        for (let i = 0; i < 6; i++) {
            const ball = document.createElement('div');
            ball.className = 'newyear-decoration christmas-ball';
            ball.style.cssText = `
                ${i < 2 ? 'top' : 'bottom'}: ${10 + (i % 2) * 30}px;
                ${i % 2 === 0 ? 'left' : 'right'}: ${10 + Math.floor(i/2) * 30}px;
                background-color: ${colors[i]};
                animation-delay: ${i * 0.5}s;
            `;
            gameWrapper.appendChild(ball);
        }
        
        // Снежинки на поле
        for (let i = 0; i < 30; i++) {
            setTimeout(() => createSnowflake(true), Math.random() * 2000);
        }
    }

    function applyNewYearMode() {
        if (newYearMode) {
            document.body.classList.add('newyear-mode');
            
            for (let i = 0; i < 50; i++) {
                setTimeout(() => createSnowflake(false), Math.random() * 1000);
            }
            
            setTimeout(createWreaths, 100);
            
            createNewYearDecorations();
            
            requestAnimationFrame(updateSnowflakes);
        } else {
            document.body.classList.remove('newyear-mode');
            
            snowflakes.forEach(s => s.element.remove());
            snowflakes = [];
            
            gameSnowflakes.forEach(s => s.element.remove());
            gameSnowflakes = [];
            
            document.querySelectorAll('.wreath').forEach(w => w.remove());
            
            document.querySelectorAll('.newyear-decoration').forEach(d => d.remove());
        }
    }

    // --- ФУНКЦИИ ДЛЯ ЗЕЛИЙ ---
    function updateActivePotionsDisplay() {
        const container = document.querySelector('#game-wrapper');
        let display = container.querySelector('.active-effect');
        
        if (!display && Object.keys(activePotions).length > 0) {
            display = document.createElement('div');
            display.className = 'active-effect';
            container.appendChild(display);
        }
        
        if (display && Object.keys(activePotions).length === 0) {
            display.remove();
            return;
        }
        
        if (display) {
            let html = '';
            Object.entries(activePotions).forEach(([potionId, data]) => {
                const potion = POTIONS[potionId];
                const timeLeft = Math.max(0, Math.ceil((data.expires - Date.now()) / 1000));
                html += `<span>${potion.icon} ${timeLeft}с</span>`;
            });
            display.innerHTML = html;
        }
    }

    function activatePotion(potionId) {
        const potion = POTIONS[potionId];
        if (!potion || potionsOwned[potionId] <= 0) return;
        
        if (currentLevel !== 0) {
            alert('❌ Зелья можно использовать только в фарм-режиме!');
            return;
        }
        
        potionsOwned[potionId]--;
        
        activePotions[potionId] = {
            expires: Date.now() + potion.duration * 1000,
            effect: potion.effect
        };
        
        if (potionId === 'double_apples') {
            appleMultiplier = 2;
        } else if (potionId === 'demon_potion') {
            spawnBonusApples(3);
        }
        
        setTimeout(() => {
            if (activePotions[potionId]) {
                delete activePotions[potionId];
                
                if (potionId === 'double_apples') {
                    appleMultiplier = 1;
                } else if (potionId === 'demon_potion') {
                    removeBonusApples();
                }
                
                updateActivePotionsDisplay();
                saveProgress();
            }
        }, potion.duration * 1000);
        
        updateActivePotionsDisplay();
        saveProgress();
        showInventory();
        alert(`✅ Зелье "${potion.name}" активировано!`);
    }

    function spawnBonusApples(count) {
        for (let i = 0; i < count; i++) {
            let attempts = 0;
            let valid = false;
            let bx, by;
            
            while (!valid && attempts < 100) {
                bx = Math.floor(Math.random() * tileCount);
                by = Math.floor(Math.random() * tileCount);
                valid = true;
                
                for (let t of trail) {
                    if (t.x === bx && t.y === by) {
                        valid = false;
                        break;
                    }
                }
                
                if (bx === appleX && by === appleY) {
                    valid = false;
                }
                
                for (let apple of bonusApples) {
                    if (apple.x === bx && apple.y === by) {
                        valid = false;
                        break;
                    }
                }
                
                attempts++;
            }
            
            if (valid) {
                bonusApples.push({ x: bx, y: by });
            }
        }
    }

    function removeBonusApples() {
        bonusApples = [];
    }

    function drawBonusApples() {
        bonusApples.forEach(apple => {
            const skin = APPLE_SKINS[activeAppleSkin] || APPLE_SKINS['default'];
            let cx = apple.x * gridSize + gridSize / 2;
            let cy = apple.y * gridSize + gridSize / 2;
            const radius = gridSize / 2 - 2;
            
            ctx.fillStyle = '#FF69B4';
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
            
            const pulse = Math.sin(Date.now() * 0.005) * 0.2 + 0.8;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(cx, cy, radius * pulse, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // --- ФУНКЦИИ ПРОФИЛЯ ПОЛЬЗОВАТЕЛЯ ---
    function updateProfile() {
        document.getElementById('profile-nickname').textContent = nickname;
        document.getElementById('profile-apples').textContent = totalApplesCollected;
        document.getElementById('profile-coins').textContent = coinsCollected;
        document.getElementById('profile-friendship').textContent = friendship + '%';
        document.getElementById('profile-level').textContent = currentLevel;
        
        if (profileCreationDate) {
            const date = new Date(profileCreationDate);
            document.getElementById('profile-creation-date').textContent = 
                date.toLocaleDateString('ru-RU');
        }
        
        // Обновляем инициалы аватарки
        const initials = nickname ? nickname.charAt(0).toUpperCase() : '?';
        document.getElementById('avatar-initials').textContent = initials;
        
        // Показываем аватарку если есть
        const avatarImg = document.getElementById('avatar-img');
        if (userAvatar) {
            avatarImg.src = userAvatar;
            avatarImg.style.display = 'block';
            document.getElementById('avatar-initials').style.display = 'none';
        } else {
            avatarImg.style.display = 'none';
            document.getElementById('avatar-initials').style.display = 'flex';
        }
    }

    function changeNickname() {
        const newNick = prompt("Введите новый никнейм (от 3 до 15 символов):", nickname);
        if (newNick && newNick.length >= 3 && newNick.length <= 15) {
            nickname = newNick;
            document.getElementById('player-nickname').textContent = nickname;
            updateProfile();
            saveProgress();
            alert("✅ Никнейм успешно изменен!");
        } else if (newNick) {
            alert("❌ Никнейм должен быть от 3 до 15 символов.");
        }
    }

    function setupAvatarUpload() {
        const avatarUpload = document.getElementById('avatar-upload');
        avatarUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                if (file.size > 2 * 1024 * 1024) {
                    alert("❌ Файл слишком большой! Максимальный размер - 2MB.");
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(event) {
                    userAvatar = event.target.result;
                    localStorage.setItem('snakeUserAvatar', userAvatar);
                    updateProfile();
                    saveProgress();
                    alert("✅ Аватарка успешно загружена!");
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // --- ОБНОВЛЕННАЯ ФУНКЦИЯ ДРУЖБЫ ---
    function getFriendshipRange() {
        switch(currentLevel) {
            case 1: return { min: 0, max: 100 };
            case 2: return { min: 100, max: 200 };
            case 3: return { min: 200, max: 300 };
            case 4: return { min: 300, max: 400 };
            case 5: return { min: 400, max: 500 };
            default: return { min: 0, max: 100 };
        }
    }

    function changeFriendship(amt) {
        const range = getFriendshipRange();
        
        if (amt > 0 && friendship < range.min) {
            friendship = range.min;
        }
        
        friendship += amt;
        
        if (friendship < range.min) friendship = range.min;
        if (friendship > range.max) friendship = range.max;
        
        updateFriendshipUI();
    }

    function updateFriendshipUI() {
        const range = getFriendshipRange();
        const displayValue = friendship - range.min;
        const percentage = Math.min(100, Math.max(0, (displayValue / (range.max - range.min)) * 100));
        
        document.getElementById('f-val').innerText = friendship;
        document.getElementById('friendship-min').innerText = range.min;
        document.getElementById('friendship-max').innerText = range.max;
        document.getElementById('friendship-fill').style.width = percentage + '%';
    }

    // --- ОБНОВЛЕННАЯ ФУНКЦИЯ ПРОИГРЫША ---
    function restartLevel() {
        hideAllModals();
        startLevel(currentLevel);
    }

    // --- ЛИДЕРБОРД ---
    function updateLeaderboard() {
        try {
            let leaderboard = JSON.parse(localStorage.getItem(LEADERBOARD_DB_NAME)) || [];
            
            let existingIndex = leaderboard.findIndex(entry => entry.nickname === nickname);
            
            if (existingIndex !== -1) {
                leaderboard[existingIndex].apples = Math.max(leaderboard[existingIndex].apples, totalApplesCollected);
                leaderboard[existingIndex].friendship = Math.max(leaderboard[existingIndex].friendship, friendship);
                leaderboard[existingIndex].lastUpdated = Date.now();
            } else {
                leaderboard.push({
                    nickname: nickname,
                    apples: totalApplesCollected,
                    friendship: friendship,
                    lastUpdated: Date.now()
                });
            }
            
            leaderboard.sort((a, b) => b.apples - a.apples);
            leaderboard = leaderboard.slice(0, 30);
            
            localStorage.setItem(LEADERBOARD_DB_NAME, JSON.stringify(leaderboard));
        } catch (error) {
            console.error('Ошибка при обновлении лидерборда:', error);
        }
    }

    function showLeaderboard() {
        hideAllModals();
        isPaused = true;
        
        try {
            let leaderboard = JSON.parse(localStorage.getItem(LEADERBOARD_DB_NAME)) || [];
            
            let applesSorted = [...leaderboard].sort((a, b) => b.apples - a.apples);
            let friendshipSorted = [...leaderboard].sort((a, b) => b.friendship - a.friendship);
            
            const applesBody = document.getElementById('leaderboard-apples-body');
            applesBody.innerHTML = '';
            
            applesSorted.forEach((player, index) => {
                const row = document.createElement('tr');
                if (player.nickname === nickname) {
                    row.className = 'current-player';
                }
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${player.nickname}</td>
                    <td>${player.apples}</td>
                    <td>${player.friendship}%</td>
                `;
                applesBody.appendChild(row);
            });
            
            const friendshipBody = document.getElementById('leaderboard-friendship-body');
            friendshipBody.innerHTML = '';
            
            friendshipSorted.forEach((player, index) => {
                const row = document.createElement('tr');
                if (player.nickname === nickname) {
                    row.className = 'current-player';
                }
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${player.nickname}</td>
                    <td>${player.friendship}%</td>
                    <td>${player.apples}</td>
                `;
                friendshipBody.appendChild(row);
            });
            
        } catch (error) {
            console.error('Ошибка при загрузке лидерборда:', error);
        }
        
        document.getElementById('leaderboard-modal').style.display = 'flex';
    }

    function switchLeaderboardTab(tab) {
        document.querySelectorAll('.leaderboard-tab').forEach(btn => {
            btn.classList.remove('active');
        });
        
        if (tab === 'apples') {
            document.querySelectorAll('.leaderboard-tab')[0].classList.add('active');
            document.getElementById('leaderboard-apples-table').style.display = 'table';
            document.getElementById('leaderboard-friendship-table').style.display = 'none';
        } else {
            document.querySelectorAll('.leaderboard-tab')[1].classList.add('active');
            document.getElementById('leaderboard-apples-table').style.display = 'none';
            document.getElementById('leaderboard-friendship-table').style.display = 'table';
        }
    }

    // --- АДМИН-ПАНЕЛЬ ФУНКЦИИ ---
    function showAdminPanel() {
        hideAllModals();
        document.getElementById('admin-password-modal').style.display = 'flex';
    }

    function checkAdminPassword() {
        const password = document.getElementById('admin-password-input').value;
        if (password === 'Timurka448') {
            document.getElementById('admin-password-modal').style.display = 'none';
            document.getElementById('admin-panel-modal').style.display = 'flex';
        } else {
            alert('❌ Неверный пароль!');
            showMainMenu();
        }
    }

    function adminAddApples() {
        const amount = parseInt(document.getElementById('admin-apples-amount').value);
        if (amount > 0) {
            totalApplesCollected += amount;
            updateUI();
            saveProgress();
            alert(`✅ Добавлено ${amount} яблок!`);
        }
    }

    function adminAddCoins() {
        const amount = parseInt(document.getElementById('admin-coins-amount').value);
        if (amount > 0) {
            coinsCollected += amount;
            updateUI();
            saveProgress();
            alert(`✅ Добавлено ${amount} монет!`);
        }
    }

    function adminAddSnakeSkin() {
        const skinId = document.getElementById('admin-snake-skin').value;
        if (!ownedSkins.includes(skinId)) {
            ownedSkins.push(skinId);
        }
        activeSkin = skinId;
        updateUI();
        saveProgress();
        alert(`✅ Скин "${SKINS[skinId].name}" выдан и активирован!`);
    }

    function adminAddAppleSkin() {
        const skinId = document.getElementById('admin-apple-skin').value;
        if (!ownedAppleSkins.includes(skinId)) {
            ownedAppleSkins.push(skinId);
        }
        activeAppleSkin = skinId;
        updateUI();
        saveProgress();
        alert(`✅ Скин яблока "${APPLE_SKINS[skinId].name}" выдан и активирован!`);
    }

    function adminAddChests() {
        const amount = parseInt(document.getElementById('admin-chests-amount').value);
        if (amount > 0) {
            chestsOwned['snake_chest'] += amount;
            updateUI();
            saveProgress();
            alert(`✅ Добавлено ${amount} сундуков!`);
        }
    }

    function adminUnlockAll() {
        unlockedLevel = TOTAL_LEVELS;
        
        Object.keys(SKINS).forEach(skinId => {
            if (!ownedSkins.includes(skinId)) {
                ownedSkins.push(skinId);
            }
        });
        
        Object.keys(APPLE_SKINS).forEach(skinId => {
            if (!ownedAppleSkins.includes(skinId)) {
                ownedAppleSkins.push(skinId);
            }
        });
        
        isFarmLevelUnlocked = true;
        
        updateUI();
        saveProgress();
        alert('✅ Всё разблокировано!');
    }

    function adminMaxStats() {
        totalApplesCollected = 9999;
        coinsCollected = 999;
        friendship = 100;
        unlockedLevel = TOTAL_LEVELS;
        chestsOwned = {
            'snake_chest': 50,
            'apple_chest': 50
        };
        
        updateUI();
        saveProgress();
        alert('✅ Максимальные статы установлены!');
    }

    // НОВАЯ ФУНКЦИЯ ДЛЯ СБРОСА ПРОГРЕССА ВСЕХ ИГРОКОВ
    function adminResetAllPlayers() {
        if (confirm("⚠️ ВНИМАНИЕ!\n\nВы уверены, что хотите сбросить прогресс ВСЕХ игроков?\n\nЭто действие:\n• Удалит все сохранения игроков\n• Сбросит лидерборд\n• Нельзя отменить!")) {
            // Очищаем все сохранения игры
            localStorage.removeItem(DB_NAME);
            localStorage.removeItem(LEADERBOARD_DB_NAME);
            localStorage.removeItem('snakeUserAvatar');
            localStorage.removeItem('dailyQuests');
            
            // Также очищаем старые версии сохранений на всякий случай
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith('snakeEcoSave') || key.startsWith('snakeEcoLeaderboard')) {
                    localStorage.removeItem(key);
                }
            });
            
            alert("✅ Прогресс всех игроков успешно сброшен!\n\nСтраница будет перезагружена.");
            setTimeout(() => {
                location.reload();
            }, 2000);
        }
    }

    // --- ЗВУКОВЫЕ ФУНКЦИИ ---
    function updateAudioSettings() {
    const volume = soundEnabled ? volumeLevel / 100 : 0;
    const musicVolume = musicEnabled ? volumeLevel / 100 : 0;
    
    // Добавьте chestOpenSound в массив
    const sounds = ['crunchSound', 'clickSound', 'buttonSound', 'crunchSound2', 'smoothClick', 'chestOpenSound'];
    sounds.forEach(soundId => {
        const sound = document.getElementById(soundId);
        if (sound) sound.volume = volume;
    });
    
    const music = document.getElementById('backgroundMusic');
    if (music) {
        music.volume = musicVolume;
        if (musicEnabled && !music.paused && document.visibilityState === 'visible') {
            music.play().catch(e => console.log("Музыка не воспроизведена: ", e));
        } else if (!musicEnabled) {
            music.pause();
        }
    }
}

    function playSound(soundId, useSmooth = false) {
        if (!soundEnabled) return;
        
        try {
            const sound = document.getElementById(soundId);
            if (!sound) return;
            
            sound.currentTime = 0;
            sound.volume = volumeLevel / 100;
            sound.play().catch(e => console.log("Звук не воспроизведен: ", e));
        } catch (e) {
            console.log("Ошибка воспроизведения звука:", e);
        }
    }

    function playChestOpenSound() {
    if (!soundEnabled) return;
    
    try {
        const sound = document.getElementById('chestOpenSound');
        if (!sound) return;
        
        sound.currentTime = 0;
        sound.volume = volumeLevel / 100;
        sound.play().catch(e => console.log("Звук кейса не воспроизведен: ", e));
    } catch (e) {
        console.log("Ошибка воспроизведения звука кейса:", e);
    }
}

    function playCrunchSound() {
        if (Math.random() > 0.5) {
            playSound('crunchSound');
        } else {
            playSound('crunchSound2');
        }
    }

    function playClickSound() {
        if (Math.random() > 0.5) {
            playSound('clickSound');
        } else {
            playSound('smoothClick');
        }
    }

    function playButtonSound() {
        playSound('buttonSound');
    }

    document.addEventListener('click', function(e) {
        if ((e.target.tagName === 'BUTTON' || e.target.classList.contains('c-btn')) && soundEnabled) {
            playButtonSound();
        }
    }, true);

    // --- СИСТЕМА СОХРАНЕНИЯ ---
    function saveProgress() {
        const data = {
            nickname: nickname,
            unlockedLevel: unlockedLevel,
            friendship: friendship,

            totalApplesCollected: totalApplesCollected,
            coinsCollected: coinsCollected,
            ownedSkins: ownedSkins,
            activeSkin: activeSkin,
            ownedAppleSkins: ownedAppleSkins,
            activeAppleSkin: activeAppleSkin,
            chestsOwned: chestsOwned,
            potionsOwned: potionsOwned,
            deviceMode: deviceMode,
            isFarmLevelUnlocked: isFarmLevelUnlocked,
            soundEnabled: soundEnabled,
            musicEnabled: musicEnabled,
            volumeLevel: volumeLevel,
            newYearMode: newYearMode,
            completedLevels: completedLevels,
            profileCreationDate: profileCreationDate || new Date().toISOString(),
            userAvatar: userAvatar,
            gameState: isPaused ? null : {
                currentLevel, levelProgress, askedQuestions, px, py, xv, yv, trail, tail
            }
        };
        localStorage.setItem(DB_NAME, JSON.stringify(data));
        
        if (nickname) {
            updateLeaderboard();
        }
    }

    function loadProgress() {
        const data = localStorage.getItem(DB_NAME);
        if (data) {
            const parsed = JSON.parse(data);
            nickname = parsed.nickname;
            unlockedLevel = parsed.unlockedLevel || 1;
            friendship = parsed.friendship || 0;
            totalApplesCollected = parsed.totalApplesCollected || 0;
            coinsCollected = parsed.coinsCollected || 0;
            ownedSkins = parsed.ownedSkins || ['default'];
            activeSkin = parsed.activeSkin || 'default';
            usedPromoCodes = parsed.usedPromoCodes || [];
            ownedAppleSkins = parsed.ownedAppleSkins || ['default'];
            activeAppleSkin = parsed.activeAppleSkin || 'default';
            chestsOwned = parsed.chestsOwned || {
                'snake_chest': 0,
                'apple_chest': 0
            };
            potionsOwned = parsed.potionsOwned || {
                'double_apples': 0,
                'demon_potion': 0
            };
            deviceMode = parsed.deviceMode || null;
            isFarmLevelUnlocked = parsed.isFarmLevelUnlocked || false;
            
            soundEnabled = parsed.soundEnabled !== undefined ? parsed.soundEnabled : true;
            musicEnabled = parsed.musicEnabled !== undefined ? parsed.musicEnabled : false;
            volumeLevel = parsed.volumeLevel !== undefined ? parsed.volumeLevel : 50;
            newYearMode = parsed.newYearMode !== undefined ? parsed.newYearMode : false;
            
            completedLevels = parsed.completedLevels || {};
            profileCreationDate = parsed.profileCreationDate || new Date().toISOString();
            userAvatar = parsed.userAvatar || localStorage.getItem('snakeUserAvatar');
            
            updateAudioSettings();
            applyNewYearMode();
            updateSettingsUI();

            if (parsed.gameState) {
                currentLevel = parsed.gameState.currentLevel;
                levelProgress = parsed.gameState.levelProgress;
                askedQuestions = parsed.gameState.askedQuestions;
                px = parsed.gameState.px;
                py = parsed.gameState.py;
                xv = parsed.gameState.xv;
                yv = parsed.gameState.yv;
                trail = parsed.gameState.trail;
                tail = parsed.gameState.tail;
                isPaused = true;

                updateSpeed();
                drawGame();
            } else {
                currentLevel = 1;
            }

            document.getElementById('player-nickname').innerText = nickname;
        }
        updateUI();
        updateProfile();
    }

    function showResetConfirm() {
        hideAllModals();
        document.getElementById('reset-confirm-modal').style.display = 'flex';
    }

    function resetProgress() {
        if (confirm("Вы уверены? Это полностью сбросит весь ваш прогресс (уровни, монеты, яблоки, скины)!")) {
            localStorage.removeItem(DB_NAME);
            
            let leaderboard = JSON.parse(localStorage.getItem(LEADERBOARD_DB_NAME)) || [];
            leaderboard = leaderboard.filter(entry => entry.nickname !== nickname);
            localStorage.setItem(LEADERBOARD_DB_NAME, JSON.stringify(leaderboard));
            
            location.reload();
        } else {
            showSettings();
        }
    }

    function showPromoCodes() {
         updateUsedPromoCodesDisplay(); // Обновляем список использованных
        hideAllModals();
        isPaused = true;
        document.getElementById('promo-code-input').value = '';
        document.getElementById('promo-modal').style.display = 'flex';
    }

function activatePromoCode() {
    const input = document.getElementById('promo-code-input').value.trim().toLowerCase();
    
    if (!input) {
        alert('❌ Введите промокод!');
        return;
    }
    
    // Проверяем, использован ли уже промокод
    if (usedPromoCodes.includes(input)) {
        alert('❌ Этот промокод уже был использован!');
        updateUsedPromoCodesDisplay();
        return;
    }
    
    const promo = AVAILABLE_PROMOCODES[input];
    if (!promo) {
        alert('❌ Неверный промокод!');
        return;
    }
    
    // Активируем промокод
    let message = '✅ Промокод активирован!\n\n';
    let gotReward = false;
    
    if (promo.apples > 0) {
        totalApplesCollected += promo.apples;
        message += `+${promo.apples} 🍎\n`;
        gotReward = true;
    }
    
    if (promo.coins > 0) {
        coinsCollected += promo.coins;
        message += `+${promo.coins} 🪙\n`;
        gotReward = true;
    }
    
    if (promo.farmUnlock && !isFarmLevelUnlocked) {
        isFarmLevelUnlocked = true;
        message += '✨ Уровень Фарма разблокирован!\n';
        gotReward = true;
    }
    
    if (!gotReward) {
        message += 'Но ничего не получено...';
    }
    
    // Добавляем промокод в использованные
    usedPromoCodes.push(input);
saveProgress();
    
    // Показываем анимацию
    const promoBtn = document.querySelector('#promo-modal .btn-primary');
    const originalText = promoBtn.innerHTML;
    promoBtn.innerHTML = '🎉 УСПЕХ! 🎉';
    promoBtn.style.background = '#4CAF50';
    promoBtn.style.transform = 'scale(1.1)';
    
    setTimeout(() => {
        promoBtn.innerHTML = originalText;
        promoBtn.style.background = '';
        promoBtn.style.transform = '';
    }, 1000);
    
    alert(message);
    
    // Обновляем UI и сохраняем
    updateUI();
    updateUsedPromoCodesDisplay();
    saveProgress();
    
    // Очищаем поле ввода
    document.getElementById('promo-code-input').value = '';
}

// ДОБАВИТЬ ЭТУ ФУНКЦИЮ:
function togglePromoCodesList() {
    const list = document.getElementById('used-promo-codes-list');
    const button = event.target;
    
    if (list.style.display === 'none' || !list.style.display) {
        list.style.display = 'block';
        button.innerHTML = '▲ Скрыть использованные промокоды';
    } else {
        list.style.display = 'none';
        button.innerHTML = '▼ Показать использованные промокоды';
    }
}

// ДОБАВИТЬ ЭТУ ФУНКЦИЮ:
function updateUsedPromoCodesDisplay() {
    const listElement = document.getElementById('used-promo-codes-list');
    if (!listElement) return;
    
    if (usedPromoCodes.length === 0) {
        listElement.innerHTML = '<p style="color: #aaa; font-size: 0.9em; text-align: center; padding: 10px;">Вы еще не использовали промокоды</p>';
        return;
    }
    
    let html = '<div style="margin-top: 10px; max-height: 150px; overflow-y: auto;">';
    usedPromoCodes.forEach((code, index) => {
        const promo = AVAILABLE_PROMOCODES[code] || {};
        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid #444; background: rgba(0,0,0,0.2); border-radius: 5px; margin-bottom: 5px;">
                <span style="color: #4CAF50; font-weight: bold;">${index + 1}. ${code}</span>
                <span style="color: #FFD700; font-size: 0.9em;">
                    ${promo.apples ? `🍎${promo.apples}` : ''} 
                    ${promo.coins ? `🪙${promo.coins}` : ''}
                    ${promo.farmUnlock ? '🔓 Ферма' : ''}
                </span>
            </div>
        `;
    });
    html += '</div>';
    
    listElement.innerHTML = html;
}

    function showSettings() {
        hideAllModals();
        isPaused = true;
        updateSettingsUI();
        document.getElementById('settings-modal').style.display = 'flex';
    }

    function updateSettingsUI() {
        document.getElementById('volume-slider').min = 0;
        document.getElementById('volume-slider').max = 100;
        document.getElementById('volume-slider').value = volumeLevel;
        document.getElementById('volume-value').textContent = volumeLevel + '%';
        document.getElementById('music-toggle').checked = musicEnabled;
        document.getElementById('sound-toggle').checked = soundEnabled;
        document.getElementById('newyear-toggle').checked = newYearMode;
    }

    function saveSettings() {
        volumeLevel = parseInt(document.getElementById('volume-slider').value);
        volumeLevel = Math.max(0, Math.min(100, volumeLevel));
        
        musicEnabled = document.getElementById('music-toggle').checked;
        soundEnabled = document.getElementById('sound-toggle').checked;
        newYearMode = document.getElementById('newyear-toggle').checked;
        
        updateAudioSettings();
        applyNewYearMode();
        saveProgress();
        alert('✅ Настройки сохранены!');
        showMainMenu();
    }

    function goHome() {
        isPaused = true;
        clearTimeout(gameLoopTimeout);
        showMainMenu();
    }

    // --- ФУНКЦИИ ДЛЯ МАГАЗИНА ---
    function switchShopTab(tab) {
        document.querySelectorAll('.shop-tab').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelectorAll('.shop-content').forEach(content => {
            content.classList.remove('active');
        });
        
        if (tab === 'skins') {
            document.querySelectorAll('.shop-tab')[0].classList.add('active');
            document.getElementById('skins-tab-content').classList.add('active');
        } else if (tab === 'chests') {
            document.querySelectorAll('.shop-tab')[1].classList.add('active');
            document.getElementById('chests-tab-content').classList.add('active');
        } else {
            document.querySelectorAll('.shop-tab')[2].classList.add('active');
            document.getElementById('potions-tab-content').classList.add('active');
        }
    }
    function updateUsedPromoCodesDisplay() {
    const listElement = document.getElementById('used-promo-codes-list');
    if (!listElement) {
        console.log("Элемент used-promo-codes-list не найден!");
        return;
    }
    
    console.log("Обновляем список промокодов. Использовано:", usedPromoCodes); // Для отладки
    
    if (usedPromoCodes.length === 0) {
        listElement.innerHTML = '<p style="color: #aaa; font-size: 0.9em; text-align: center; padding: 10px;">Вы еще не использовали промокоды</p>';
        return;
    }
    
    let html = '<div style="margin-top: 10px; max-height: 150px; overflow-y: auto;">';
    usedPromoCodes.forEach((code, index) => {
        const promo = AVAILABLE_PROMOCODES[code] || {};
        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid #444; background: rgba(0,0,0,0.2); border-radius: 5px; margin-bottom: 5px;">
                <span style="color: #4CAF50; font-weight: bold;">${index + 1}. ${code}</span>
                <span style="color: #FFD700; font-size: 0.9em;">
                    ${promo.apples ? `🍎${promo.apples}` : ''} 
                    ${promo.coins ? `🪙${promo.coins}` : ''}
                    ${promo.farmUnlock ? '🔓 Ферма' : ''}
                </span>
            </div>
        `;
    });
    html += '</div>';
    
    listElement.innerHTML = html;
}

    function showShop() {
        hideAllModals();
        isPaused = true;

        document.getElementById('shop-apples-count').innerText = totalApplesCollected;
        document.getElementById('shop-coins-count').innerText = coinsCollected;

        const snakeSkinsGrid = document.getElementById('snake-skins-shop-grid');
        snakeSkinsGrid.innerHTML = '';
        
        const purchasableSkins = ['poisonous', 'lawyer', 'dragon'];
        purchasableSkins.forEach(skinId => {
            const skin = SKINS[skinId];
            const isOwned = ownedSkins.includes(skinId);
            const isActive = activeSkin === skinId;
            const rarityClass = `rarity-${skin.rarity || 'common'}`;
            
            const item = document.createElement('div');
            item.className = 'shop-item' + (isActive ? ' active' : '');
            item.innerHTML = `
                <div style="font-size: 2.5rem;">🐍</div>
                <p style="margin: 5px 0 10px;">${skin.name}</p>
                <div class="chest-price ${rarityClass}">${skin.price} 🍎</div>
                <div class="skin-preview" style="background-color: ${skin.color || skin.colors[0]};"></div>
                <button class="btn-primary" onclick="buySkin('${skinId}')" id="buy-${skinId}-btn" 
                    style="width: 100%; margin-top: 10px;"
                    ${isOwned ? 'disabled' : ''}>
                    ${isOwned ? 'Куплено' : 'Купить'}
                </button>
            `;
            snakeSkinsGrid.appendChild(item);
            
            const btn = document.getElementById(`buy-${skinId}-btn`);
            if (btn) {
                btn.disabled = isOwned || totalApplesCollected < skin.price;
            }
        });
        
        const appleSkinsGrid = document.getElementById('apple-skins-shop-grid');
        appleSkinsGrid.innerHTML = '';
        
        for (const [skinId, skin] of Object.entries(APPLE_SKINS)) {
            if (skinId === 'default') continue;
            if (APPLE_CHEST_SKINS.includes(skinId)) continue;
            
            const isOwned = ownedAppleSkins.includes(skinId);
            const isActive = activeAppleSkin === skinId;
            const rarityClass = `rarity-${skin.rarity || 'common'}`;
            
            const item = document.createElement('div');
            item.className = 'shop-item' + (isActive ? ' active' : '');
            item.innerHTML = `
                <div style="font-size: 2.5rem;">🍎</div>
                <p style="margin: 5px 0 10px;">${skin.name}</p>
                <div class="chest-price ${rarityClass}">${skin.price} 🍎</div>
                <div class="skin-preview" style="background-color: ${skin.color}; width: 40px; height: 20px; ${skin.texture ? 'background-image: ' + skin.pattern + ';' : ''}"></div>
                <button class="btn-primary" onclick="buyAppleSkin('${skinId}')" 
                    style="width: 100%; margin-top: 10px;"
                    ${isOwned ? 'disabled' : ''}>
                    ${isOwned ? 'Куплено' : 'Купить'}
                </button>
            `;
            appleSkinsGrid.appendChild(item);
        }
        
        const chestsGrid = document.getElementById('chests-shop-grid');
        chestsGrid.innerHTML = '';
        
        Object.entries(CHESTS).forEach(([chestId, chest]) => {
            const item = document.createElement('div');
            item.className = 'chest-item';
            item.innerHTML = `
                <div style="font-size: 2.5rem;">${chest.icon}</div>
                <p style="margin: 5px 0 10px;">${chest.name}</p>
                <p style="font-size: 0.8em; color: #aaa; margin-bottom: 10px;">${chest.description}</p>
                <div class="chest-price">${chest.price} 🍎</div>
                <button class="btn-primary" onclick="buyChest('${chestId}')" 
                    style="width: 100%; margin-top: 10px;">
                    Купить
                </button>
            `;
            chestsGrid.appendChild(item);
        });
        
        // Вкладка зелий - сообщение о скором добавлении
        const potionsGrid = document.getElementById('potions-shop-grid');
        potionsGrid.innerHTML = `
            <div style="background: #333; padding: 20px; border-radius: 10px; text-align: center; margin-top: 15px; grid-column: span 2;">
                <div style="font-size: 3rem; margin-bottom: 15px;">🧙‍♂️</div>
                <h3>Скоро доступно...</h3>
                <p style="color: #aaa; margin-top: 10px;">Раздел зелий находится в разработке. Ожидайте в ближайшем обновлении!</p>
            </div>
        `;

        document.getElementById('shop-modal').style.display = 'flex';
    }

    function buyPotion(potionId) {
        const potion = POTIONS[potionId];
        if (!potion) return;
        
        if (totalApplesCollected >= potion.price) {
            totalApplesCollected -= potion.price;
            potionsOwned[potionId] = (potionsOwned[potionId] || 0) + 1;
            updateUI();
            saveProgress();
            alert(`✅ Куплено зелье "${potion.name}"! Осталось яблок: ${totalApplesCollected}.`);
            showShop();
        } else {
            alert(`❌ Недостаточно яблок! Нужно ${potion.price}, у вас ${totalApplesCollected}.`);
        }
    }

    function buyChest(chestId) {
        const chest = CHESTS[chestId];
        if (!chest) return;
        
        if (totalApplesCollected >= chest.price) {
            totalApplesCollected -= chest.price;
            chestsOwned[chestId] = (chestsOwned[chestId] || 0) + 1;
            updateUI();
            saveProgress();
            alert(`✅ Куплен ${chest.name}! Осталось яблок: ${totalApplesCollected}.`);
            showShop();
        } else {
            alert(`❌ Недостаточно яблок! Нужно ${chest.price}, у вас ${totalApplesCollected}.`);
        }
    }


function openChestFromInventory(chestId) {
    const chest = CHESTS[chestId];
    if (!chest || chestsOwned[chestId] <= 0) {
        alert("❌ У вас нет этого кейса!");
        return;
    }
    
    chestsOwned[chestId]--;
    
    let newSkinId;
    let newSkin;
    
    if (chest.type === 'snake') {
        const unopenedSkins = chest.possibleRewards.filter(id => !ownedSkins.includes(id));
        
        if (unopenedSkins.length > 0) {
            newSkinId = unopenedSkins[Math.floor(Math.random() * unopenedSkins.length)];
            if (!ownedSkins.includes(newSkinId)) {
                ownedSkins.push(newSkinId);
            }
        } else {
            newSkinId = chest.possibleRewards[Math.floor(Math.random() * chest.possibleRewards.length)];
        }
        
        newSkin = SKINS[newSkinId];
    } else if (chest.type === 'apple') {
        const unopenedSkins = chest.possibleRewards.filter(id => !ownedAppleSkins.includes(id));
        
        if (unopenedSkins.length > 0) {
            newSkinId = unopenedSkins[Math.floor(Math.random() * unopenedSkins.length)];
            if (!ownedAppleSkins.includes(newSkinId)) {
                ownedAppleSkins.push(newSkinId);
            }
        } else {
            newSkinId = chest.possibleRewards[Math.floor(Math.random() * chest.possibleRewards.length)];
        }
        
        newSkin = APPLE_SKINS[newSkinId];
    }
    
    document.getElementById('shop-modal').style.display = 'none';
    document.getElementById('inventory-modal').style.display = 'none';
    document.getElementById('unlocked-skin-name').innerText = newSkin.name;
    
    const preview = document.getElementById('unlocked-skin-preview');
    if (chest.type === 'snake') {
        let previewStyle = '';
        if (newSkin.type === 'gradient') { 
            previewStyle = `background: linear-gradient(90deg, ${newSkin.colors[0]}, ${newSkin.colors[1]});`; 
        }
        else if (newSkin.type === 'pattern' || newSkin.type === 'rgb_cycle') { 
            previewStyle = `background: repeating-linear-gradient(45deg, ${newSkin.colors.join(', ')} 10px)`; 
        }
        else { 
            previewStyle = `background-color: ${newSkin.color};`; 
        }
        preview.style.cssText = previewStyle;
    } else {
        preview.style.cssText = `background-color: ${newSkin.color}; ${newSkin.texture ? 'background-image: ' + newSkin.pattern + ';' : ''}`;
    }
    
    document.getElementById('chest-open-modal').style.display = 'flex';
    saveProgress();
}

function openChestFinalize() {
    document.getElementById('chest-open-modal').style.display = 'none';
    showInventory();
}

// ЗАМЕНИТЬ ВСЮ ФУНКЦИЮ НА ЭТУ:
async function openChestFromInventory(chestId) {
    const chest = CHESTS[chestId];
    if (!chest || chestsOwned[chestId] <= 0) {
        alert("❌ У вас нет этого кейса!");
        return;
    }
    
    // Показываем анимацию
    const animationModal = document.createElement('div');
    animationModal.className = 'modal';
    animationModal.id = 'chest-animation-modal';
    animationModal.innerHTML = `
        <div class="modal-box" style="border-color: var(--chest-accent); background: rgba(0,0,0,0.95);">
            <div id="chest-animation-container" style="position: relative; width: 200px; height: 200px; margin: 30px auto;">
                <div id="chest-animation-element" 
                     style="font-size: 100px; text-align: center; transform-origin: center; animation: chestShake 0.5s ease-in-out 3;">
                    🎁
                </div>
            </div>
            <h2 style="color: var(--chest-accent); text-align: center; margin-top: 20px; animation: pulse 1s infinite;">
                Открываем кейс...
            </h2>
            <p style="color: #ccc; text-align: center; margin-top: 10px;">Подождите, происходит магия!</p>
        </div>
    `;
    document.body.appendChild(animationModal);
    
    // Ждем завершения анимации
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Убираем анимацию
    animationModal.remove();
    
    // Открываем кейс
    chestsOwned[chestId]--;
    
    let newSkinId;
    let newSkin;
    
    if (chest.type === 'snake') {
        const unopenedSkins = chest.possibleRewards.filter(id => !ownedSkins.includes(id));
        
        if (unopenedSkins.length > 0) {
            newSkinId = unopenedSkins[Math.floor(Math.random() * unopenedSkins.length)];
            if (!ownedSkins.includes(newSkinId)) {
                ownedSkins.push(newSkinId);
            }
        } else {
            newSkinId = chest.possibleRewards[Math.floor(Math.random() * chest.possibleRewards.length)];
        }
        
        newSkin = SKINS[newSkinId];
    } else if (chest.type === 'apple') {
        const unopenedSkins = chest.possibleRewards.filter(id => !ownedAppleSkins.includes(id));
        
        if (unopenedSkins.length > 0) {
            newSkinId = unopenedSkins[Math.floor(Math.random() * unopenedSkins.length)];
            if (!ownedAppleSkins.includes(newSkinId)) {
                ownedAppleSkins.push(newSkinId);
            }
        } else {
            newSkinId = chest.possibleRewards[Math.floor(Math.random() * chest.possibleRewards.length)];
        }
        
        newSkin = APPLE_SKINS[newSkinId];
    }
    
    // Создаем эффект конфетти
    createConfetti();
    
    // Показываем результат
    document.getElementById('unlocked-skin-name').innerText = newSkin.name;
    
    const preview = document.getElementById('unlocked-skin-preview');
    if (chest.type === 'snake') {
        let previewStyle = '';
        if (newSkin.type === 'gradient') { 
            previewStyle = `background: linear-gradient(90deg, ${newSkin.colors[0]}, ${newSkin.colors[1]});`; 
        }
        else if (newSkin.type === 'pattern' || newSkin.type === 'rgb_cycle') { 
            previewStyle = `background: repeating-linear-gradient(45deg, ${newSkin.colors.join(', ')} 10px)`; 
        }
        else { 
            previewStyle = `background-color: ${newSkin.color};`; 
        }
        preview.style.cssText = previewStyle;
    } else {
        preview.style.cssText = `background-color: ${newSkin.color}; ${newSkin.texture ? 'background-image: ' + newSkin.pattern + ';' : ''}`;
    }
    
    document.getElementById('chest-open-modal').style.display = 'flex';
    saveProgress();
}

// ДОБАВИТЬ ЭТУ ФУНКЦИЮ ДЛЯ КОНФЕТТИ:
function createConfetti() {
    const container = document.getElementById('chest-open-modal');
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#FF1493'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            left: ${Math.random() * 100}%;
            top: -10px;
            z-index: 10000;
            animation: confettiFall ${1 + Math.random()}s ease-out forwards;
        `;
        
        container.appendChild(confetti);
        setTimeout(() => confetti.remove(), 1500);
    }
}

    // --- ОСНОВНОЙ КОД ИГРЫ ---
    function setupCanvasAndGrid() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        tileCount = deviceMode === 'pc' ? 22 : 17;
        gridSize = canvas.width / tileCount;
    }

    function setDeviceMode(mode) {
        deviceMode = mode;
        saveProgress();
        
        if (mode === 'pc') {
            document.body.classList.add('pc-mode');
            document.body.classList.remove('mobile-mode');
        } else {
            document.body.classList.add('mobile-mode');
            document.body.classList.remove('pc-mode');
        }
        
        const root = document.documentElement;

        if (mode === 'mobile') {
            root.style.setProperty('--game-size', '90vw');
            setupCanvasAndGrid();
            controlsContainer.style.display = 'block';
            
            if (nickname) {
                showMainMenu();
            } else {
                showRegisterModal();
            }
            
        } else {
            const defaultSize = 450;
            document.documentElement.style.setProperty('--game-size-mobile', defaultSize + 'px');
            document.documentElement.style.setProperty('--game-size-pc', defaultSize + 'px');
            canvas.width = defaultSize;
            canvas.height = defaultSize;
            
            tileCount = 22;
            gridSize = canvas.width / tileCount;

            controlsContainer.style.display = 'none';
            
            if (nickname) {
                showMainMenu();
            } else {
                showRegisterModal();
            }
        }
        drawGame();
    }

    function togglePause() {
        if (isPaused) {
            isPaused = false;
            hideAllModals();
            game();
        } else {
            goHome();
        }
    }

    function showMainMenu() {
        hideAllModals();
        isPaused = true;
        clearTimeout(gameLoopTimeout);

        if (currentLevel && LEVELS[currentLevel]) {
            document.getElementById('menu-current-level').innerText = `Текущий уровень: ${currentLevel} (${LEVELS[currentLevel].name})`;
        } else {
            document.getElementById('menu-current-level').innerText = 'Нет активной игры.';
        }

        updateProfile();
        document.getElementById('main-menu-modal').style.display = 'flex';
    }

    function spawnApple() {
        let attempts = 0;
        let valid = false;
        while (!valid && attempts < tileCount * tileCount * 2) {
            appleX = Math.floor(Math.random() * tileCount);
            appleY = Math.floor(Math.random() * tileCount);
            valid = true;
            for (let t of trail) {
                if (t.x === appleX && t.y === appleY) {
                    valid = false;
                    break;
                }
            }
            attempts++;
        }
        if (!valid) {
            appleX = 0;
            appleY = 0;
        }
    }

    function startLevel(level) {
        currentLevel = level;
        levelProgress = 0;
        askedQuestions = [];

        px = Math.floor(tileCount / 2);
        py = Math.floor(tileCount / 2);
        xv = 1; yv = 0;
        trail = [];
        tail = 1;

        bonusApples = [];
        appleMultiplier = 1;
        
        spawnApple();
        updateSpeed();
        updateUI();
        isPaused = false;
        hideAllModals();
        game();
    }

    function updateSpeed() {
        const lvlData = LEVELS[currentLevel];
        currentSpeed = lvlData.baseSpeed + (levelProgress * lvlData.speedInc);
        updateUI();
    }

    function game() {
        if (isPaused) return;

        frameCount++;

        if (inputQueue.length > 0) {
            const move = inputQueue.shift();
            if (tail <= 1 || (move.x !== -xv || move.y !== -yv)) {
                xv = move.x;
                yv = move.y;
            }
        }

        px += xv;
        py += yv;

        if (px < 0) px = tileCount - 1;
        if (px >= tileCount) px = 0;
        if (py < 0) py = tileCount - 1;
        if (py >= tileCount) py = 0;

        drawGame();

        for (let i = 0; i < trail.length; i++) {
            if (tail > 1 && trail[i].x === px && trail[i].y === py && (xv !== 0 || yv !== 0)) {
                triggerGameOver();
                return;
            }
        }

        trail.push({ x: px, y: py });
        while (trail.length > tail) {
            trail.shift();
        }

        if (px === appleX && py === appleY) {
            if (currentLevel === 0) {
                tail++;
                totalApplesCollected += appleMultiplier;
                playCrunchSound();
                spawnApple();
                updateUI();
                saveProgress();
                
                // Отслеживаем для задания
                trackApplesEaten();
            } else {
                askQuestion();
            }
        }
        
        bonusApples.forEach((apple, index) => {
            if (px === apple.x && py === apple.y) {
                tail++;
                totalApplesCollected += appleMultiplier;
                playCrunchSound();
                bonusApples.splice(index, 1);
                updateUI();
                saveProgress();
                
                // Отслеживаем для задания
                trackApplesEaten();
            }
        });

        let delay = 1000 / currentSpeed;
        gameLoopTimeout = setTimeout(game, delay);
    }

    // ОБНОВЛЕННАЯ ФУНКЦИЯ РИСОВАНИЯ ЯБЛОКА С ТЕКСТУРОЙ
    function drawApple(x, y) {
        const skin = APPLE_SKINS[activeAppleSkin] || APPLE_SKINS['default'];
        let cx = x * gridSize + gridSize / 2;
        let cy = y * gridSize + gridSize / 2;
        const radius = gridSize / 2 - 2;
        
        // Основной цвет яблока
        ctx.fillStyle = skin.color;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Применяем текстуру если есть
        if (skin.texture && skin.pattern) {
            // Создаем временный canvas для текстуры
            const textureCanvas = document.createElement('canvas');
            const textureCtx = textureCanvas.getContext('2d');
            textureCanvas.width = gridSize;
            textureCanvas.height = gridSize;
            
            // Рисуем текстуру
            textureCtx.fillStyle = skin.color;
            textureCtx.beginPath();
            textureCtx.arc(gridSize/2, gridSize/2, radius, 0, Math.PI * 2);
            textureCtx.fill();
            
            // Применяем паттерн текстуры
            textureCtx.globalCompositeOperation = 'overlay';
            textureCtx.fillStyle = skin.pattern.includes('gradient') ? 
                skin.pattern : `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8) 2%, transparent 10%), radial-gradient(circle at 70% 70%, rgba(0,0,0,0.1) 2%, transparent 10%)`;
            textureCtx.beginPath();
            textureCtx.arc(gridSize/2, gridSize/2, radius, 0, Math.PI * 2);
            textureCtx.fill();
            
            // Накладываем текстуру на основное яблоко
            ctx.drawImage(textureCanvas, x * gridSize, y * gridSize);
        }
        
        // Эффекты скинов
        if (skin.effect === 'shine' && frameCount % 10 < 5) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath();
            ctx.arc(cx - radius/3, cy - radius/3, radius/4, 0, Math.PI * 2);
            ctx.fill();
        } else if (skin.effect === 'glow') {
            ctx.shadowColor = skin.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        } else if (skin.effect === 'sparkle' && frameCount % 5 === 0) {
            ctx.fillStyle = 'white';
            for (let i = 0; i < 3; i++) {
                const angle = Math.random() * Math.PI * 2;
                const sparkleRadius = radius * 0.7;
                const sx = cx + Math.cos(angle) * sparkleRadius;
                const sy = cy + Math.sin(angle) * sparkleRadius;
                ctx.beginPath();
                ctx.arc(sx, sy, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        // Хвостик и листик
        ctx.fillStyle = "#8B4513";
        ctx.fillRect(cx - 1, cy - radius - 2, 2, 4);
        
        ctx.fillStyle = "#2E8B57";
        ctx.beginPath();
        ctx.moveTo(cx + 1, cy - radius - 2);
        ctx.lineTo(cx + 4, cy - radius - 6);
        ctx.lineTo(cx + 1, cy - radius);
        ctx.fill();
    }

    function hexToRgb(hex) {
        const bigint = parseInt(hex.slice(1), 16);
        return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
    }

    function getSegmentColor(index, maxIndex, fallbackColor) {
        const skin = SKINS[activeSkin];
        const normalizedIndex = index / (maxIndex || 1);

        if (skin.specialType === 'lawyer' || skin.specialType === 'dragon') {
            return skin.color || fallbackColor;
        }

        switch (skin.type) {
            case 'single': return skin.color || fallbackColor;
            case 'gradient':
                const c1 = hexToRgb(skin.colors[0]);
                const c2 = hexToRgb(skin.colors[1]);
                const r = Math.round(c1.r + (c2.r - c1.r) * normalizedIndex);
                const g = Math.round(c1.g + (c2.g - c1.g) * normalizedIndex);
                const b = Math.round(c1.b + (c2.b - c1.b) * normalizedIndex);
                return `rgb(${r},${g},${b})`;
            case 'pattern':
                const patternIndex = index % skin.colors.length;
                return skin.colors[patternIndex];
            case 'rgb_cycle':
                const totalColors = skin.colors.length;
                const cycleSpeed = 5;
                const colorShift = Math.floor(frameCount / cycleSpeed);
                const finalIndex = (colorShift + index) % totalColors;
                return skin.colors[finalIndex];
            default: return fallbackColor;
        }
    }

    function drawGame() {
        if (canvas.width !== canvas.offsetWidth || canvas.height !== canvas.offsetHeight) {
            setupCanvasAndGrid();
        }

        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawApple(appleX, appleY);
        
        if (currentLevel === 0 && activePotions['demon_potion']) {
            drawBonusApples();
        }

        const segmentColor = LEVELS[currentLevel]?.color || '#4CAF50';
        const tailLength = trail.length - 1;

        for (let i = 0; i < tailLength; i++) {
            let rectX = trail[i].x * gridSize;
            let rectY = trail[i].y * gridSize;

            ctx.fillStyle = getSegmentColor(i, tailLength, segmentColor);

            ctx.beginPath();
            ctx.roundRect(rectX + 1, rectY + 1, gridSize - 2, gridSize - 2, 5);
            ctx.fill();
        }

        if (trail.length > 0) {
            const head = trail[trail.length - 1];
            const headColor = getSegmentColor(tailLength, tailLength, segmentColor);
            drawSnakeHead(head.x, head.y, headColor, xv, yv);
        }
        
        if (currentLevel === 0) {
            updateActivePotionsDisplay();
        }
    }

    function drawSnakeHead(x, y, color, vx, vy) {
        const cx = x * gridSize;
        const cy = y * gridSize;
        const offset = 4 * (gridSize / 20);
        const eyeSize = 3 * (gridSize / 20);
        const pupilSize = 1 * (gridSize / 20);
        
        const skin = SKINS[activeSkin];
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(cx + 1, cy + 1, gridSize - 2, gridSize - 2, 6);
        ctx.fill();
        
        if (skin.specialType === 'lawyer') {
            ctx.fillStyle = '#FF0000';
            ctx.beginPath();
            ctx.moveTo(cx + gridSize/2, cy + gridSize - 4);
            ctx.lineTo(cx + gridSize/2 - 4, cy + gridSize - 8);
            ctx.lineTo(cx + gridSize/2 + 4, cy + gridSize - 8);
            ctx.fill();
            
            ctx.fillStyle = '#000000';
            ctx.fillRect(cx + 2, cy + 2, gridSize - 4, 4);
            ctx.fillRect(cx + 4, cy, gridSize - 8, 4);
        } else if (skin.specialType === 'dragon') {
            const heads = [
                { x: cx + gridSize/2, y: cy + gridSize/2 },
                { x: cx + gridSize/2 - 5, y: cy + gridSize/2 - 5 },
                { x: cx + gridSize/2 + 5, y: cy + gridSize/2 - 5 }
            ];
            
            heads.forEach((head, index) => {
                ctx.fillStyle = '#8B0000';
                ctx.beginPath();
                ctx.arc(head.x, head.y, gridSize/4, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = 'yellow';
                ctx.beginPath();
                ctx.arc(head.x - 2, head.y - 2, 2, 0, Math.PI * 2);
                ctx.arc(head.x + 2, head.y - 2, 2, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        if (vx !== 0 || vy !== 0) {
            const flick = (frameCount % 4 < 2) ? 1 : 2;
            const tongueColor = '#FF4444';
            const tWidth = 2 * (gridSize / 20);
            const tLen = (2 + flick) * (gridSize / 20);

            ctx.fillStyle = tongueColor;

            if (vx === 1) {
                ctx.fillRect(cx + gridSize - tWidth, cy + gridSize/2 - tWidth/2, tWidth, tLen);
            } else if (vx === -1) {
                ctx.fillRect(cx, cy + gridSize/2 - tWidth/2, tWidth, tLen);
            } else if (vy === 1) {
                ctx.fillRect(cx + gridSize/2 - tWidth/2, cy + gridSize - tWidth, tLen, tWidth);
            } else if (vy === -1) {
                ctx.fillRect(cx + gridSize/2 - tWidth/2, cy, tLen, tWidth);
            }
        }

        const isBlinking = (frameCount % 100 < 3);
        let ex1, ey1, ex2, ey2;
        if (vx === 1) { ex1 = cx + gridSize - offset; ey1 = cy + offset; ex2 = cx + gridSize - offset; ey2 = cy + gridSize - offset; }
        else if (vx === -1) { ex1 = cx + offset; ey1 = cy + offset; ex2 = cx + offset; ey2 = cy + gridSize - offset; }
        else if (vy === 1) { ex1 = cx + offset; ey1 = cy + gridSize - offset; ex2 = cx + gridSize - offset; ey2 = cy + gridSize - offset; }
        else { ex1 = cx + offset; ey1 = cy + offset; ex2 = cx + gridSize - offset; ey2 = cy + offset; }

        if (isBlinking) {
            ctx.fillStyle = "black";
            ctx.fillRect(ex1 - eyeSize, ey1 - 1, eyeSize * 2, 2);
            ctx.fillRect(ex2 - eyeSize, ey2 - 1, eyeSize * 2, 2);
        } else {
            ctx.fillStyle = "white";
            ctx.beginPath(); ctx.arc(ex1, ey1, eyeSize, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(ex2, ey2, eyeSize, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "black";
            ctx.beginPath(); ctx.arc(ex1, ey1, pupilSize, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(ex2, ey2, pupilSize, 0, Math.PI * 2); ctx.fill();
        }
    }

    function askQuestion() {
        isPaused = true;
        clearTimeout(gameLoopTimeout);

        const lvlData = LEVELS[currentLevel];
        const modal = document.getElementById('quiz-modal');
        const qSpace = document.getElementById('q-text');
        const aSpace = document.getElementById('answers-area');

        const availableQ = lvlData.questions.filter(q => !askedQuestions.includes(q.id));

        if (availableQ.length === 0) {
            handleLevelComplete();
            return;
        }

        const q = availableQ[Math.floor(Math.random() * availableQ.length)];

        document.getElementById('lvl-title').innerText = `Вопрос (Уровень ${currentLevel}: ${lvlData.name})`;
        qSpace.innerText = q.q;
        aSpace.innerHTML = '';

        q.a.forEach((ans, idx) => {
            const btn = document.createElement('button');
            btn.className = 'btn-ans';
            btn.innerText = ans;
            btn.onclick = () => handleAnswer(idx === q.c, q.id);
            aSpace.appendChild(btn);
        });

        modal.style.display = 'flex';
    }

    function handleAnswer(isCorrect, questionId) {
        playClickSound();
        document.getElementById('quiz-modal').style.display = 'none';

        if (isCorrect) {
            tail++;
            levelProgress++;
            askedQuestions.push(questionId);
            changeFriendship(10);
            totalApplesCollected++;
            coinsCollected++;
            playCrunchSound();
            spawnApple();
        } else {
            tail = Math.max(1, tail - 1);
            changeFriendship(-10);

            if (friendship <= getFriendshipRange().min) {
                triggerGameOver();
                return;
            }
        }

        updateSpeed();
        updateUI();
        saveProgress();

        if (friendship >= getFriendshipRange().max) {
            triggerWin();
        } else if (levelProgress === MAX_QUESTIONS) {
            handleLevelComplete();
        } else {
            isPaused = false;
            game();
        }
    }

    function updateUI() {
        const isFarming = currentLevel === 0;
        const progressRow = document.querySelector('.stats-row');
        const friendshipBar = document.querySelector('.bar-bg');
        const friendshipText = document.getElementById('f-val')?.parentElement;

        if (progressRow) progressRow.style.display = isFarming ? 'none' : 'flex';
        if (friendshipBar) friendshipBar.style.display = isFarming ? 'none' : 'block';
        if (friendshipText) friendshipText.style.display = isFarming ? 'none' : 'block';

        if (!currentLevel && currentLevel !== 0) {
            document.getElementById('level-indicator').innerText = 'Начать игру';
        } else {
            document.getElementById('level-indicator').innerText = `Ур. ${currentLevel}: ${LEVELS[currentLevel].name}`;
        }
        document.getElementById('speed-val').innerText = currentSpeed ? currentSpeed.toFixed(1) : '5.0';
        document.getElementById('len-val').innerText = tail || '1';
        document.getElementById('progress-val').innerText = `${levelProgress}/${MAX_QUESTIONS}`;
        
        updateFriendshipUI();

        document.getElementById('apples-count-ui').innerText = totalApplesCollected;
        document.getElementById('coins-count-ui').innerText = coinsCollected;
        
        document.getElementById('inventory-apples-count').innerText = totalApplesCollected;
        document.getElementById('inventory-coins-count').innerText = coinsCollected;
        document.getElementById('shop-apples-count').innerText = totalApplesCollected;
        document.getElementById('shop-coins-count').innerText = coinsCollected;

        document.getElementById('home-button').innerText = isPaused ? '🏠 Домой' : '🏠 Домой';
    }

    function handleLevelComplete() {
        isPaused = true;
        clearTimeout(gameLoopTimeout);

        document.getElementById('completed-lvl').innerText = currentLevel;
        const btnContainer = document.getElementById('level-complete-buttons');
        btnContainer.innerHTML = '';

        if (currentLevel < TOTAL_LEVELS) {
            const nextLvlIndex = currentLevel + 1;
            unlockedLevel = Math.max(unlockedLevel, nextLvlIndex);
            
            let requiredCoins;
            if (nextLvlIndex === 2) requiredCoins = 10;
            else if (nextLvlIndex === 3) requiredCoins = 20;
            else if (nextLvlIndex === 4) requiredCoins = 40;
            else if (nextLvlIndex === 5) requiredCoins = 80;

            const isUnlockable = coinsCollected >= requiredCoins;
            
            // Проверяем, пройден ли предыдущий уровень
            const prevLevelCompleted = checkLevelCompleted(currentLevel);

            document.getElementById('level-complete-msg').innerText =
                `Поздравляем! Вы прошли Уровень ${currentLevel}!\n\nДля игры на Уровне ${nextLvlIndex} требуется ${requiredCoins} 🪙. У вас: ${coinsCollected} 🪙.`;

            const nextLvlBtn = document.createElement('button');
            nextLvlBtn.className = 'btn-ans ' + (isUnlockable && prevLevelCompleted ? 'btn-primary' : 'btn-ans');
            nextLvlBtn.innerText = isUnlockable && prevLevelCompleted
                ? `▶️ Открыть и Начать Уровень ${nextLvlIndex}: ${LEVELS[nextLvlIndex].name} (${requiredCoins} 🪙)`
                : `🔒 Нужны монеты: ${requiredCoins} 🪙 (У вас: ${coinsCollected} 🪙)`;
            nextLvlBtn.disabled = !isUnlockable || !prevLevelCompleted;

            nextLvlBtn.onclick = () => {
                if (coinsCollected >= requiredCoins && prevLevelCompleted) {
                    coinsCollected -= requiredCoins;
                    saveProgress();
                    updateUI();
                    hideAllModals();
                    startLevel(nextLvlIndex);
                } else {
                    alert(`Недостаточно монет или предыдущий уровень не пройден!`);
                }
            };
            btnContainer.appendChild(nextLvlBtn);

            const menuBtn = document.createElement('button');
            menuBtn.className = 'btn-ans';
            menuBtn.innerText = '🏠 Вернуться в Главное меню';
            menuBtn.style.fontSize = '0.9rem';
            menuBtn.style.background = '#333';
            menuBtn.onclick = () => showMainMenu();
            btnContainer.appendChild(menuBtn);

        } else {
            document.getElementById('level-complete-msg').innerText = `Вы прошли все уровни! Осталось только добиться 100% дружбы со змейкой!`;

            const menuBtn = document.createElement('button');
            menuBtn.className = 'btn-ans btn-primary';
            menuBtn.innerText = '🏠 Вернуться в Главное меню';
            menuBtn.onclick = () => showMainMenu();
            btnContainer.appendChild(menuBtn);
        }

        saveProgress();
        document.getElementById('level-complete-modal').style.display = 'flex';
    }

    function triggerGameOver() {
        isPaused = true;
        clearTimeout(gameLoopTimeout);
        document.getElementById('lose-score').innerText = friendship;
        document.getElementById('lose-modal').style.display = 'flex';
    }

    function triggerWin() {
        isPaused = true;
        clearTimeout(gameLoopTimeout);
        
        // Отмечаем текущий уровень как пройденный
        completedLevels[currentLevel] = true;
        
        saveProgress();
        document.getElementById('win-modal').style.display = 'flex';
    }

    function petSnake() {
        const btn = document.getElementById('pet-btn');
        btn.innerText = "Змейка мурчит и танцует! 🥰";
        btn.disabled = true;

        canvas.classList.add('petting-animation');
    }

    function getShareMessage(type) {
        let message;
        if (type === 'win') {
            message = `🎉 Я достиг 100% дружбы со Змейкой-Знаний! Я прошёл все уровни и теперь я настоящий экономический магнат! 🐍`;
        } else if (type === 'lose') {
            message = `😭 Я проиграл в "Экономической Змейке" на уровне ${currentLevel}. Моя дружба со змейкой упала до ${friendship}%.`;
        }
        
        return encodeURIComponent(`${message}\n\nПопробуй побить мой рекорд: `);
    }

    function shareOnTelegram(type) {
        const message = getShareMessage(type);
        const shareUrl = encodeURIComponent(window.location.href);
        const telegramUrl = `https://t.me/share/url?url=${shareUrl}&text=${message}`;
        window.open(telegramUrl, '_blank');
    }

    function showInventory() {
        hideAllModals();
        isPaused = true;

        document.getElementById('inventory-apples-count').innerText = totalApplesCollected;
        document.getElementById('inventory-coins-count').innerText = coinsCollected;

        const chestsGrid = document.getElementById('chests-inventory-grid');
        chestsGrid.innerHTML = '';
        
        Object.entries(CHESTS).forEach(([chestId, chest]) => {
            const chestCount = chestsOwned[chestId] || 0;
            const item = document.createElement('div');
            item.className = 'chest-item';
            item.innerHTML = `
                <div style="font-size: 2.5rem;">${chest.icon}</div>
                <p style="margin: 5px 0 10px;">${chest.name}</p>
                <div class="chest-count">У вас: ${chestCount}</div>
                <button class="open-chest-btn" onclick="openChestFromInventory('${chestId}')" 
                    ${chestCount <= 0 ? 'disabled' : ''}>
                    ${chestCount > 0 ? 'Открыть (1 шт.)' : 'Нет в наличии'}
                </button>
            `;
            chestsGrid.appendChild(item);
        });

        const potionsGrid = document.getElementById('potions-inventory-grid');
        potionsGrid.innerHTML = '';
        
        Object.entries(POTIONS).forEach(([potionId, potion]) => {
            const potionCount = potionsOwned[potionId] || 0;
            const isActive = activePotions[potionId];
            const timeLeft = isActive ? Math.max(0, Math.ceil((isActive.expires - Date.now()) / 1000)) : 0;
            
            const item = document.createElement('div');
            item.className = 'potion-item' + (isActive ? ' active' : '');
            item.innerHTML = `
                <div class="potion-icon">${potion.icon}</div>
                <p style="margin: 5px 0 10px; font-weight: bold;">${potion.name}</p>
                <div class="chest-count">У вас: ${potionCount}</div>
                ${isActive ? `<div class="potion-timer">Активно: ${timeLeft}с</div>` : ''}
                <button class="btn-primary" onclick="activatePotion('${potionId}')" 
                    style="width: 100%; margin-top: 10px;"
                    ${potionCount <= 0 || currentLevel !== 0 ? 'disabled' : ''}>
                    ${isActive ? 'Активно' : (potionCount > 0 ? 'Использовать' : 'Нет')}
                </button>
            `;
            potionsGrid.appendChild(item);
        });

        const grid = document.getElementById('skins-inventory-grid');
        grid.innerHTML = '';

        ownedSkins.forEach(id => {
            const skin = SKINS[id];
            const rarity = skin.rarity || 'common';
            const item = document.createElement('div');
            item.className = 'skin-item' + (id === activeSkin ? ' active' : '');

            let previewStyle = '';
            if (skin.type === 'gradient') { 
                previewStyle = `background: linear-gradient(90deg, ${skin.colors.join(', ')});`; 
            }
            else if (skin.type === 'pattern' || skin.type === 'rgb_cycle') { 
                previewStyle = `background: repeating-linear-gradient(45deg, ${skin.colors.join(', ')} 10px)`; 
            }
            else { 
                previewStyle = `background-color: ${skin.color};`; 
            }

            item.innerHTML = `
                <p style="font-weight: bold; margin-bottom: 5px;">${skin.name}</p>
                <div class="skin-preview" style="${previewStyle}"></div>
                <div class="rarity-${rarity}" style="font-size: 0.8em; margin: 5px 0;">
                    ${rarity === 'common' ? 'Обычная' : 
                      rarity === 'rare' ? 'Редкая' : 
                      rarity === 'epic' ? 'Эпическая' : 
                      rarity === 'mythic' ? 'Мифическая' : 
                      rarity === 'legendary' ? 'Легендарная' : 
                      rarity === 'chromatic' ? 'Хроматическая' : rarity}
                </div>
                <button class="btn-ans" onclick="equipSkin('${id}')" ${id === activeSkin ? 'disabled' : ''}>
                    ${id === activeSkin ? 'Экипировано' : 'Выбрать'}
                </button>
            `;
            grid.appendChild(item);
        });

        const appleGrid = document.getElementById('apple-skins-inventory-grid');
        appleGrid.innerHTML = '';

        ownedAppleSkins.forEach(id => {
            const skin = APPLE_SKINS[id];
            const item = document.createElement('div');
            item.className = 'skin-item' + (id === activeAppleSkin ? ' active' : '');

            item.innerHTML = `
                <p style="font-weight: bold; margin-bottom: 5px;">${skin.name}</p>
                <div class="skin-preview" style="background-color: ${skin.color}; width: 40px; height: 20px; ${skin.texture ? 'background-image: ' + skin.pattern + ';' : ''}"></div>
                <div class="rarity-${skin.rarity}" style="font-size: 0.8em; margin: 5px 0;">
                    ${skin.rarity === 'common' ? 'Обычная' : 
                      skin.rarity === 'rare' ? 'Редкая' : 
                      skin.rarity === 'epic' ? 'Эпическая' : 
                      skin.rarity === 'legendary' ? 'Легендарная' : 'Обычная'}
                </div>
                <button class="btn-ans" onclick="equipAppleSkin('${id}')" ${id === activeAppleSkin ? 'disabled' : ''}>
                    ${id === activeAppleSkin ? 'Активно' : 'Выбрать'}
                </button>
            `;
            appleGrid.appendChild(item);
        });

        document.getElementById('inventory-modal').style.display = 'flex';
    }

    function buySkin(skinId) {
        const skin = SKINS[skinId];
        if (!skin || !skin.price) return;
        
        if (totalApplesCollected >= skin.price) {
            totalApplesCollected -= skin.price;
            if (!ownedSkins.includes(skinId)) {
                ownedSkins.push(skinId);
                // Отслеживаем покупку скина для задания
                trackSkinPurchased();
            }
            updateUI();
            saveProgress();
            alert(`✅ Скин "${skin.name}" куплен!`);
            showShop();
        } else {
            alert(`❌ Недостаточно яблок! Нужно ${skin.price}, у вас ${totalApplesCollected}.`);
        }
    }

    function buyAppleSkin(skinId) {
        const skin = APPLE_SKINS[skinId];
        if (!skin || skinId === 'default') return;
        
        if (totalApplesCollected >= skin.price) {
            totalApplesCollected -= skin.price;
            if (!ownedAppleSkins.includes(skinId)) {
                ownedAppleSkins.push(skinId);
            }
            activeAppleSkin = skinId;
            updateUI();
            saveProgress();
            alert(`✅ Скин яблока "${skin.name}" куплен и активирован!`);
            showShop();
        } else {
            alert(`❌ Недостаточно яблок! Нужно ${skin.price}, у вас ${totalApplesCollected}.`);
        }
    }

    function equipAppleSkin(skinId) {
        if (ownedAppleSkins.includes(skinId)) {
            activeAppleSkin = skinId;
            updateUI();
            saveProgress();
            showInventory();
            if (!isPaused) drawGame();
        }
    }

    function equipSkin(skinId) {
        activeSkin = skinId;
        updateUI();
        saveProgress();
        showInventory();
        if (!isPaused) drawGame();
    }

    // --- УПРАВЛЕНИЕ ЗАПУСКОМ ---
    function hideAllModals() {
        document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
        canvas.classList.remove('petting-animation');
    }

    function registerNickname() {
        const input = document.getElementById('nickname-input').value.trim();
        if (input.length > 2) {
            nickname = input;
            unlockedLevel = 1;
            friendship = 0;
            totalApplesCollected = 0;
            coinsCollected = 0;
            ownedSkins = ['default'];
            activeSkin = 'default';
            ownedAppleSkins = ['default'];
            activeAppleSkin = 'default';
            chestsOwned = {
                'snake_chest': 0,
                'apple_chest': 0
            };
            potionsOwned = {
                'double_apples': 0,
                'demon_potion': 0
            };
            profileCreationDate = new Date().toISOString();
            currentLevel = 1;
            document.getElementById('player-nickname').innerText = nickname;
            saveProgress();
            showMainMenu();
        } else {
            alert("Никнейм должен быть длиннее 2 символов.");
        }
    }
    
    function showRegisterModal() {
        hideAllModals();
        document.getElementById('register-modal').style.display = 'flex';
    }

    // --- РЕГИСТРАЦИЯ ЧЕРЕЗ TELEGRAM ---
    function registerViaTelegram() {
        if (window.Telegram && Telegram.WebApp) {
            Telegram.WebApp.ready();
            const user = Telegram.WebApp.initDataUnsafe.user;
            
            if (user) {
                nickname = user.username || user.first_name || `User${Math.floor(Math.random() * 10000)}`;
                
                const telegramData = {
                    id: user.id,
                    username: user.username,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    language_code: user.language_code
                };
                
                localStorage.setItem('telegram_user_data', JSON.stringify(telegramData));
                
                unlockedLevel = 1;
                friendship = 0;
                totalApplesCollected = 0;
                coinsCollected = 0;
                ownedSkins = ['default'];
                activeSkin = 'default';
                ownedAppleSkins = ['default'];
                activeAppleSkin = 'default';
                profileCreationDate = new Date().toISOString();
                
                document.getElementById('player-nickname').innerText = nickname;
                saveProgress();
                
                totalApplesCollected += 100;
                coinsCollected += 20;
                alert(`🎉 Добро пожаловать, ${nickname}! Вы получили бонус: 100 🍎 и 20 🪙 за регистрацию через Telegram!`);
                
                updateUI();
                showMainMenu();
            } else {
                alert("Не удалось получить данные пользователя Telegram. Пожалуйста, введите никнейм вручную.");
            }
        } else {
            alert("Для регистрации через Telegram откройте игру через Telegram бота. Ссылка на бота: t.me/zmeika_znaniy_bot");
            window.open('https://t.me/zmeika_znaniy_bot', '_blank');
        }
    }

    function showLevelSelect() {
        hideAllModals();
        isPaused = true;

        const container = document.getElementById('level-buttons-container');
        container.innerHTML = '';
        
        if (isFarmLevelUnlocked) {
            const lvlData = LEVELS[0];
            const btn = document.createElement('button');
            const statusText = (0 === currentLevel) ? 'Играешь' : 'Выбрать';
            
            btn.innerHTML = `<span>Уровень 0: ${lvlData.name} (Фарм)</span><span style="color: var(--info);">${statusText}</span>`;
            btn.style.borderColor = lvlData.color;
            btn.onclick = () => startLevel(0);
            
            container.appendChild(btn);
        }
        
        for (let i = 1; i <= TOTAL_LEVELS; i++) {
            const lvlData = LEVELS[i];
            
            let requiredCoins;
            if (i === 2) requiredCoins = 10;
            else if (i === 3) requiredCoins = 20;
            else if (i === 4) requiredCoins = 40;
            else if (i === 5) requiredCoins = 80;
            else requiredCoins = 0;

            const isUnlocked = i <= unlockedLevel;
            
            // Проверяем, пройден ли предыдущий уровень
            let prevLevelCompleted = true;
            if (i > 1) {
                prevLevelCompleted = checkLevelCompleted(i - 1);
            }

            const btn = document.createElement('button');
            let statusText;

            if (i === currentLevel) {
                statusText = 'Играешь';
            } else if (isUnlocked && prevLevelCompleted) {
                statusText = 'Выбрать';
            } else if (isUnlocked && !prevLevelCompleted) {
                statusText = 'Сначала пройди предыдущий уровень';
            } else {
                if (coinsCollected >= requiredCoins && prevLevelCompleted) {
                    statusText = `Купить за ${requiredCoins} 🪙`;
                } else {
                    statusText = `🔒 ${requiredCoins} 🪙`;
                }
            }

            btn.innerHTML = `<span>Уровень ${i}: ${lvlData.name}</span><span style="color: ${(isUnlocked && prevLevelCompleted) ? 'var(--primary)' : '#ccc'};">${statusText}</span>`;

            if (isUnlocked && prevLevelCompleted) {
                btn.disabled = false;
                btn.style.borderColor = lvlData.color;
                btn.onclick = () => startLevel(i);
            } else {
                if (coinsCollected >= requiredCoins && prevLevelCompleted && !isUnlocked) {
                    btn.disabled = false;
                    btn.style.borderColor = lvlData.color;
                    btn.onclick = () => {
                        if (confirm(`Купить уровень ${i} за ${requiredCoins} монет?`)) {
                            if (coinsCollected >= requiredCoins) {
                                coinsCollected -= requiredCoins;
                                unlockedLevel = i;
                                saveProgress();
                                updateUI();
                                showLevelSelect();
                            }
                        }
                    };
                } else {
                    btn.disabled = true;
                    btn.style.borderColor = '#555';
                }
            }

            container.appendChild(btn);
        }
        document.getElementById('level-select-modal').style.display = 'flex';
    }

    // Функция проверки пройденности уровня
    function checkLevelCompleted(level) {
        // Уровень считается пройденным, если игрок достиг 100% дружбы на нем
        // или если он уже покупал следующий уровень
        const levelMaxFriendship = getFriendshipRangeForLevel(level).max;
        
        // Если уровень отмечен как пройденный в completedLevels
        if (completedLevels[level]) {
            return true;
        }
        
        // Или если дружба достигла максимума для этого уровня
        return friendship >= levelMaxFriendship || unlockedLevel > level;
    }

    function getFriendshipRangeForLevel(level) {
        switch(level) {
            case 1: return { min: 0, max: 100 };
            case 2: return { min: 100, max: 200 };
            case 3: return { min: 200, max: 300 };
            case 4: return { min: 300, max: 400 };
            case 5: return { min: 400, max: 500 };
            default: return { min: 0, max: 100 };
        }
    }

    function pushInput(x, y) {
        inputQueue.push({x, y});
        if(inputQueue.length > 2) inputQueue.shift();
    }

    // Клавиатура
     document.addEventListener('keydown', e => {
        if (!isPaused && (e.keyCode >= 37 && e.keyCode <= 40)) {
            e.preventDefault();
            switch(e.keyCode) {
                case 37: pushInput(-1, 0); break;
                case 38: pushInput(0, -1); break;
                case 39: pushInput(1, 0); break;
                case 40: pushInput(0, 1); break;
            }
        } else if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
             if (document.getElementById('quiz-modal').style.display !== 'flex') {
                togglePause();
            }
        }
        // Добавляем управление W A S D
        else if (!isPaused) {
            switch(e.key.toLowerCase()) {
                case 'w':
                    e.preventDefault();
                    pushInput(0, -1);
                    break;
                case 's':
                    e.preventDefault();
                    pushInput(0, 1);
                    break;
                case 'a':
                    e.preventDefault();
                    pushInput(-1, 0);
                    break;
                case 'd':
                    e.preventDefault();
                    pushInput(1, 0);
                    break;
            }
        }
    });
    

    // Тач управление
    const bindBtn = (id, x, y) => {
        const b = document.getElementById(id);
        const setBg = (bg) => b.style.background = bg;
        const handleEvent = (e) => {
            if (!isPaused) pushInput(x, y);
            setBg("rgba(255,255,255,0.3)");
            playClickSound();
            e.preventDefault();
        };
        b.addEventListener('touchstart', handleEvent, { passive: false });
        b.addEventListener('touchend', () => setBg(""), { passive: false });
        b.addEventListener('mousedown', handleEvent);
        b.addEventListener('mouseup', () => setBg(""));
    };
    bindBtn('btn-up', 0, -1);
    bindBtn('btn-down', 0, 1);
    bindBtn('btn-left', -1, 0);
    bindBtn('btn-right', 1, 0);

    // --- ЕЖЕДНЕВНЫЕ ЗАДАНИЯ ---
    function loadDailyQuests() {
        const saved = localStorage.getItem('dailyQuests');
        if (saved) {
            dailyQuests = JSON.parse(saved);
            
            const now = new Date();
            const lastDate = new Date(dailyQuests.date);
            const hoursDiff = (now - lastDate) / (1000 * 60 * 60);
            
            if (hoursDiff >= 24) {
                resetDailyQuests();
            }
        } else {
            resetDailyQuests();
        }
    }

    function resetDailyQuests() {
        dailyQuests.date = new Date().toISOString();
        dailyQuests.questsProgress = {};
        
        Object.keys(DAILY_QUESTS).forEach(questId => {
            dailyQuests.questsProgress[questId] = {
                progress: 0,
                completed: false,
                claimed: false
            };
        });
        
        saveDailyQuests();
    }

    function saveDailyQuests() {
        localStorage.setItem('dailyQuests', JSON.stringify(dailyQuests));
    }

    function updateQuestProgress(questId, amount = 1) {
        if (!dailyQuests.questsProgress[questId]) return;
        
        const quest = dailyQuests.questsProgress[questId];
        if (quest.completed) return;
        
        quest.progress += amount;
        
        if (quest.progress >= DAILY_QUESTS[questId].target) {
            quest.progress = DAILY_QUESTS[questId].target;
            quest.completed = true;
            
            showQuestNotification(DAILY_QUESTS[questId].name);
        }
        
        saveDailyQuests();
    }

    function showQuestNotification(questName) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.5s ease, slideOut 0.5s ease 2.5s forwards;
            max-width: 300px;
        `;
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="font-size: 1.5rem;">🎉</div>
                <div>
                    <div style="font-weight: bold; margin-bottom: 5px;">Задание выполнено!</div>
                    <div style="font-size: 0.9em;">${questName}</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    function showDailyQuests() {
        hideAllModals();
        isPaused = true;
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'daily-quests-modal';
        modal.style.display = 'flex';
        
        const now = new Date();
        const nextReset = new Date(dailyQuests.date);
        nextReset.setHours(nextReset.getHours() + 24);
        const timeLeft = Math.max(0, Math.floor((nextReset - now) / (1000 * 60 * 60)));
        
        modal.innerHTML = `
            <div class="modal-box">
                <h2>🎯 Ежедневные задания</h2>
                <p style="color: #aaa; margin-bottom: 15px;">Обновление через: ${timeLeft}ч</p>
                
                <div id="quests-list" style="margin: 20px 0;">
                    ${Object.values(DAILY_QUESTS).map(quest => {
                        const progress = dailyQuests.questsProgress[quest.id] || { progress: 0, completed: false, claimed: false };
                        const percentage = Math.min(100, (progress.progress / quest.target) * 100);
                        
                        return `
                            <div class="quest-item" style="background: #333; padding: 15px; border-radius: 10px; margin-bottom: 10px; border: 2px solid ${progress.completed ? '#4CAF50' : '#555'}">
                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                    <div style="font-size: 1.5rem;">${quest.icon}</div>
                                    <div style="flex-grow: 1;">
                                        <div style="font-weight: bold;">${quest.name}</div>
                                        <div style="font-size: 0.9em; color: #aaa;">${quest.description}</div>
                                    </div>
                                    <div style="font-size: 0.9em; color: ${progress.completed ? '#4CAF50' : '#FFD700'}">
                                        ${progress.progress}/${quest.target}
                                    </div>
                                </div>
                                
                                <div style="background: #555; height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 10px;">
                                    <div style="background: linear-gradient(90deg, #4CAF50, #8BC34A); height: 100%; width: ${percentage}%; transition: width 0.5s;"></div>
                                </div>
                                
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <div style="color: #FFD700;">
                                        Награда: ${quest.reward.apples} 🍎 + ${quest.reward.coins} 🪙
                                    </div>
                                    <button onclick="claimQuestReward('${quest.id}')" 
                                        style="background: ${progress.completed && !progress.claimed ? '#4CAF50' : '#555'}; 
                                               color: white; 
                                               border: none; 
                                               padding: 8px 15px; 
                                               border-radius: 5px; 
                                               cursor: ${progress.completed && !progress.claimed ? 'pointer' : 'not-allowed'};"
                                        ${!(progress.completed && !progress.claimed) ? 'disabled' : ''}>
                                        ${progress.claimed ? 'Получено' : (progress.completed ? 'Получить' : 'Не выполнено')}
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <button class="btn-ans" onclick="showMainMenu()" style="width: 100%;">⬅️ Назад в Меню</button>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    function claimQuestReward(questId) {
        const questProgress = dailyQuests.questsProgress[questId];
        if (!questProgress || !questProgress.completed || questProgress.claimed) return;
        
        const quest = DAILY_QUESTS[questId];
        
        totalApplesCollected += quest.reward.apples;
        coinsCollected += quest.reward.coins;
        questProgress.claimed = true;
        
        saveDailyQuests();
        saveProgress();
        updateUI();
        
        alert(`🎉 Награда получена: ${quest.reward.apples} 🍎 и ${quest.reward.coins} 🪙`);
        
        // Перезагружаем окно заданий
        const modal = document.getElementById('daily-quests-modal');
        if (modal) modal.remove();
        showDailyQuests();
    }

    // Функции отслеживания заданий
    function trackApplesEaten() {
        updateQuestProgress('eatApples');
    }

    function trackSkinPurchased() {
        updateQuestProgress('buySkin');
    }

    function trackChestOpened() {
        updateQuestProgress('openChest');
    }

    // Обновим функцию openChestFromInventory для отслеживания
    const originalOpenChestFromInventory = openChestFromInventory;
    openChestFromInventory = function(chestId) {
        trackChestOpened();
        return originalOpenChestFromInventory.call(this, chestId);
    };

    // --- ФИНАЛЬНЫЙ ЗАПУСК ---
    function init() {
        // Инициализация загрузки аватарки
        setupAvatarUpload();
        
        // Проверяем, есть ли данные Telegram при загрузке
        const telegramData = localStorage.getItem('telegram_user_data');
        if (telegramData) {
            const user = JSON.parse(telegramData);
            nickname = user.username || user.first_name || nickname;
        }
        
        loadProgress();
        loadDailyQuests(); // Загружаем ежедневные задания
        
        if (deviceMode) {
            setDeviceMode(deviceMode);
        } else {
            hideAllModals();
            document.getElementById('device-select-modal').style.display = 'flex';
            setupCanvasAndGrid();
        }
        drawGame();
        
        if (musicEnabled) {
            const music = document.getElementById('backgroundMusic');
            music.play().catch(e => console.log("Автозапуск музыки не удался: ", e));
        }
    }

    init();