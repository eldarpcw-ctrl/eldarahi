// ============================================================
//  STUDY EXCEL — app.js
//  Part 1: i18n translations + lesson data
// ============================================================

'use strict';

// ---------- LANGUAGE STATE ----------
let currentLang = localStorage.getItem('lang') || 'ru';

// ---------- TRANSLATIONS ----------
const i18n = {
    ru: {
        tagline: 'Excel & ИИ Учитель',
        hero_badge: 'ИИ-учитель онлайн',
        hero_title1: 'Изучай Excel',
        hero_title2: 'быстро и легко',
        hero_subtitle: 'Интерактивные уроки, практика с мгновенной проверкой, тесты и встроенный ИИ-учитель. Всё на русском и кыргызском языках.',
        btn_start: 'Начать обучение',
        btn_ask_ai: 'Спросить ИИ',
        stat_lessons: 'Уроков',
        stat_exercises: 'Упражнений',
        stat_questions: 'Вопросов в тестах',
        stat_langs: 'Языка обучения',
        sections_title: 'Разделы',
        sections_title2: 'курса',
        sections_desc: 'Выберите тему и сразу начните учиться',
        level_beginner: 'Начальный',
        level_intermediate: 'Средний',
        level_advanced: 'Продвинутый',
        topic_basic: 'Основные функции',
        topic_basic_desc: 'SUM, AVERAGE, COUNT, MAX, MIN — самые нужные функции для работы с числами',
        topic_logic: 'Логические функции',
        topic_logic_desc: 'IF, AND, OR, NOT, IFS — принимай решения с помощью формул',
        topic_lookup: 'Поиск и ссылки',
        topic_lookup_desc: 'VLOOKUP, HLOOKUP, INDEX, MATCH — найди любые данные мгновенно',
        topic_text: 'Текстовые функции',
        topic_text_desc: 'CONCATENATE, LEFT, RIGHT, MID, LEN, TRIM — работай с текстом как профессионал',
        topic_date: 'Дата и время',
        topic_date_desc: 'TODAY, NOW, DATE, YEAR, MONTH, DAY — управляй датами',
        topic_advanced: 'Продвинутые функции',
        topic_advanced_desc: 'SUMIF, COUNTIF, массивы — стань мастером Excel',
        lessons_count: 'уроков',
        btn_study: 'Учиться',
        nav_home: 'Главная',
        nav_lessons: 'Уроки',
        nav_practice: 'Практика',
        nav_tests: 'Тесты',
        nav_ai: 'ИИ Учитель',
        sidebar_lessons: 'Уроки',
        select_lesson: 'Выберите урок из списка слева для начала обучения.',
        practice_title: 'Практика',
        practice_desc: 'Введи правильную формулу Excel и проверь себя',
        tests_title: 'Тесты',
        tests_desc: 'Проверь свои знания по функциям Excel',
        test_basic: 'Тест: Основные функции',
        test_basic_desc: '10 вопросов по SUM, AVERAGE, COUNT и другим базовым функциям',
        test_logic: 'Тест: Логические функции',
        test_logic_desc: '10 вопросов по IF, AND, OR, IFS и условным формулам',
        test_mixed: 'Общий тест',
        test_mixed_desc: '15 вопросов по всем разделам курса',
        questions: 'вопросов',
        btn_start_test: 'Начать',
        topics_title: 'Темы вопросов',
        topic_chip_sum: 'Как работает SUM?',
        topic_chip_if: 'Объясни функцию IF',
        topic_chip_vlookup: 'Что такое VLOOKUP?',
        topic_chip_count: 'COUNT vs COUNTA',
        topic_chip_date: 'Работа с датами',
        topic_chip_index: 'INDEX + MATCH',
        topic_chip_concat: 'Объединение текста',
        topic_chip_pivot: 'Сводные таблицы',
        ai_name: 'ИИ-учитель Excel',
        ai_online: 'Онлайн',
        ai_welcome: 'Привет! Я твой ИИ-учитель по Excel 👋\n\nЯ помогу тебе разобраться с любой функцией Excel простым и понятным языком. Задай мне вопрос или выбери тему слева!',
        chat_placeholder: 'Задай вопрос об Excel...',
        quick_sum: 'SUM', quick_if: 'IF', quick_vlookup: 'VLOOKUP', quick_pivot: 'Сводные', quick_date: 'Даты',
        check_btn: 'Проверить',
        correct_msg: '✅ Правильно! Отличная работа!',
        wrong_msg: '❌ Неверно. Правильный ответ: ',
        hint_label: 'Подсказка: ',
        next_question: 'Следующий вопрос →',
        finish_test: 'Завершить тест',
        result_title: 'Тест завершён!',
        result_great: 'Отлично! Ты хорошо знаешь Excel! 🏆',
        result_good: 'Хорошо! Продолжай практиковаться! 👍',
        result_try: 'Попробуй ещё раз, у тебя получится! 💪',
        restart_test: 'Пройти ещё раз',
        back_tests: 'Все тесты',
        question_of: 'Вопрос',
        question_of2: 'из',
    },
    ky: {
        tagline: 'Excel & ЖИ Мугалим',
        hero_badge: 'ЖИ-мугалим онлайн',
        hero_title1: 'Excel үйрөн',
        hero_title2: 'тез жана оңой',
        hero_subtitle: 'Интерактивдүү сабактар, практика, тесттер жана жасалма интеллект мугалим. Орус жана кыргыз тилдеринде.',
        btn_start: 'Окууну баштоо',
        btn_ask_ai: 'ЖИден сура',
        stat_lessons: 'Сабак',
        stat_exercises: 'Тапшырма',
        stat_questions: 'Тест суроосу',
        stat_langs: 'Окуу тили',
        sections_title: 'Бөлүмдөр',
        sections_title2: 'курсу',
        sections_desc: 'Теманы тандап, окууну баштаңыз',
        level_beginner: 'Башталгыч',
        level_intermediate: 'Орто',
        level_advanced: 'Жогорку',
        topic_basic: 'Негизги функциялар',
        topic_basic_desc: 'SUM, AVERAGE, COUNT, MAX, MIN — сандар менен иш жүргүзүүнүн эң керектүү функциялары',
        topic_logic: 'Логикалык функциялар',
        topic_logic_desc: 'IF, AND, OR, NOT, IFS — формулалар аркылуу чечим кабыл ал',
        topic_lookup: 'Издөө жана шилтемелер',
        topic_lookup_desc: 'VLOOKUP, HLOOKUP, INDEX, MATCH — каалаган маалыматты тез тап',
        topic_text: 'Текст функциялары',
        topic_text_desc: 'CONCATENATE, LEFT, RIGHT, MID, LEN, TRIM — текст менен кесипкөй иштеңиз',
        topic_date: 'Дата жана убакыт',
        topic_date_desc: 'TODAY, NOW, DATE, YEAR, MONTH, DAY — даталарды башкар',
        topic_advanced: 'Жогорку функциялар',
        topic_advanced_desc: 'SUMIF, COUNTIF, массивдер — Excel чебери бол',
        lessons_count: 'сабак',
        btn_study: 'Окуу',
        nav_home: 'Башкы бет',
        nav_lessons: 'Сабактар',
        nav_practice: 'Практика',
        nav_tests: 'Тесттер',
        nav_ai: 'ЖИ Мугалим',
        sidebar_lessons: 'Сабактар',
        select_lesson: 'Окууну баштоо үчүн сол жактан сабакты тандаңыз.',
        practice_title: 'Практика',
        practice_desc: 'Туура Excel формуласын жазып, өзүңдү текшер',
        tests_title: 'Тесттер',
        tests_desc: 'Excel функциялары боюнча билимиңди текшер',
        test_basic: 'Тест: Негизги функциялар',
        test_basic_desc: 'SUM, AVERAGE, COUNT жана башка функциялар боюнча 10 суроо',
        test_logic: 'Тест: Логикалык функциялар',
        test_logic_desc: 'IF, AND, OR, IFS боюнча 10 суроо',
        test_mixed: 'Жалпы тест',
        test_mixed_desc: 'Курстун бардык бөлүмдөрү боюнча 15 суроо',
        questions: 'суроо',
        btn_start_test: 'Баштоо',
        topics_title: 'Суроо темалары',
        topic_chip_sum: 'SUM кандай иштейт?',
        topic_chip_if: 'IF функциясын түшүндүр',
        topic_chip_vlookup: 'VLOOKUP деген эмне?',
        topic_chip_count: 'COUNT жана COUNTA',
        topic_chip_date: 'Даталар менен иш',
        topic_chip_index: 'INDEX + MATCH',
        topic_chip_concat: 'Текстти бириктирүү',
        topic_chip_pivot: 'Жыйынды таблицалар',
        ai_name: 'ЖИ Excel Мугалим',
        ai_online: 'Онлайн',
        ai_welcome: 'Салам! Мен сенин Excel мугалиминмин 👋\n\nМен сага Excel функцияларын жөнөкөй жана түшүнүктүү тилде түшүндүрөм. Суроо бер же сол жактан тема тандап!',
        chat_placeholder: 'Excel боюнча суроо бер...',
        quick_sum: 'SUM', quick_if: 'IF', quick_vlookup: 'VLOOKUP', quick_pivot: 'Жыйынды', quick_date: 'Даталар',
        check_btn: 'Текшерүү',
        correct_msg: '✅ Туура! Мыкты иш!',
        wrong_msg: '❌ Туура эмес. Туура жооп: ',
        hint_label: 'Кеңеш: ',
        next_question: 'Кийинки суроо →',
        finish_test: 'Тестти бүтүрүү',
        result_title: 'Тест аяктады!',
        result_great: 'Өтө жакшы! Excel жакшы билесиң! 🏆',
        result_good: 'Жакшы! Практиканы улантыңыз! 👍',
        result_try: 'Дагы бир жолу көрүп көр! 💪',
        restart_test: 'Кайра өтүү',
        back_tests: 'Бардык тесттер',
        question_of: 'Суроо',
        question_of2: 'дан',
    }
};

// ---------- LESSON CONTENT ----------
const lessonCategories = {
    basic: {
        ru: 'Основные функции',
        ky: 'Негизги функциялар',
        icon: '🔢'
    },
    logic: {
        ru: 'Логические функции',
        ky: 'Логикалык функциялар',
        icon: '🔀'
    },
    lookup: {
        ru: 'Поиск и ссылки',
        ky: 'Издөө жана шилтемелер',
        icon: '🔍'
    },
    text: {
        ru: 'Текстовые функции',
        ky: 'Текст функциялары',
        icon: '📝'
    },
    date: {
        ru: 'Дата и время',
        ky: 'Дата жана убакыт',
        icon: '📅'
    }
};

const lessons = [
    // ---- BASIC ----
    {
        id: 'sum', cat: 'basic',
        title: { ru: 'Функция SUM — Сумма', ky: 'SUM функциясы — Жыйынды' },
        body: {
            ru: `<h3>Что такое SUM?</h3>
<p>Функция <strong>SUM</strong> складывает все числа в указанном диапазоне. Это самая используемая функция в Excel!</p>
<div class="formula-box">=SUM(число1; число2; ...)</div>
<h3>Примеры использования</h3>
<p>Посчитать сумму чисел от A1 до A10:</p>
<div class="formula-box">=SUM(A1:A10)</div>
<p>Сложить несколько отдельных ячеек:</p>
<div class="formula-box">=SUM(A1; B2; C3)</div>
<p>Сложить несколько диапазонов:</p>
<div class="formula-box">=SUM(A1:A5; C1:C5)</div>
<h3>Таблица примеров</h3>
<table class="example-table"><thead><tr><th>Формула</th><th>Результат</th><th>Описание</th></tr></thead>
<tbody>
<tr><td>=SUM(1;2;3)</td><td>6</td><td>Складывает числа 1, 2 и 3</td></tr>
<tr><td>=SUM(A1:A5)</td><td>Сумма A1..A5</td><td>Суммирует диапазон</td></tr>
<tr><td>=SUM(A:A)</td><td>Сумма столбца A</td><td>Суммирует весь столбец</td></tr>
</tbody></table>
<h3>Советы</h3>
<ul><li>Используй <strong>Alt + =</strong> чтобы быстро вставить SUM</li>
<li>SUM игнорирует текстовые ячейки и пустые ячейки</li>
<li>Можно суммировать до 255 аргументов</li></ul>`,
            ky: `<h3>SUM деген эмне?</h3>
<p><strong>SUM</strong> функциясы белгиленген диапазондогу бардык сандарды кошот. Бул Excel'дин эң көп колдонулуучу функциясы!</p>
<div class="formula-box">=SUM(сан1; сан2; ...)</div>
<h3>Колдонуу мисалдары</h3>
<p>A1ден A10го чейинки сандардын суммасын эсептөө:</p>
<div class="formula-box">=SUM(A1:A10)</div>
<p>Бир нече жеке уячаларды кошуу:</p>
<div class="formula-box">=SUM(A1; B2; C3)</div>
<h3>Мисал таблицасы</h3>
<table class="example-table"><thead><tr><th>Формула</th><th>Натыйжа</th><th>Сүрөттөмө</th></tr></thead>
<tbody>
<tr><td>=SUM(1;2;3)</td><td>6</td><td>1, 2 жана 3 санын кошот</td></tr>
<tr><td>=SUM(A1:A5)</td><td>A1..A5 суммасы</td><td>Диапазонду суммалайт</td></tr>
</tbody></table>
<h3>Кеңештер</h3>
<ul><li><strong>Alt + =</strong> баскычын басып SUM'ду тез киргиз</li>
<li>SUM текст уячаларын жана бош уячаларды эске албайт</li></ul>`
        }
    },
    {
        id: 'average', cat: 'basic',
        title: { ru: 'Функция AVERAGE — Среднее', ky: 'AVERAGE функциясы — Орточо' },
        body: {
            ru: `<h3>Что такое AVERAGE?</h3>
<p><strong>AVERAGE</strong> вычисляет среднее арифметическое значение чисел в диапазоне.</p>
<div class="formula-box">=AVERAGE(число1; число2; ...)</div>
<h3>Примеры</h3>
<p>Средняя оценка студентов (ячейки B2:B20):</p>
<div class="formula-box">=AVERAGE(B2:B20)</div>
<h3>Таблица примеров</h3>
<table class="example-table"><thead><tr><th>Данные</th><th>Формула</th><th>Результат</th></tr></thead>
<tbody>
<tr><td>10, 20, 30</td><td>=AVERAGE(10;20;30)</td><td>20</td></tr>
<tr><td>A1:A5 = {5,10,15,20,25}</td><td>=AVERAGE(A1:A5)</td><td>15</td></tr>
</tbody></table>
<h3>Советы</h3>
<ul><li>AVERAGE игнорирует пустые ячейки, но не нули</li>
<li>Для среднего с условием используй AVERAGEIF</li></ul>`,
            ky: `<h3>AVERAGE деген эмне?</h3>
<p><strong>AVERAGE</strong> диапазондогу сандардын орточо арифметикалык маанисин эсептейт.</p>
<div class="formula-box">=AVERAGE(сан1; сан2; ...)</div>
<h3>Мисалдар</h3>
<p>Студенттердин орточо баасы (B2:B20 уячалары):</p>
<div class="formula-box">=AVERAGE(B2:B20)</div>
<h3>Кеңештер</h3>
<ul><li>AVERAGE бош уячаларды эске албайт, бирок нолдорду эске алат</li>
<li>Шарт менен орточо алуу үчүн AVERAGEIF колдон</li></ul>`
        }
    },
    {
        id: 'count', cat: 'basic',
        title: { ru: 'COUNT и COUNTA — Подсчёт', ky: 'COUNT жана COUNTA — Саноо' },
        body: {
            ru: `<h3>COUNT — подсчёт чисел</h3>
<p><strong>COUNT</strong> считает количество ячеек с числами в диапазоне.</p>
<div class="formula-box">=COUNT(A1:A100)</div>
<h3>COUNTA — подсчёт непустых ячеек</h3>
<p><strong>COUNTA</strong> считает все непустые ячейки (числа, текст, даты).</p>
<div class="formula-box">=COUNTA(A1:A100)</div>
<table class="example-table"><thead><tr><th>Функция</th><th>Считает</th><th>Игнорирует</th></tr></thead>
<tbody>
<tr><td>COUNT</td><td>Только числа</td><td>Текст, пустые</td></tr>
<tr><td>COUNTA</td><td>Числа + текст + даты</td><td>Только пустые</td></tr>
<tr><td>COUNTBLANK</td><td>Пустые ячейки</td><td>Всё заполненное</td></tr>
</tbody></table>`,
            ky: `<h3>COUNT — сандарды саноо</h3>
<p><strong>COUNT</strong> диапазондо сандары бар уячаларды санайт.</p>
<div class="formula-box">=COUNT(A1:A100)</div>
<h3>COUNTA — бош эмес уячаларды саноо</h3>
<p><strong>COUNTA</strong> бош эмес бардык уячаларды санайт (сандар, текст, даталар).</p>
<div class="formula-box">=COUNTA(A1:A100)</div>`
        }
    },
    {
        id: 'maxmin', cat: 'basic',
        title: { ru: 'MAX и MIN — Максимум и минимум', ky: 'MAX жана MIN — Максимум жана минимум' },
        body: {
            ru: `<h3>MAX — наибольшее значение</h3>
<p>Возвращает самое большое число в диапазоне.</p>
<div class="formula-box">=MAX(A1:A50)</div>
<h3>MIN — наименьшее значение</h3>
<p>Возвращает самое маленькое число в диапазоне.</p>
<div class="formula-box">=MIN(A1:A50)</div>
<table class="example-table"><thead><tr><th>Данные</th><th>MAX</th><th>MIN</th></tr></thead>
<tbody><tr><td>5, 12, 3, 8, 20</td><td>20</td><td>3</td></tr></tbody></table>`,
            ky: `<h3>MAX — эң чоң маани</h3>
<p>Диапазондогу эң чоң санды кайтарат.</p>
<div class="formula-box">=MAX(A1:A50)</div>
<h3>MIN — эң кичине маани</h3>
<p>Диапазондогу эң кичине санды кайтарат.</p>
<div class="formula-box">=MIN(A1:A50)</div>`
        }
    },
    // ---- LOGIC ----
    {
        id: 'if', cat: 'logic',
        title: { ru: 'Функция IF — Условие', ky: 'IF функциясы — Шарт' },
        body: {
            ru: `<h3>Что такое IF?</h3>
<p><strong>IF</strong> — это логическая функция, которая проверяет условие и выполняет одно действие если условие выполнено, и другое — если нет.</p>
<div class="formula-box">=IF(условие; значение_если_ИСТИНА; значение_если_ЛОЖЬ)</div>
<h3>Примеры</h3>
<p>Проверить, сдал ли студент экзамен (оценка в A1):</p>
<div class="formula-box">=IF(A1>=60; "Сдал"; "Не сдал")</div>
<p>Скидка 10% если покупка больше 1000:</p>
<div class="formula-box">=IF(B2>1000; B2*0.9; B2)</div>
<h3>Вложенные IF</h3>
<div class="formula-box">=IF(A1>=90;"Отлично";IF(A1>=70;"Хорошо";IF(A1>=50;"Удовл.";"Плохо")))</div>`,
            ky: `<h3>IF деген эмне?</h3>
<p><strong>IF</strong> — шартты текшерип, шарт аткарылса бир нерсени, аткарылбаса башка нерсени кайтаруучу логикалык функция.</p>
<div class="formula-box">=IF(шарт; ЧЫНЫ болсо; ЖАЛГАН болсо)</div>
<h3>Мисалдар</h3>
<p>Студент экзаменди тапшырдыбы (A1 уячасындагы баа):</p>
<div class="formula-box">=IF(A1>=60; "Тапшырды"; "Тапшырган жок")</div>`
        }
    },
    {
        id: 'and_or', cat: 'logic',
        title: { ru: 'AND и OR — Логика', ky: 'AND жана OR — Логика' },
        body: {
            ru: `<h3>AND — И (все условия должны быть верны)</h3>
<div class="formula-box">=AND(условие1; условие2; ...)</div>
<p>Пример: студент сдал ОБА экзамена?</p>
<div class="formula-box">=AND(A1>=60; B1>=60)</div>
<h3>OR — ИЛИ (хотя бы одно условие верно)</h3>
<div class="formula-box">=OR(условие1; условие2; ...)</div>
<p>Пример: продукт в одном из двух складов?</p>
<div class="formula-box">=OR(A1="Склад1"; A1="Склад2")</div>
<h3>Совместное использование с IF</h3>
<div class="formula-box">=IF(AND(A1>0;B1>0);"Оба положит.";"Есть отриц.")</div>`,
            ky: `<h3>AND — ЖАНА (бардык шарттар аткарылышы керек)</h3>
<div class="formula-box">=AND(шарт1; шарт2; ...)</div>
<p>Мисал: студент ЭКИ экзаменди тапшырдыбы?</p>
<div class="formula-box">=AND(A1>=60; B1>=60)</div>
<h3>OR — ЖЕ (кеминде бир шарт аткарылышы керек)</h3>
<div class="formula-box">=OR(шарт1; шарт2; ...)</div>`
        }
    },
    // ---- LOOKUP ----
    {
        id: 'vlookup', cat: 'lookup',
        title: { ru: 'VLOOKUP — Вертикальный поиск', ky: 'VLOOKUP — Вертикалдык издөө' },
        body: {
            ru: `<h3>Что такое VLOOKUP?</h3>
<p><strong>VLOOKUP</strong> ищет значение в первом столбце таблицы и возвращает значение из указанного столбца той же строки.</p>
<div class="formula-box">=VLOOKUP(что_ищем; таблица; номер_столбца; точность)</div>
<h3>Параметры</h3>
<ul>
<li><strong>что_ищем</strong> — значение для поиска (например, имя или код)</li>
<li><strong>таблица</strong> — диапазон с данными</li>
<li><strong>номер_столбца</strong> — из какого столбца вернуть результат</li>
<li><strong>точность</strong> — 0 (точный поиск) или 1 (приближённый)</li>
</ul>
<h3>Пример</h3>
<p>Найти зарплату сотрудника по имени в A2:</p>
<div class="formula-box">=VLOOKUP(A2; B:D; 3; 0)</div>`,
            ky: `<h3>VLOOKUP деген эмне?</h3>
<p><strong>VLOOKUP</strong> таблицанын биринчи мамычасынан маани издейт жана ошол сапынын белгиленген мамычасынан маани кайтарат.</p>
<div class="formula-box">=VLOOKUP(эмнени_издейбиз; таблица; мамыча_номери; так)</div>
<h3>Мисал</h3>
<p>A2 уячасындагы аты боюнча айлыкты табуу:</p>
<div class="formula-box">=VLOOKUP(A2; B:D; 3; 0)</div>`
        }
    },
    {
        id: 'index_match', cat: 'lookup',
        title: { ru: 'INDEX + MATCH — Мощный поиск', ky: 'INDEX + MATCH — Күчтүү издөө' },
        body: {
            ru: `<h3>Почему INDEX+MATCH лучше VLOOKUP?</h3>
<p>INDEX+MATCH не ограничен поиском только в первом столбце и работает быстрее с большими данными.</p>
<h3>Синтаксис</h3>
<div class="formula-box">=INDEX(диапазон_результата; MATCH(что_ищем; диапазон_поиска; 0))</div>
<h3>Пример</h3>
<p>Найти цену товара по его названию:</p>
<div class="formula-box">=INDEX(C2:C100; MATCH(F1; A2:A100; 0))</div>`,
            ky: `<h3>INDEX+MATCH эмне үчүн VLOOKUP'тан жакшы?</h3>
<p>INDEX+MATCH биринчи мамычадан гана издөө менен чектелбейт жана чоң берилиштер менен тезирээк иштейт.</p>
<h3>Синтаксис</h3>
<div class="formula-box">=INDEX(натыйжа_диапазону; MATCH(эмнени_издейбиз; издөө_диапазону; 0))</div>`
        }
    },
    // ---- TEXT ----
    {
        id: 'concat', cat: 'text',
        title: { ru: 'Объединение текста — CONCAT', ky: 'Текстти бириктирүү — CONCAT' },
        body: {
            ru: `<h3>Объединение строк</h3>
<p>Есть несколько способов объединить текст в Excel:</p>
<div class="formula-box">=CONCATENATE(A1; " "; B1)</div>
<div class="formula-box">=A1 &amp; " " &amp; B1</div>
<div class="formula-box">=CONCAT(A1; " "; B1)</div>
<h3>Пример</h3>
<p>Объединить имя (A1) и фамилию (B1):</p>
<div class="formula-box">="Привет, " &amp; A1 &amp; "!"</div>
<table class="example-table"><thead><tr><th>A1</th><th>B1</th><th>Результат</th></tr></thead>
<tbody><tr><td>Иван</td><td>Петров</td><td>Иван Петров</td></tr></tbody></table>`,
            ky: `<h3>Сапты бириктирүү</h3>
<p>Excel'де текстти бириктирүүнүн бир нече жолу бар:</p>
<div class="formula-box">=CONCATENATE(A1; " "; B1)</div>
<div class="formula-box">=A1 &amp; " " &amp; B1</div>
<h3>Мисал</h3>
<p>Аты (A1) жана фамилиясын (B1) бириктирүү:</p>
<div class="formula-box">="Салам, " &amp; A1 &amp; "!"</div>`
        }
    },
    {
        id: 'leftright', cat: 'text',
        title: { ru: 'LEFT, RIGHT, MID — Часть текста', ky: 'LEFT, RIGHT, MID — Текст бөлүгү' },
        body: {
            ru: `<h3>LEFT — первые символы</h3>
<div class="formula-box">=LEFT(текст; количество_символов)</div>
<p>Пример: первые 3 буквы слова "Привет":</p>
<div class="formula-box">=LEFT("Привет"; 3)  → "При"</div>
<h3>RIGHT — последние символы</h3>
<div class="formula-box">=RIGHT("Привет"; 3)  → "вет"</div>
<h3>MID — символы из середины</h3>
<div class="formula-box">=MID(текст; начало; количество)</div>
<div class="formula-box">=MID("Привет"; 2; 3)  → "рив"</div>`,
            ky: `<h3>LEFT — биринчи символдор</h3>
<div class="formula-box">=LEFT(текст; символдор_саны)</div>
<div class="formula-box">=LEFT("Салам"; 3)  → "Сал"</div>
<h3>RIGHT — акыркы символдор</h3>
<div class="formula-box">=RIGHT("Салам"; 3)  → "лам"</div>
<h3>MID — ортосунан символдор</h3>
<div class="formula-box">=MID(текст; башталышы; саны)</div>`
        }
    },
    // ---- DATE ----
    {
        id: 'today_now', cat: 'date',
        title: { ru: 'TODAY и NOW — Текущая дата', ky: 'TODAY жана NOW — Учурдагы дата' },
        body: {
            ru: `<h3>TODAY() — сегодняшняя дата</h3>
<p>Возвращает текущую дату (без времени). Обновляется каждый раз при открытии файла.</p>
<div class="formula-box">=TODAY()</div>
<h3>NOW() — дата и время</h3>
<div class="formula-box">=NOW()</div>
<h3>Полезные примеры</h3>
<p>Сколько дней до события (дата в A1):</p>
<div class="formula-box">=A1-TODAY()</div>
<p>Сколько лет сотруднику (дата рождения в A1):</p>
<div class="formula-box">=DATEDIF(A1;TODAY();"Y")</div>`,
            ky: `<h3>TODAY() — бүгүнкү дата</h3>
<p>Учурдагы датаны кайтарат (убакытсыз). Файл ар ачылганда жаңыланат.</p>
<div class="formula-box">=TODAY()</div>
<h3>NOW() — дата жана убакыт</h3>
<div class="formula-box">=NOW()</div>
<h3>Пайдалуу мисалдар</h3>
<p>Иш-чарага канча күн калды (A1 уячасындагы дата):</p>
<div class="formula-box">=A1-TODAY()</div>`
        }
    }
];
// ============================================================
//  STUDY EXCEL — app.js (Part 2: Practice, Tests, AI, Logic)
// ============================================================

// ---------- PRACTICE EXERCISES ----------
const exercises = [
  {
    id: 'ex1',
    title: { ru: 'Сумма диапазона', ky: 'Диапазонду суммалоо' },
    task: {
      ru: 'Напиши формулу для подсчёта суммы ячеек с A1 по A10',
      ky: 'A1ден A10га чейинки уячалардын суммасын эсептөө формуласын жаз'
    },
    hint: { ru: 'Используй функцию SUM с диапазоном', ky: 'SUM функциясын диапазон менен колдон' },
    answer: '=SUM(A1:A10)',
    aliases: ['=sum(a1:a10)','=SUM(A1:A10)']
  },
  {
    id: 'ex2',
    title: { ru: 'Среднее значение', ky: 'Орточо маани' },
    task: {
      ru: 'Напиши формулу для вычисления среднего значения ячеек B1:B20',
      ky: 'B1:B20 уячаларынын орточо маанисин эсептөө формуласын жаз'
    },
    hint: { ru: 'Используй функцию AVERAGE', ky: 'AVERAGE функциясын колдон' },
    answer: '=AVERAGE(B1:B20)',
    aliases: ['=average(b1:b20)']
  },
  {
    id: 'ex3',
    title: { ru: 'Условие IF', ky: 'IF шарты' },
    task: {
      ru: 'Напиши формулу: если A1 больше 100, вернуть "Да", иначе "Нет"',
      ky: 'A1 100дөн чоң болсо "Ооба", болбосо "Жок" кайтаруучу формула жаз'
    },
    hint: { ru: 'Используй IF(условие; значение1; значение2)', ky: 'IF(шарт; маани1; маани2) колдон' },
    answer: '=IF(A1>100;"Да";"Нет")',
    aliases: ['=if(a1>100;"да";"нет")','=IF(A1>100,"Да","Нет")','=if(a1>100,"да","нет")']
  },
  {
    id: 'ex4',
    title: { ru: 'Максимум', ky: 'Максимум' },
    task: {
      ru: 'Напиши формулу для нахождения максимального значения в диапазоне C1:C50',
      ky: 'C1:C50 диапазонундагы максималдуу маанини табуу формуласын жаз'
    },
    hint: { ru: 'Используй функцию MAX', ky: 'MAX функциясын колдон' },
    answer: '=MAX(C1:C50)',
    aliases: ['=max(c1:c50)']
  },
  {
    id: 'ex5',
    title: { ru: 'Подсчёт чисел', ky: 'Сандарды саноо' },
    task: {
      ru: 'Напиши формулу для подсчёта количества числовых ячеек в диапазоне D1:D30',
      ky: 'D1:D30 диапазонундагы сан уячаларды саноо формуласын жаз'
    },
    hint: { ru: 'Используй функцию COUNT', ky: 'COUNT функциясын колдон' },
    answer: '=COUNT(D1:D30)',
    aliases: ['=count(d1:d30)']
  }
];

// ---------- QUIZ DATA ----------
const quizzes = {
  basic: [
    { q: { ru: 'Какая функция вычисляет сумму чисел?', ky: 'Кайсы функция сандардын суммасын эсептейт?' },
      opts: { ru: ['=SUM()', '=ADD()', '=TOTAL()', '=PLUS()'], ky: ['=SUM()', '=ADD()', '=TOTAL()', '=PLUS()'] }, ans: 0 },
    { q: { ru: 'Что вернёт =SUM(2;3;5)?', ky: '=SUM(2;3;5) эмне кайтарат?' },
      opts: { ru: ['8', '10', '253', '0'], ky: ['8', '10', '253', '0'] }, ans: 1 },
    { q: { ru: 'Как найти среднее значение диапазона A1:A10?', ky: 'A1:A10 диапазонунун орточо маанисин кантип табуу керек?' },
      opts: { ru: ['=AVERAGE(A1:A10)', '=MEAN(A1:A10)', '=MID(A1:A10)', '=AVG(A1:A10)'], ky: ['=AVERAGE(A1:A10)', '=MEAN(A1:A10)', '=MID(A1:A10)', '=AVG(A1:A10)'] }, ans: 0 },
    { q: { ru: 'Какая функция считает ТОЛЬКО числа?', ky: 'Кайсы функция ГАНА сандарды санайт?' },
      opts: { ru: ['COUNTA', 'COUNT', 'COUNTIF', 'COUNTBLANK'], ky: ['COUNTA', 'COUNT', 'COUNTIF', 'COUNTBLANK'] }, ans: 1 },
    { q: { ru: 'Что делает функция MIN?', ky: 'MIN функциясы эмне кылат?' },
      opts: { ru: ['Считает минуты', 'Находит минимальное значение', 'Уменьшает число', 'Удаляет ячейки'], ky: ['Мүнөттөрдү эсептейт', 'Минималдуу маанини табат', 'Санды кичирейтет', 'Уячаларды жок кылат'] }, ans: 1 },
    { q: { ru: 'Быстрая клавиша для SUM?', ky: 'SUM үчүн ылдам баскыч?' },
      opts: { ru: ['Ctrl+S', 'Alt+=', 'Shift+S', 'Ctrl+Sum'], ky: ['Ctrl+S', 'Alt+=', 'Shift+S', 'Ctrl+Sum'] }, ans: 1 },
    { q: { ru: 'Что считает COUNTA?', ky: 'COUNTA эмнени санайт?' },
      opts: { ru: ['Только числа', 'Только текст', 'Все непустые ячейки', 'Только пустые ячейки'], ky: ['Гана сандар', 'Гана текст', 'Бош эмес бардык уячалар', 'Гана бош уячалар'] }, ans: 2 },
    { q: { ru: '=MAX(3;7;2;9;1) вернёт:', ky: '=MAX(3;7;2;9;1) кайтарат:' },
      opts: { ru: ['1', '3', '7', '9'], ky: ['1', '3', '7', '9'] }, ans: 3 },
    { q: { ru: 'SUM игнорирует:', ky: 'SUM нени этибарга албайт:' },
      opts: { ru: ['Числа', 'Текст и пустые ячейки', 'Даты', 'Формулы'], ky: ['Сандар', 'Текст жана бош уячалар', 'Даталар', 'Формулалар'] }, ans: 1 },
    { q: { ru: 'Сколько аргументов максимум у SUM?', ky: 'SUM максималдуу канча аргументке ээ?' },
      opts: { ru: ['10', '50', '255', '1000'], ky: ['10', '50', '255', '1000'] }, ans: 2 }
  ],
  logic: [
    { q: { ru: 'Сколько параметров у функции IF?', ky: 'IF функциясында канча параметр бар?' },
      opts: { ru: ['1', '2', '3', '4'], ky: ['1', '2', '3', '4'] }, ans: 2 },
    { q: { ru: 'Что вернёт =IF(5>3;"Да";"Нет")?', ky: '=IF(5>3;"Ооба";"Жок") эмне кайтарат?' },
      opts: { ru: ['Нет', 'Да', 'TRUE', 'ERROR'], ky: ['Жок', 'Ооба', 'TRUE', 'ERROR'] }, ans: 1 },
    { q: { ru: 'AND вернёт TRUE только если:', ky: 'AND TRUE кайтарат эгер:' },
      opts: { ru: ['Хотя бы одно условие верно', 'Все условия верны', 'Нет условий', 'Одно условие ложь'], ky: ['Кеминде бир шарт туура', 'Бардык шарттар туура', 'Шарттар жок', 'Бир шарт жалган'] }, ans: 1 },
    { q: { ru: 'OR вернёт FALSE если:', ky: 'OR FALSE кайтарат эгер:' },
      opts: { ru: ['Все условия верны', 'Есть хотя бы одно TRUE', 'Все условия ложь', 'Первое условие TRUE'], ky: ['Бардык шарттар туура', 'Кеминде бир TRUE бар', 'Бардык шарттар жалган', 'Биринчи шарт TRUE'] }, ans: 2 },
    { q: { ru: '=IF(AND(A1>0;B1>0);"Оба+";"-") — когда вернёт "Оба+"?', ky: '=IF(AND(A1>0;B1>0);"Экөө+";"-") — "Экөө+" качан кайтарат?' },
      opts: { ru: ['Только A1>0', 'Только B1>0', 'Оба A1 и B1 больше 0', 'Хотя бы один >0'], ky: ['Гана A1>0', 'Гана B1>0', 'Экөө тең >0', 'Кеминде бири >0'] }, ans: 2 },
    { q: { ru: 'NOT(TRUE) возвращает:', ky: 'NOT(TRUE) кайтарат:' },
      opts: { ru: ['TRUE', 'FALSE', '0', '1'], ky: ['TRUE', 'FALSE', '0', '1'] }, ans: 1 },
    { q: { ru: 'Что делает вложенный IF?', ky: 'Уяланган IF эмне кылат?' },
      opts: { ru: ['Ошибается', 'Проверяет несколько условий', 'Работает только с числами', 'Удаляет строки'], ky: ['Ката кетирет', 'Бир нече шартты текшерет', 'Гана сандар менен иштейт', 'Саптарды жок кылат'] }, ans: 1 },
    { q: { ru: '=IF(10=10;"Равно";"Не равно") вернёт:', ky: '=IF(10=10;"Барабар";"Барабар эмес") кайтарат:' },
      opts: { ru: ['Не равно', 'Равно', 'TRUE', '10'], ky: ['Барабар эмес', 'Барабар', 'TRUE', '10'] }, ans: 1 },
    { q: { ru: 'IFS позволяет:', ky: 'IFS мүмкүндүк берет:' },
      opts: { ru: ['Вычислять суммы', 'Проверять много условий без вложения', 'Искать данные', 'Форматировать ячейки'], ky: ['Суммаларды эсептөө', 'Уялатпай көп шартты текшерүү', 'Берилиштерди издөө', 'Уячаларды форматтоо'] }, ans: 1 },
    { q: { ru: 'ЕСЛИ(ЛОЖЬ;1;2) вернёт:', ky: 'IF(FALSE;1;2) кайтарат:' },
      opts: { ru: ['1', '2', 'ЛОЖЬ', 'Ошибку'], ky: ['1', '2', 'ЖАЛГАН', 'Ката'] }, ans: 1 }
  ],
  mixed: [
    { q: { ru: 'Какая функция суммирует по условию?', ky: 'Шарт боюнча кайсы функция суммалайт?' },
      opts: { ru: ['SUM', 'SUMIF', 'COUNTIF', 'AVERAGE'], ky: ['SUM', 'SUMIF', 'COUNTIF', 'AVERAGE'] }, ans: 1 },
    { q: { ru: 'VLOOKUP ищет данные в каком столбце?', ky: 'VLOOKUP берилиштерди кайсы мамычадан издейт?' },
      opts: { ru: ['В последнем', 'В любом', 'В первом столбце таблицы', 'Во втором'], ky: ['Акыркысынан', 'Каалаганынан', 'Таблицанын биринчи мамычасынан', 'Экинчисинен'] }, ans: 2 },
    { q: { ru: 'TODAY() возвращает:', ky: 'TODAY() кайтарат:' },
      opts: { ru: ['Текущее время', 'Текущую дату', 'Дату рождения', 'Год создания файла'], ky: ['Учурдагы убакыт', 'Учурдагы дата', 'Туулган күн', 'Файл жасалган жыл'] }, ans: 1 },
    { q: { ru: 'LEFT("Excel";3) вернёт:', ky: 'LEFT("Excel";3) кайтарат:' },
      opts: { ru: ['Exc', 'xce', 'cel', 'Exc '], ky: ['Exc', 'xce', 'cel', 'Exc '] }, ans: 0 },
    { q: { ru: 'Что делает TRIM?', ky: 'TRIM эмне кылат?' },
      opts: { ru: ['Обрезает числа', 'Удаляет лишние пробелы', 'Сокращает текст', 'Меняет шрифт'], ky: ['Сандарды кыркат', 'Ашыкча боштуктарды жок кылат', 'Текстти кыскартат', 'Шрифтти өзгөртөт'] }, ans: 1 },
    { q: { ru: 'LEN("Excel") вернёт:', ky: 'LEN("Excel") кайтарат:' },
      opts: { ru: ['4', '5', '6', '3'], ky: ['4', '5', '6', '3'] }, ans: 1 },
    { q: { ru: 'INDEX+MATCH лучше VLOOKUP потому что:', ky: 'INDEX+MATCH VLOOKUPтан жакшы, себеби:' },
      opts: { ru: ['Проще писать', 'Может искать в любом столбце', 'Работает только с числами', 'Быстрее открывается'], ky: ['Жазуу оңой', 'Каалаган мамычадан издей алат', 'Гана сандар менен иштейт', 'Тезирээк ачылат'] }, ans: 1 },
    { q: { ru: '=CONCATENATE("Привет";" ";"мир") вернёт:', ky: '=CONCATENATE("Салам";" ";"дүйнө") кайтарат:' },
      opts: { ru: ['Приветмир', 'Привет мир', 'Привет; мир', 'Ошибку'], ky: ['Саламдүйнө', 'Салам дүйнө', 'Салам; дүйнө', 'Ката'] }, ans: 1 },
    { q: { ru: 'DATEDIF используется для:', ky: 'DATEDIF колдонулат:' },
      opts: { ru: ['Сложения чисел', 'Вычисления разницы между датами', 'Поиска данных', 'Форматирования'], ky: ['Сандарды кошуу', 'Даталар арасындагы айырманы эсептөө', 'Берилиштерди издөө', 'Форматтоо'] }, ans: 1 },
    { q: { ru: 'COUNTIF считает ячейки:', ky: 'COUNTIF уячаларды санайт:' },
      opts: { ru: ['С суммой', 'Соответствующие условию', 'Все пустые', 'Только числовые'], ky: ['Суммасы бар', 'Шартка ылайык келгендерди', 'Бардык бош', 'Гана сандуу'] }, ans: 1 },
    { q: { ru: 'Что означает 0 в VLOOKUP?', ky: 'VLOOKUPтагы 0 эмнени билдирет?' },
      opts: { ru: ['Ошибка', 'Приближённый поиск', 'Точный поиск', 'Начало таблицы'], ky: ['Ката', 'Болжолдуу издөө', 'Так издөө', 'Таблицанын башы'] }, ans: 2 },
    { q: { ru: 'NOW() в отличие от TODAY() также возвращает:', ky: "TODAY()'тан айырмаланып, NOW() да кайтарат:" },
      opts: { ru: ['Год', 'Время', 'День недели', 'Месяц'], ky: ['Жыл', 'Убакыт', 'Жуманын күнү', 'Ай'] }, ans: 1 },
    { q: { ru: 'RIGHT("учёба";3) вернёт:', ky: 'RIGHT("окуу";3) кайтарат:' },
      opts: { ru: ['учё', 'ёба', 'уч', 'бу '], ky: ['окуу', 'куу', 'оку', 'уу '] }, ans: 1 },
    { q: { ru: 'Для нахождения минимального числа используй:', ky: 'Минималдуу санды табуу үчүн колдон:' },
      opts: { ru: ['MAX', 'MIN', 'SMALL', 'LOW'], ky: ['MAX', 'MIN', 'SMALL', 'LOW'] }, ans: 1 },
    { q: { ru: 'Сводная таблица нужна для:', ky: 'Жыйынды таблица керек:' },
      opts: { ru: ['Ввода данных', 'Анализа и группировки больших данных', 'Форматирования ячеек', 'Вставки картинок'], ky: ['Берилиштерди киргизүү', 'Чоң берилиштерди анализ жана топтоо', 'Уячаларды форматтоо', 'Сүрөт киргизүү'] }, ans: 1 }
  ]
};

// ---------- AI RESPONSES ----------
const aiResponses = {
  sum: {
    ru: `📊 <strong>Функция SUM</strong> — это просто сложение чисел!\n\n<div class="formula-box">=SUM(A1:A10)</div>\n\n<strong>Зачем нужна?</strong> Она складывает все числа в указанном диапазоне.\n\n<strong>Пример из жизни:</strong> Чтобы посчитать общую сумму покупок за месяц, напишешь:\n<div class="formula-box">=SUM(B2:B32)</div>\n\n💡 <em>Совет:</em> Нажми <strong>Alt+= </strong> — Excel сам вставит SUM!`,
    ky: `📊 <strong>SUM функциясы</strong> — бул жөн гана сандарды кошуу!\n\n<div class="formula-box">=SUM(A1:A10)</div>\n\n<strong>Эмне үчүн керек?</strong> Ал белгиленген диапазондогу бардык сандарды кошот.\n\n💡 <em>Кеңеш:</em> <strong>Alt+=</strong> баскычын бас — Excel SUM'ду өзү киргизет!`
  },
  if: {
    ru: `🔀 <strong>Функция IF</strong> — это «если-то»!\n\n<div class="formula-box">=IF(условие; что_если_ДА; что_если_НЕТ)</div>\n\n<strong>Простой пример:</strong> Если оценка ≥ 60, пишем «Сдал», иначе «Не сдал»:\n<div class="formula-box">=IF(A1>=60; "Сдал"; "Не сдал")</div>\n\n<strong>Как это работает?</strong>\n1. Excel проверяет условие (A1>=60)\n2. Если TRUE → возвращает "Сдал"\n3. Если FALSE → возвращает "Не сдал"\n\n💡 Можно вкладывать несколько IF для сложных условий!`,
    ky: `🔀 <strong>IF функциясы</strong> — бул «эгер-анда»!\n\n<div class="formula-box">=IF(шарт; ООБАдагы_маани; ЖОКтогу_маани)</div>\n\n<strong>Жөнөкөй мисал:</strong> Баа ≥ 60 болсо «Тапшырды», болбосо «Жок»:\n<div class="formula-box">=IF(A1>=60; "Тапшырды"; "Тапшырган жок")</div>\n\n💡 Татаал шарттар үчүн IF'ти уялатса болот!`
  },
  vlookup: {
    ru: `🔍 <strong>VLOOKUP</strong> — поиск в таблице по вертикали!\n\n<div class="formula-box">=VLOOKUP(что_ищем; таблица; номер_столбца; 0)</div>\n\n<strong>Пример:</strong> Есть список сотрудников и зарплат. Найти зарплату Ивана:\n<div class="formula-box">=VLOOKUP("Иван"; A2:C100; 3; 0)</div>\n\n<strong>Параметры:</strong>\n• "Иван" — что ищем\n• A2:C100 — таблица с данными\n• 3 — вернуть значение из 3-го столбца\n• 0 — точный поиск\n\n⚠️ VLOOKUP всегда ищет в ПЕРВОМ столбце таблицы!`,
    ky: `🔍 <strong>VLOOKUP</strong> — таблицадан вертикалдык издөө!\n\n<div class="formula-box">=VLOOKUP(эмнени; таблица; мамыча_номери; 0)</div>\n\n<strong>Мисал:</strong> Кызматкерлер жана айлык тизмеси. Аскарбектин айлыгын табуу:\n<div class="formula-box">=VLOOKUP("Аскарбек"; A2:C100; 3; 0)</div>\n\n⚠️ VLOOKUP дайыма таблицанын БИРИНЧИ мамычасынан издейт!`
  },
  count: {
    ru: `🔢 <strong>COUNT vs COUNTA</strong>:\n\n• <strong>COUNT</strong> — считает только числа\n<div class="formula-box">=COUNT(A1:A100)</div>\n\n• <strong>COUNTA</strong> — считает всё непустое (числа, текст, даты)\n<div class="formula-box">=COUNTA(A1:A100)</div>\n\n• <strong>COUNTBLANK</strong> — считает пустые ячейки\n<div class="formula-box">=COUNTBLANK(A1:A100)</div>\n\n• <strong>COUNTIF</strong> — считает по условию\n<div class="formula-box">=COUNTIF(A1:A100; ">50")</div>`,
    ky: `🔢 <strong>COUNT жана COUNTA айырмасы</strong>:\n\n• <strong>COUNT</strong> — гана сандарды санайт\n<div class="formula-box">=COUNT(A1:A100)</div>\n\n• <strong>COUNTA</strong> — бош эмес баарын санайт\n<div class="formula-box">=COUNTA(A1:A100)</div>\n\n• <strong>COUNTIF</strong> — шарт боюнча санайт\n<div class="formula-box">=COUNTIF(A1:A100; ">50")</div>`
  },
  date: {
    ru: `📅 <strong>Работа с датами в Excel</strong>\n\n<strong>Текущая дата:</strong>\n<div class="formula-box">=TODAY()    // только дата\n=NOW()      // дата + время</div>\n\n<strong>Части даты:</strong>\n<div class="formula-box">=YEAR(A1)   // год\n=MONTH(A1)  // месяц (1-12)\n=DAY(A1)    // день</div>\n\n<strong>Разница между датами (лет):</strong>\n<div class="formula-box">=DATEDIF(начало; конец; "Y")</div>\n\n<strong>Сколько дней осталось:</strong>\n<div class="formula-box">=A1 - TODAY()</div>`,
    ky: `📅 <strong>Excel'де даталар менен иш</strong>\n\n<strong>Учурдагы дата:</strong>\n<div class="formula-box">=TODAY()    // гана дата\n=NOW()      // дата + убакыт</div>\n\n<strong>Датанын бөлүктөрү:</strong>\n<div class="formula-box">=YEAR(A1)   // жыл\n=MONTH(A1)  // ай (1-12)\n=DAY(A1)    // күн</div>\n\n<strong>Айырма (жылдар):</strong>\n<div class="formula-box">=DATEDIF(башы; аягы; "Y")</div>`
  },
  index: {
    ru: `⚡ <strong>INDEX + MATCH — мощная замена VLOOKUP!</strong>\n\n<div class="formula-box">=INDEX(столбец_результата; MATCH(искомое; столбец_поиска; 0))</div>\n\n<strong>Преимущества:</strong>\n• Ищет в ЛЮБОМ столбце (не только первом)\n• Работает быстрее с большими данными\n• Не зависит от порядка столбцов\n\n<strong>Пример:</strong> Найти цену товара, зная его код:\n<div class="formula-box">=INDEX(C2:C100; MATCH(F1; A2:A100; 0))</div>\n\nMATCH найдёт строку с кодом → INDEX вернёт цену из этой строки!`,
    ky: `⚡ <strong>INDEX + MATCH — VLOOKUP'тун күчтүү алмаштыргычы!</strong>\n\n<div class="formula-box">=INDEX(натыйжа_мамычасы; MATCH(издегени; издөө_мамычасы; 0))</div>\n\n<strong>Артыкчылыктары:</strong>\n• Каалаган мамычадан издейт\n• Чоң берилиштер менен тезирээк иштейт\n\nMATCH сапты табат → INDEX ошол саптагы баасын кайтарат!`
  },
  concatenate: {
    ru: `📝 <strong>Объединение текста в Excel</strong>\n\n<strong>Способ 1 — символ &:</strong>\n<div class="formula-box">=A1 & " " & B1</div>\n\n<strong>Способ 2 — CONCAT:</strong>\n<div class="formula-box">=CONCAT(A1; " "; B1)</div>\n\n<strong>Способ 3 — CONCATENATE (старый):</strong>\n<div class="formula-box">=CONCATENATE(A1; " "; B1)</div>\n\n<strong>Пример:</strong> Объединить имя и фамилию:\n<div class="formula-box">=A2 & " " & B2\n// Иван + Петров = "Иван Петров"</div>\n\n💡 Рекомендуй & или CONCAT — они проще!`,
    ky: `📝 <strong>Excel'де текстти бириктирүү</strong>\n\n<strong>1-жол — & символу:</strong>\n<div class="formula-box">=A1 & " " & B1</div>\n\n<strong>2-жол — CONCAT:</strong>\n<div class="formula-box">=CONCAT(A1; " "; B1)</div>\n\n<strong>Мисал:</strong> Ат жана фамилияны бириктирүү:\n<div class="formula-box">=A2 & " " & B2</div>`
  },
  pivot: {
    ru: `📊 <strong>Сводные таблицы (Pivot Tables)</strong>\n\nСводная таблица — это мощный инструмент для анализа больших данных!\n\n<strong>Как создать:</strong>\n1. Выдели данные\n2. Вставка → Сводная таблица\n3. Выбери поля для строк, столбцов и значений\n\n<strong>Что можно делать:</strong>\n• Группировать данные по любому полю\n• Считать суммы, средние, количество\n• Фильтровать данные\n• Создавать диаграммы\n\n💡 Попробуй перетащить поля — сводная таблица обновится мгновенно!`,
    ky: `📊 <strong>Жыйынды таблицалар (Pivot Tables)</strong>\n\nЖыйынды таблица — чоң берилиштерди анализ кылуунун күчтүү куралы!\n\n<strong>Кантип жасоо керек:</strong>\n1. Берилиштерди бөлүп ал\n2. Киргизүү → Жыйынды таблица\n3. Саптар, мамычалар жана маанилер үчүн талааларды тандо\n\n💡 Талааларды сүйрөп ташта — таблица дароо жаңыланат!`
  },
  default: {
    ru: `🤖 Отличный вопрос об Excel!\n\nЯ готов помочь тебе разобраться. Вот несколько советов:\n\n• Используй **вкладки** слева чтобы выбрать готовую тему\n• Зайди в **Уроки** для подробного объяснения с примерами\n• Раздел **Практика** поможет закрепить знания\n\nЗадай более конкретный вопрос, и я подробно объясню! Например: "Как использовать VLOOKUP?" или "Что такое IF?"`,
    ky: `🤖 Excel боюнча сонун суроо!\n\nМен жардам берүүгө даярмын. Бир нече кеңеш:\n\n• Даяр тема тандоо үчүн сол жактагы **өтмөктөрдү** колдон\n• Мисалдар менен толук түшүндүрмө алуу үчүн **Сабактарга** кир\n• **Практика** бөлүмү билимди бекемдейт\n\nКеңири суроо бер, мен толук түшүндүрөм!`
  }
};

// ============================================================
//  RUNTIME LOGIC
// ============================================================

// ---------- i18n APPLY ----------
function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[currentLang][key]) {
      el.innerHTML = i18n[currentLang][key].replace(/\n/g, '<br>');
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (i18n[currentLang][key]) el.placeholder = i18n[currentLang][key];
  });
  document.getElementById('lang-ru').classList.toggle('active', currentLang === 'ru');
  document.getElementById('lang-ky').classList.toggle('active', currentLang === 'ky');
  // refresh pages if they have dynamic content
  renderLessonList();
  renderExercises();
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyLang();
  // re-render current lesson if open
  if (currentLesson) showLesson(currentLesson);
}

// ---------- NAVIGATION ----------
let currentPage = 'home';
function navigate(page, category) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav-' + page);
  if (nb) nb.classList.add('active');
  currentPage = page;
  if (page === 'lessons' && category) {
    filterLessons(category);
  }
}

// ---------- LESSONS ----------
let currentLesson = null;
let activeCategory = null;

function renderLessonList() {
  const list = document.getElementById('lesson-list');
  if (!list) return;
  list.innerHTML = '';
  const filtered = activeCategory ? lessons.filter(l => l.cat === activeCategory) : lessons;
  filtered.forEach(lesson => {
    const cat = lessonCategories[lesson.cat];
    const li = document.createElement('li');
    li.className = 'lesson-item' + (currentLesson && currentLesson.id === lesson.id ? ' active' : '');
    li.innerHTML = `${cat.icon} ${lesson.title[currentLang]}`;
    li.onclick = () => showLesson(lesson);
    list.appendChild(li);
  });
}

function filterLessons(category) {
  activeCategory = category;
  renderLessonList();
}

function showLesson(lesson) {
  currentLesson = lesson;
  document.getElementById('lesson-cat').textContent = lessonCategories[lesson.cat][currentLang];
  document.getElementById('lesson-title').textContent = lesson.title[currentLang];
  document.getElementById('lesson-body').innerHTML = lesson.body[currentLang];
  document.querySelectorAll('.lesson-item').forEach(li => {
    li.classList.toggle('active', li.textContent.trim() === lesson.title[currentLang]);
  });
}

// ---------- EXERCISES ----------
function renderExercises() {
  const container = document.getElementById('exercises-container');
  if (!container) return;
  container.innerHTML = '';
  exercises.forEach((ex, i) => {
    const div = document.createElement('div');
    div.className = 'exercise-card';
    div.innerHTML = `
      <div class="exercise-header">
        <div class="exercise-number">${i + 1}</div>
        <div class="exercise-title">${ex.title[currentLang]}</div>
      </div>
      <div class="exercise-body">
        <div class="exercise-task">${ex.task[currentLang]}</div>
        <div class="input-group">
          <input class="formula-input" id="ex-input-${ex.id}" placeholder="=FORMULA()" type="text" />
          <button class="btn btn-primary btn-sm" onclick="checkExercise('${ex.id}')">${i18n[currentLang].check_btn}</button>
        </div>
        <div class="exercise-result" id="ex-result-${ex.id}"></div>
        <div style="margin-top:10px; font-size:12px; color:var(--text-dim)">
          💡 ${i18n[currentLang].hint_label}${ex.hint[currentLang]}
        </div>
      </div>`;
    container.appendChild(div);
  });
}

function checkExercise(id) {
  const ex = exercises.find(e => e.id === id);
  const input = document.getElementById('ex-input-' + id);
  const result = document.getElementById('ex-result-' + id);
  const val = input.value.trim();
  const correct = ex.aliases.some(a => a.toLowerCase() === val.toLowerCase()) || val.toLowerCase() === ex.answer.toLowerCase();
  result.style.display = 'flex';
  if (correct) {
    result.className = 'exercise-result success';
    result.textContent = i18n[currentLang].correct_msg;
    input.style.borderColor = 'var(--green-500)';
  } else {
    result.className = 'exercise-result error';
    result.textContent = i18n[currentLang].wrong_msg + ex.answer;
    input.style.borderColor = '#ef4444';
  }
}

// ---------- TESTS ----------
let currentTest = null;
let currentQ = 0;
let score = 0;

function startTest(type) {
  currentTest = quizzes[type];
  currentQ = 0;
  score = 0;
  document.getElementById('test-start-screen').style.display = 'none';
  document.getElementById('test-quiz-screen').style.display = 'block';
  document.getElementById('test-result-screen').style.display = 'none';
  renderQuestion();
}

function renderQuestion() {
  const t = i18n[currentLang];
  const q = currentTest[currentQ];
  const total = currentTest.length;
  const pct = ((currentQ + 1) / total * 100).toFixed(0);
  document.getElementById('test-progress-text').textContent = `${t.question_of} ${currentQ + 1} ${t.question_of2} ${total}`;
  document.getElementById('test-progress-fill').style.width = pct + '%';

  const card = document.getElementById('question-card');
  const letters = ['A', 'B', 'C', 'D'];
  card.innerHTML = `
    <div class="question-number">${t.question_of} ${currentQ + 1}</div>
    <div class="question-text">${q.q[currentLang]}</div>
    <div class="options-list">
      ${q.opts[currentLang].map((opt, i) => `
        <button class="option-btn" id="opt-${i}" onclick="selectOption(${i}, ${q.ans})">
          <span class="option-letter">${letters[i]}</span>
          ${opt}
        </button>`).join('')}
    </div>`;
  document.getElementById('test-nav').innerHTML = '';
}

function selectOption(selected, correct) {
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
  document.getElementById('opt-' + correct).classList.add('correct');
  if (selected !== correct) {
    document.getElementById('opt-' + selected).classList.add('wrong');
  } else {
    score++;
  }
  const t = i18n[currentLang];
  const nav = document.getElementById('test-nav');
  const isLast = currentQ === currentTest.length - 1;
  nav.innerHTML = `<button class="btn btn-primary" style="margin-top:16px" onclick="${isLast ? 'showResult()' : 'nextQuestion()'}">
    ${isLast ? t.finish_test : t.next_question}
  </button>`;
}

function nextQuestion() {
  currentQ++;
  if (currentQ < currentTest.length) renderQuestion();
  else showResult();
}

function showResult() {
  const t = i18n[currentLang];
  document.getElementById('test-quiz-screen').style.display = 'none';
  const rs = document.getElementById('test-result-screen');
  rs.style.display = 'block';
  const total = currentTest.length;
  const pct = Math.round(score / total * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪';
  const msg = pct >= 80 ? t.result_great : pct >= 60 ? t.result_good : t.result_try;
  rs.innerHTML = `
    <div class="test-result-panel">
      <div class="result-emoji">${emoji}</div>
      <div class="result-score">${pct}%</div>
      <div class="result-message">${msg}</div>
      <div class="result-subtext">${score} / ${total}</div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="startTest('${currentQ < quizzes.basic.length ? 'basic' : 'mixed'}')">${t.restart_test}</button>
        <button class="btn btn-secondary" onclick="resetTest()">${t.back_tests}</button>
      </div>
    </div>`;
}

function resetTest() {
  document.getElementById('test-start-screen').style.display = 'block';
  document.getElementById('test-quiz-screen').style.display = 'none';
  document.getElementById('test-result-screen').style.display = 'none';
}

// ---------- AI TEACHER ----------
function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  appendMessage('user', text);
  input.value = '';
  showTyping();
  const delay = 800 + Math.random() * 700;
  setTimeout(() => {
    removeTyping();
    const response = findAiResponse(text);
    appendMessage('ai', response);
    scrollToBottom();
  }, delay);
}

function askTopic(topic) {
  const questions = {
    sum: { ru: 'Как работает функция SUM?', ky: 'SUM функциясы кандай иштейт?' },
    if: { ru: 'Объясни функцию IF простым языком', ky: 'IF функциясын жөнөкөй тилде түшүндүр' },
    vlookup: { ru: 'Что такое VLOOKUP и как его использовать?', ky: 'VLOOKUP деген эмне жана аны кантип колдонуу?' },
    count: { ru: 'В чём разница между COUNT и COUNTA?', ky: 'COUNT жана COUNTA кандай айырмасы бар?' },
    date: { ru: 'Как работать с датами в Excel?', ky: 'Excel\'де даталар менен кантип иштөө керек?' },
    index: { ru: 'Объясни INDEX + MATCH', ky: 'INDEX + MATCH функцияларын түшүндүр' },
    concatenate: { ru: 'Как объединить текст в Excel?', ky: 'Excel\'де текстти кантип бириктирүү керек?' },
    pivot: { ru: 'Что такое сводные таблицы?', ky: 'Жыйынды таблицалар деген эмне?' }
  };
  const q = questions[topic][currentLang];
  document.getElementById('chat-input').value = q;
  sendMessage();
}

function findAiResponse(text) {
  const t = text.toLowerCase();
  if (t.includes('sum') || t.includes('сум') || t.includes('жыйынды сум')) return aiResponses.sum[currentLang];
  if (t.includes('if') || t.includes('если') || t.includes('шарт')) return aiResponses.if[currentLang];
  if (t.includes('vlookup') || t.includes('поиск') || t.includes('издөө')) return aiResponses.vlookup[currentLang];
  if (t.includes('count') || t.includes('счёт') || t.includes('саноо')) return aiResponses.count[currentLang];
  if (t.includes('дат') || t.includes('dat') || t.includes('today') || t.includes('now')) return aiResponses.date[currentLang];
  if (t.includes('index') || t.includes('match')) return aiResponses.index[currentLang];
  if (t.includes('конкат') || t.includes('concat') || t.includes('объедин') || t.includes('бириктир')) return aiResponses.concatenate[currentLang];
  if (t.includes('своднa') || t.includes('pivot') || t.includes('жыйынды')) return aiResponses.pivot[currentLang];
  return aiResponses.default[currentLang];
}

function appendMessage(role, text) {
  const area = document.getElementById('messages-area');
  const div = document.createElement('div');
  div.className = 'message ' + role;
  div.innerHTML = `
    <div class="msg-avatar">${role === 'ai' ? '🤖' : '👤'}</div>
    <div class="msg-bubble">${text.replace(/\n/g, '<br>')}</div>`;
  area.appendChild(div);
  scrollToBottom();
}

function showTyping() {
  const area = document.getElementById('messages-area');
  const div = document.createElement('div');
  div.className = 'message ai';
  div.id = 'typing-msg';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  area.appendChild(div);
  scrollToBottom();
}

function removeTyping() {
  const t = document.getElementById('typing-msg');
  if (t) t.remove();
}

function scrollToBottom() {
  const area = document.getElementById('messages-area');
  if (area) area.scrollTop = area.scrollHeight;
}

// Enter key to send
document.addEventListener('DOMContentLoaded', () => {
  const ci = document.getElementById('chat-input');
  if (ci) {
    ci.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
  }
  // init
  renderLessonList();
  renderExercises();
  applyLang();
  // PWA service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
