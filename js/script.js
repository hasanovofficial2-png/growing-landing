// Growing Landing — лабораторная работа №6

console.log("Growing Landing: JavaScript подключён");

if (document.querySelector("#student-name")) {


    // const — значение не меняется
    const studentName = "Тариэл";                      // текст (string)
    const profession = "Веб-разработчик";             // текст (string)
    const city = "Бишкек";                            // текст (string)
    const description = "Я изучаю веб-разработку и создаю современные сайты. Интересуюсь фронтендом, дизайном и новыми технологиями.";
    const isStudent = true;                           // логическое значение (boolean)

    // let — значение можно менять (возраст растёт каждый год)
    let age = 18;                                     // число (number)

    // Если студент — пишем «Да», иначе «Нет»
    let statusText = "Нет";
    if (isStudent) {
        statusText = "Да";
    }

    // Находим элемент по id и меняем его текст
    document.querySelector("#student-name").textContent = studentName;
    document.querySelector("#student-role").textContent = profession;
    document.querySelector("#student-city").textContent = city;
    document.querySelector("#student-age").textContent = age + " лет";
    document.querySelector("#student-status").textContent = statusText;
    document.querySelector("#student-desc").textContent = description;

    // Таблица «Информация обо мне»
    document.querySelector("#info-name").textContent = studentName;
    document.querySelector("#info-role").textContent = profession;
    document.querySelector("#info-city").textContent = city;
    document.querySelector("#info-age").textContent = age + " лет";
    document.querySelector("#info-status").textContent = statusText;

    // Выводим в консоль
    console.log("Имя: " + studentName);
    console.log("Профессия: " + profession);
    console.log("Город: " + city);
    console.log("Возраст: " + age);
    console.log("Студент: " + isStudent);

    //  ЗАДАНИЕ 2. Статистика 

    const completedProjects = 5; // завершённые проекты
    const newProjects = 3;       // новые проекты
    const goalProjects = 6;     // цель: сколько проектов хочу сделать
    const studyMonths = 2;       // месяцев учусь
    const hoursPerWeek = 12;     // часов практики в неделю

    console.log("Завершено проектов: " + completedProjects);
    console.log("Добавлено новых: " + newProjects);

    // Арифметические операторы
    const totalProjects = completedProjects + newProjects;   // сложение: 4 + 3 = 7
    const projectsLeft = goalProjects - totalProjects;       // вычитание: 10 - 7 = 3
    const hoursPerMonth = hoursPerWeek * 4;                  // умножение: 12 * 4 = 48
    const average = totalProjects / studyMonths;             // деление: 7 / 2 = 3.5
    const remainder = totalProjects % 3;                     // остаток: 7 / 3 = 2, остаток 1

    console.log("Всего проектов: " + totalProjects);
    console.log("Осталось до цели: " + projectsLeft);
    console.log("Часов практики за месяц: " + hoursPerMonth);
    console.log("Среднее в месяц: " + average);
    console.log("Остаток при делении на группы: " + remainder);

    // Операторы присваивания (переменная меняется, поэтому let)
    let topics = 10;                          // = записали 10
    console.log("Начальное: " + topics);      // 10
    topics += 4;                              // += прибавили 4, стало 14
    console.log("После += 4: " + topics);
    topics -= 2;                              // -= отняли 2, стало 12
    console.log("После -= 2: " + topics);
    topics++;                                 // ++ прибавили 1, стало 13
    console.log("После ++: " + topics);
    topics--;                                 // -- отняли 1, стало 12
    console.log("После --: " + topics);

    // Преобразование типов
    const plannedText = "5";                  // это текст, а не число
    const planned = Number(plannedText);      // Number() делает из текста число 5
    const ageText = String(age);              // String() делает из числа 18 текст "18"
    console.log('Строка "5" в число: ' + planned);
    console.log('Число ' + age + ' в строку: "' + ageText + '"');
    console.log("Number('5') + 2: " + (planned + 2));   // 7

    // Показываем результаты на странице
    document.querySelector("#stat-total").textContent = totalProjects;
    document.querySelector("#stat-completed").textContent = completedProjects;
    document.querySelector("#stat-average").textContent = average;
    document.querySelector("#stat-months").textContent = studyMonths;

    //  ЗАДАНИЕ 3. Строки 

    const projectName = "Growing Landing";

    // .length — БЕЗ скобок, toUpperCase() и toLowerCase() — СО скобками
    const nameLength = studentName.length;               // сколько букв в имени
    const nameUpper = studentName.toUpperCase();         // имя ЗАГЛАВНЫМИ буквами
    const projectUpper = projectName.toUpperCase();      // название проекта ЗАГЛАВНЫМИ
    const professionLower = profession.toLowerCase();    // профессия строчными буквами

    console.log("Длина имени: " + nameLength);
    console.log("Имя (верхний регистр): " + nameUpper);
    console.log("Название проекта: " + projectUpper);
    console.log("Профессия (нижний регистр): " + professionLower);

    // Первое предложение: склеиваем через +
    const sentence1 = "Меня зовут " + studentName + ", я живу в городе " + city + ".";
    // Второе предложение: шаблонная строка (обратные кавычки и ${})
    const sentence2 = `Я ${studentName}, ${professionLower}, мой проект — ${projectName}.`;

    console.log("Конкатенация: " + sentence1);
    console.log("Шаблонная строка: " + sentence2);

    // Сначала читаем текст элемента, потом меняем
    const oldText = document.querySelector("#info-concat").textContent;
    console.log("Текст до изменения: " + oldText);

    document.querySelector("#info-concat").textContent = sentence1;
    document.querySelector("#info-template").textContent = sentence2;

    //  ЗАДАНИЕ 4. Проверка типов 

    // typeof показывает тип значения
    console.log("Тип имени: " + typeof studentName);       // string
    console.log("Тип возраста: " + typeof age);            // number
    console.log("Тип студента: " + typeof isStudent);      // boolean

    // Если рядом со словом (строкой) стоит +, то JavaScript склеивает.
    // Получается "5" и "2" рядом — "52", а не 7.
    const result1 = "5" + 2;
    // Number("5") делает из текста настоящее число 5, тогда 5 + 2 = 7.
    const result2 = Number("5") + 2;
    // Из слова "Привет" число не получится, поэтому будет NaN.
    // NaN означает «не число» (Not a Number).
    const result3 = Number("Привет");

    console.log("'5' + 2: " + result1);
    console.log("Number('5') + 2: " + result2);
    console.log('Number("Привет"): ' + result3);
}


// ЛАБОРАТОРНАЯ РАБОТА №8 — объекты и типы данных
if (document.querySelector("#developer-name")) {


    //  ЗАДАНИЕ 2. Объект developer 
    const developer = {
        name: "Тариэл",                      // string
        position: "Начинающий веб-разработчик", // string
        age: 18,                             // number
        projectCount: 9,                     // number
        monthsLearning: 4,                   // number
        isAvailable: true,                   // boolean
        skillCount:7,
        // ЗАДАНИЕ 4: вложенный объект contacts (объект внутри объекта)
        contacts: {
            email: "student@example.com",
            phone: "+996 700 123 456",
            city: "Бишкек"
        }
    };

    console.log("Имя: " + developer.name);
    console.log("Профессия: " + developer.position);

    // ЗАДАНИЕ 3. Проверка типов 
    console.log("typeof name: " + typeof developer.name);                 // string
    console.log("typeof age: " + typeof developer.age);                   // number
    console.log("typeof projectCount: " + typeof developer.projectCount); // number
    console.log("typeof isAvailable: " + typeof developer.isAvailable);   // boolean
    // true — логическое значение, да/нет (boolean).

    //  ЗАДАНИЕ 4. Вложенный объект: точечная запись 
    console.log("Email: " + developer.contacts.email);
    console.log("Телефон: " + developer.contacts.phone);
    console.log("Город: " + developer.contacts.city);

    //ЗАДАНИЕ 5. Квадратные скобки
    console.log(developer["name"]);
    console.log(developer["contacts"]["city"]);
    
    const key = "position";
    console.log(developer[key]);                  // значение ключа position

    // ЗАДАНИЕ 6. Изменение свойств 
    console.log("Прежняя профессия: " + developer["position"]);
    developer["position"] = "JavaScript Developer";     // новое значение
    developer["projectCount"] += 1;                     // было 4, стало 5
    developer["monthsLearning"] += 2;                   // было 6, стало 8
    console.log("Новая профессия: " + developer["position"]);
    console.log("Проектов: " + developer["projectCount"]);
    console.log("Месяцев обучения: " + developer["monthsLearning"]);
    // const developer не переписываем — меняем только свойства внутри него.

    //  ЗАДАНИЕ 7. Добавление свойств 
    developer.status = "Учусь и работаю";                 // новое свойство в developer
    developer.contacts["telegram"] = "@student_demo";     // новое свойство в contacts
    console.log("Статус: " + developer.status);
    console.log("Telegram: " + developer.contacts.telegram);

    //  ЗАДАНИЕ 8. Оператор in 
    console.log("name" in developer);               // true  — ключ name есть
    console.log("portfolioUrl" in developer);       // false — такого ключа нет
    console.log("contacts" in developer);           // true  — ключ contacts есть
    console.log("email" in developer.contacts);     // true  — email лежит в contacts
    console.log("email" in developer);              // false — в самом developer email нет
   
    // ЗАДАНИЕ 9. undefined и null 
    developer.middleName = undefined;       // ключ создан, значение «не задано»
    developer.contacts.telegram = null;     // ключ остался, значение «намеренно пусто»
    console.log("middleName" in developer);                  // true
    console.log(developer.middleName === undefined);         // true
    console.log("telegram" in developer.contacts);           // true
    console.log(developer.contacts.telegram === null);       // true

    //  ЗАДАНИЕ 10. delete 
    developer.tempNote = "временная заметка";
    delete developer.tempNote;
    console.log("tempNote" in developer);   // false — ключа больше нет
    console.log(developer.tempNote);        // undefined — читаем несуществующее свойство
    // Отличие от null: tempNote = null оставил бы ключ со значением null
    // ("tempNote" in developer было бы true). delete убирает ключ целиком.

    //  ЗАДАНИЕ 11. Имя в .hero 
    document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";

    //  ЗАДАНИЕ 12. Профессия в .hero 
    document.querySelector("#developer-position").textContent = developer.position;

    //  ЗАДАНИЕ 13. Город и email в #about 
    document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
    document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

    //  ЗАДАНИЕ 14. Статистика 
    document.querySelector("#stat-projects").textContent = developer.projectCount;
    document.querySelector("#stat-experience").textContent = developer.monthsLearning;
   
    // ЗАДАНИЕ 15. Статус через if/else 
    let availabilityText;

    // Состояние 1: isAvailable = true — выводим на страницу
    if (developer.isAvailable === true) {
        availabilityText = "Открыт к новым проектам";
    } else {
        availabilityText = "Сейчас не принимаю проекты";
    }
    document.querySelector("#developer-availability").textContent = availabilityText;
    console.log("isAvailable = true  → " + availabilityText);

    // Состояние 2: проверяем false (только в Console), потом возвращаем true
    developer.isAvailable = false;
    if (developer.isAvailable === true) {
        availabilityText = "Открыт к новым проектам";
    } else {
        availabilityText = "Сейчас не принимаю проекты";
    }
    console.log("isAvailable = false → " + availabilityText);
    developer.isAvailable = true;

    
    //№9 — массивы и циклы
    
    // ЗАДАНИЕ 2. Массив developer.skills     
    developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
    console.log(developer.skills);                 // 5 строк
    console.log(typeof developer.skills);          // "object"  массив это тоже объект

    // ЗАДАНИЕ 3. Индексы 
    console.log(developer.skills[0]);                                // HTML (первый)
    console.log(developer.skills[2]);                                // JavaScript (третий)
    console.log(developer.skills[developer.skills.length - 1]);      // Figma (последний)

    //  ЗАДАНИЕ 4. 
    const oldSkill = developer.skills[2];          // запоминаем старое значение
    developer.skills[2] = "TypeScript";
    console.log("Было: " + oldSkill);
    console.log("Стало: " + developer.skills[2]);
    developer.skills[2] = oldSkill;                // возвращаем JavaScript

    // ЗАДАНИЕ 5. length и статистика
    document.querySelector("#skills-count").textContent = developer.skills.length;   

    //  ЗАДАНИЕ 6. push() 
    const newLength = developer.skills.push("React");   // push возвращает НОВУЮ ДЛИНУ
    console.log("Новая длина: " + newLength);           // 6
    console.log("Добавлен: " + developer.skills[developer.skills.length - 1]);   // React

    //  ЗАДАНИЕ 7. pop() 
    const removedSkill = developer.skills.pop();        // pop возвращает удалённый элемент
    console.log("Удалён: " + removedSkill);             // React
    console.log("Длина: " + developer.skills.length);   // 5
    document.querySelector("#skills-count").textContent = developer.skills.length;
    document.querySelector("#stat-skills").textContent = developer.skills.length;

    //  ЗАДАНИЕ 8. Цикл for 
    for (let i = 0; i < developer.skills.length; i++) {
        console.log(i + ": " + developer.skills[i]);    // индексы 0–4
    }

    //  ЗАДАНИЕ 9. while и for...of 
    let i = 0;                                          // отдельный счётчик
    while (i < developer.skills.length) {
        console.log("while: " + developer.skills[i]);
        i++;                                            // без этого цикл будет бесконечным
    }

    for (const skill of developer.skills) {
        console.log("for...of: " + skill);              // сразу элемент, без индекса
    }

    //  ЗАДАНИЕ 10. Навыки на странице 
    const skillsList = document.querySelector("#skills-list");
    for (let i = 0; i < developer.skills.length; i++) {
        const badge = document.createElement("span");
        badge.textContent = developer.skills[i];
        skillsList.appendChild(badge);
    }

    //  ЗАДАНИЕ 11. Массив объектов developer.services
    developer.services = [
        { icon: "◈", title: "Лендинги", value: "landing", description: "Современные одностраничные сайты с понятной структурой." },
        { icon: "▦", title: "Адаптивная вёрстка", value: "responsive", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
        { icon: "⌘", title: "Интерактивность", value: "interactive", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
    ];
    console.log(developer.services[0].title);     // Лендинги
    console.log(developer.services.length);       // 3


    //  ЗАДАНИЕ 14. Четвёртая карточка через push() 
    // push стоит ДО цикла из задания 13, иначе четвёртая карточка не нарисуется.
    developer.services.push({
        icon: "⚙",
        title: "Веб-приложения", value: "webapp",
        description: "Разработка интерактивных веб-приложений."
    });
    console.log("Услуг: " + developer.services.length);   // 4

    // ЗАДАНИЕ 13. Генерация карточек циклом for 
    const servicesList = document.querySelector("#services-list");
    for (let i = 0; i < developer.services.length; i++) {
        const service = developer.services[i];

        const card = document.createElement("article");
        card.classList.add("service-card");

        const icon = document.createElement("span");
        icon.classList.add("service-icon");
        icon.textContent = service.icon;

        const number = document.createElement("span");
        number.classList.add("card-number");
        number.textContent = String(i + 1).padStart(2, "0");   // 01, 02, 03, 04

        const title = document.createElement("h3");
        title.textContent = service.title;

        const desc = document.createElement("p");
        desc.textContent = service.description;

        const arrow = document.createElement("span");
        arrow.classList.add("card-arrow");
        arrow.textContent = "↗";

        // Порядок важен: иконка, номер, заголовок, описание, стрелка.
        // Все пять вкладываем в card (а не друг в друга), поэтому они соседи.
        card.appendChild(icon);
        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(arrow);

        servicesList.appendChild(card);
    }


    // =================================================================
    // ЛАБОРАТОРНАЯ РАБОТА №10 — функции в JavaScript
    // Продолжение того же блока: функциям нужен объект developer из ЛР8–ЛР9.
    // Код ЛР9 выше не удалён: функции ниже заново рисуют навыки и карточки,
    // а replaceChildren() перед этим очищает контейнер, поэтому дублей нет.
    // =================================================================

    // ============ ЛР10, ЗАДАНИЕ 1. Function Declaration: sayHello() ============
    function sayHello() {
        console.log("Привет, Growing Landing!");
    }
    sayHello();   // 1-й вызов
    sayHello();   // 2-й вызов — два сообщения в Console

    // ============ ЛР10, ЗАДАНИЕ 2. Параметр и аргумент: greet(name) ============
    // name — ПАРАМЕТР (имя в объявлении), "Айбек" и "Алина" — АРГУМЕНТЫ (значения при вызове)
    function greet(name) {
        console.log("Привет, " + name + "!");
    }
    greet("Айбек");
    greet("Алина");

    // ============ ЛР10, ЗАДАНИЕ 3. Несколько параметров: calculateTotal() ============
    function calculateTotal(price, quantity) {
        return price * quantity;          // return отдаёт результат туда, где функцию вызвали
    }
    const total = calculateTotal(500, 3); // 500 → price, 3 → quantity (по порядку)
    console.log(total);                   // 1500

    // ============ ЛР10, ЗАДАНИЕ 4. Возврат значения: calculateDiscount() ============
    function calculateDiscount(price, percent) {
        return price - price * percent / 100;   // цена минус скидка
    }
    const finalPrice = calculateDiscount(1000, 15);
    console.log(finalPrice);              // 850

    // ============ ЛР10, ЗАДАНИЕ 5. console.log() против return ============
    function printNumber() {
        console.log(10);                  // только выводит, ничего не возвращает
    }
    function returnNumber() {
        return 10;                        // возвращает значение, ничего не выводит
    }
    const a = printNumber();              // в Console появится 10, но a станет undefined
    const b = returnNumber();             // b = 10
    console.log(a);                       // undefined
    console.log(b);                       // 10

    // ============ ЛР10, ЗАДАНИЕ 6. Область видимости: getDeveloperInfo() ============
    function getDeveloperInfo() {
        const info = "Разработчик: " + developer.name;   // info — ЛОКАЛЬНАЯ, developer — из внешней области
        return info;
    }
    console.log(getDeveloperInfo());
    // console.log(info);   // ReferenceError: info is not defined — снаружи функции info не видна

    // ============ ЛР10, ЗАДАНИЕ 7. Function Expression: getProjectCount ============
    const getProjectCount = function () {
        return developer.projectCount;
    };
    console.log(getProjectCount());       // вызываем ПОСЛЕ объявления

    // ============ ЛР10, ЗАДАНИЕ 8. Arrow Function: getExperience ============
    const getExperience = () => developer.monthsLearning;   // неявный return (без слова return)
    console.log(getExperience());

    // ============ ЛР10, ЗАДАНИЕ 9. Сравнение трёх способов ============
    // Function Declaration поднимается (hoisting): её можно вызвать ДО строки с объявлением.
    console.log("до объявления: " + first());

    function first() {                    // 1) Function Declaration
        return "JavaScript";
    }
    const second = function () {          // 2) Function Expression
        return "JavaScript";
    };
    const third = () => "JavaScript";     // 3) Arrow Function

    console.log(first(), second(), third());
    // Почему так: JS читает Function Declaration ещё до выполнения кода и запоминает её.
    // А second и third — это обычные const: пока строка с const не выполнена, переменная
    // «не инициализирована», и вызов раньше неё даст ReferenceError.

    // ============ ЛР10, ЗАДАНИЕ 10. showSkills(skills): массив как аргумент ============
    function showSkills(skills) {
        for (let i = 0; i < skills.length; i++) {
            console.log(skills[i]);
        }
    }
    showSkills(developer.skills);         // существующий массив передаём как аргумент

    // ============ ЛР10, ЗАДАНИЕ 11. createSkillTag(skill): один HTML-элемент ============
    function createSkillTag(skill) {
        const tag = document.createElement("span");
        tag.classList.add("skill-tag");   // класс бейджа (стили в styles.css)
        tag.textContent = skill;
        return tag;                       // только возвращаем, на страницу НЕ добавляем
    }

    // ============ ЛР10, ЗАДАНИЕ 12. renderSkills(skills): вывод навыков ============
    function renderSkills(skills) {
        const container = document.querySelector("#skills-list");
        container.replaceChildren();      // очищаем, чтобы повторный вызов не дублировал бейджи
        for (let i = 0; i < skills.length; i++) {
            container.appendChild(createSkillTag(skills[i]));
        }
    }
    renderSkills(developer.skills);
    renderSkills(developer.skills);       // второй вызов — дублей нет
    console.log("Бейджей на странице: " + document.querySelector("#skills-list").children.length);   // 5

    // ============ ЛР10, ЗАДАНИЕ 13. createServiceCard(service, index) ============
    function createServiceCard(service, index) {
        const card = document.createElement("article");
        card.classList.add("service-card");

        const icon = document.createElement("span");
        icon.classList.add("service-icon");
        icon.textContent = service.icon;

        const number = document.createElement("span");
        number.classList.add("card-number");
        number.textContent = String(index + 1).padStart(2, "0");   // 01, 02, 03, 04

        const title = document.createElement("h3");
        title.textContent = service.title;

        const desc = document.createElement("p");
        desc.textContent = service.description;

        const arrow = document.createElement("span");
        arrow.classList.add("card-arrow");
        arrow.textContent = "↗";

        // ЛР13, ЗАДАНИЕ 14: кнопка «Заказать» выбирает эту услугу в форме
        const orderButton = document.createElement("button");
        orderButton.type = "button";
        orderButton.classList.add("service-order");
        orderButton.textContent = "Заказать";
        orderButton.dataset.service = service.value;           // значение совпадает с option.value
        orderButton.addEventListener("click", () => {
            const select = document.querySelector("#contact-service");
            select.value = orderButton.dataset.service;        // выбираем услугу
            select.dispatchEvent(new Event("change"));         // обновляем проверку поля
            document.querySelector("#contact-form").scrollIntoView({ behavior: "smooth", block: "start" });
            document.querySelector("#contact-name").focus({ preventScroll: true });   // фокус на имени
        });

        // исходный порядок: иконка, номер, заголовок, описание, (кнопка), стрелка
        card.appendChild(icon);
        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(orderButton);
        card.appendChild(arrow);

        return card;                      // готовую карточку отдаёт renderServices
    }

    // ============ ЛР10, ЗАДАНИЕ 14. renderServices(services): список карточек ============
    function renderServices(services) {
        const container = document.querySelector("#services-list");
        container.replaceChildren();      // очистка контейнера
        for (let i = 0; i < services.length; i++) {
            container.appendChild(createServiceCard(services[i], i));
        }
    }

    // ============ ЛР10, ЗАДАНИЕ 15. Добавляем услугу и проверяем проект ============
    // Четвёртая услуга уже добавлена в ЛР9 через push(). Повторный push сделал бы пятую,
    // поэтому добавляем только если услуг ровно три.
    if (developer.services.length === 3) {
        developer.services.push({
            icon: "⚙",
            title: "Веб-приложения", value: "webapp",
            description: "Разработка интерактивных веб-приложений."
        });
    }
    console.log("Услуг в массиве: " + developer.services.length);   // 4

    renderSkills(developer.skills);
    renderServices(developer.services);
    console.log("Карточек на странице: " + document.querySelector("#services-list").children.length);   // 4

    // Проверка повторного использования: меняем title в массиве и рисуем заново
    const oldTitle = developer.services[3].title;
    developer.services[3].title = "Веб-приложения (обновлено)";
    renderServices(developer.services);
    console.log(document.querySelectorAll("#services-list h3")[3].textContent);   // новый заголовок
    console.log("Карточек после обновления: " + document.querySelector("#services-list").children.length);   // 4, без дублей

    // Возвращаем исходное название, чтобы дизайн остался прежним
    developer.services[3].title = oldTitle;
    renderServices(developer.services);


    // =================================================================
    // ЛАБОРАТОРНАЯ РАБОТА №11 — события и интерактивность
    // Три компонента: тема, FAQ-аккордеон, слайдер отзывов. Без innerHTML и без onclick.
    // =================================================================

    // ============ ЛР11, ЗАДАНИЕ 1. Проверка исходной страницы ============
    // В index.html уже есть кнопка темы .theme-toggle, блок FAQ .faq-list и блок отзывов #review-card.
    console.log("Кнопка темы найдена: " + (document.querySelector(".theme-toggle") !== null));
    console.log("Блок FAQ найден: " + (document.querySelector(".faq-list") !== null));
    console.log("Блок отзывов найден: " + (document.querySelector("#review-card") !== null));

    // ============ ЛР11, ЗАДАНИЕ 2. Находим кнопку темы ============
    const themeBtn = document.querySelector(".theme-toggle");
    console.log(themeBtn);                // элемент <button>, а не null

    // ============ ЛР11, ЗАДАНИЯ 3–5. Тема: click, toggle, иконка и aria ============
<<<<<<< HEAD
    // ЛР14, задание 3: тема сохраняется в localStorage
    function applyTheme(dark) {
        document.body.classList.toggle("dark", dark);
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
        themeBtn.setAttribute("aria-pressed", String(dark));
    }
    applyTheme(localStorage.getItem("theme") === "dark");
    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });

=======
    themeBtn.addEventListener("click", (event) => {
        // ЗАДАНИЕ 3: событие click — выводим тип и элемент, на котором оно произошло
        console.log(event.type, event.target);

        // ЗАДАНИЕ 4: включаем/выключаем класс dark у body (стили тёмной темы — в styles.css)
        document.body.classList.toggle("dark");

        // ЗАДАНИЕ 5: синхронизируем иконку и aria-атрибуты с текущей темой
        if (document.body.classList.contains("dark")) {
            themeBtn.textContent = "☀";
            themeBtn.setAttribute("aria-label", "Включить светлую тему");
            themeBtn.setAttribute("aria-pressed", "true");
        } else {
            themeBtn.textContent = "☾";
            themeBtn.setAttribute("aria-label", "Включить тёмную тему");
            themeBtn.setAttribute("aria-pressed", "false");
        }
    });

    // ============ ЛР11, ЗАДАНИЕ 6. Исследуем FAQ ============
    const questions = document.querySelectorAll(".faq-question");
    const faqItems = document.querySelectorAll(".faq-item");
    console.log("Вопросов в FAQ: " + questions.length);          // 3
    for (const question of questions) {
        console.log(question.firstChild.textContent);            // текст вопроса (без значка)
    }

    // ============ ЛР11, ЗАДАНИЕ 7. HTML FAQ и доступность ============
    // В index.html каждый вопрос — button внутри .faq-item, у ответов уникальные id
    // (faq-answer-1, -2, -3), кнопки связаны через aria-controls, aria-expanded="false".

    // ============ ЛР11, ЗАДАНИЯ 8–10. Аккордеон: открыть/закрыть, один ответ, значки ============
    for (const question of questions) {
        question.addEventListener("click", () => {
            // ЗАДАНИЕ 8: ближайший родительский блок вопроса
            const item = question.closest(".faq-item");
            const wasOpen = item.classList.contains("active");

            // ЗАДАНИЕ 9: сначала закрываем ВСЕ вопросы (значок + и aria-expanded="false")
            for (const faqItem of faqItems) {
                faqItem.classList.remove("active");
                const faqButton = faqItem.querySelector(".faq-question");
                faqButton.setAttribute("aria-expanded", "false");
                faqButton.querySelector(".faq-icon").textContent = "＋";
            }

            // Если этот вопрос был закрыт — открываем его; если был открыт, он остаётся закрытым
            if (wasOpen === false) {
                item.classList.add("active");                                   // ЗАДАНИЕ 8
                question.setAttribute("aria-expanded", "true");                 // ЗАДАНИЕ 10
                question.querySelector(".faq-icon").textContent = "−";          // ЗАДАНИЕ 10
            }
        });
    }

    // ============ ЛР11, ЗАДАНИЕ 11. Массив отзывов ============
    // Отзывы учебные, вымышленные.
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
    const reviews = [
        { text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!", author: "Алина М.", rating: 5, initials: "АМ" },
        { text: "Понятная структура страниц и удобные карточки услуг. Видно, что проект развивается.", author: "Бекзат К.", rating: 4, initials: "БК" },
        { text: "Интересное портфолио: тема, вопросы и слайдер работают без перезагрузки страницы.", author: "Айдана Т.", rating: 5, initials: "АТ" }
    ];
    let currentIndex = 0;
    console.log(reviews[currentIndex]);   // первый отзыв (индекс 0)

    // ============ ЛР11, ЗАДАНИЕ 12. Функция renderSlide() ============
    const reviewText = document.querySelector("#review-text");
    const reviewAuthor = document.querySelector("#review-author");
    const reviewAvatar = document.querySelector("#review-avatar");
    const reviewStars = document.querySelector("#review-stars");
    const reviewCounter = document.querySelector("#review-counter");

    function renderSlide() {
        const review = reviews[currentIndex];
        reviewText.textContent = "«" + review.text + "»";
        reviewAuthor.textContent = review.author;
        reviewAvatar.textContent = review.initials;
        reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
        reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
        reviewCounter.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
    }

    // ============ ЛР11, ЗАДАНИЕ 13. Функция nextSlide() ============
    function nextSlide() {
        currentIndex = (currentIndex + 1) % reviews.length;    // 0 → 1 → 2 → 0
        renderSlide();
    }

    // ============ ЛР11, ЗАДАНИЕ 14. Функция prevSlide() ============
    function prevSlide() {
        currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;   // 0 → 2 → 1 → 0
        renderSlide();
    }

    // ============ ЛР11, ЗАДАНИЕ 15. Подключение и финальное тестирование ============
    document.querySelector("#prev-review").addEventListener("click", prevSlide);
    document.querySelector("#next-review").addEventListener("click", nextSlide);
    renderSlide();                        // один раз после инициализации

<<<<<<< HEAD
    // ЛР14, задания 9–10: автопрокрутка с паузой при наведении
    const slider = document.querySelector("#review-card").parentElement;
    let intervalId = null;
    function startSlider() {
        if (intervalId !== null) return;          // второй интервал не создаём
        intervalId = setInterval(nextSlide, 5000);
    }
    function stopSlider() {
        clearInterval(intervalId);
        intervalId = null;
    }
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
    startSlider();

=======
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0

    // =================================================================
    // ЛАБОРАТОРНАЯ РАБОТА №12 — методы массивов и динамическое портфолио
    // Карточки создаются только из массива projects. innerHTML, поле input и поиск не используются.
    // =================================================================

    // ============ ЛР12, ЗАДАНИЕ 1. Массив проектов (12 объектов: по 4 landing, shop, app) ============
    // React есть только у shop и app — у landing его нет, поэтому «landing + React» даёт пустой результат.
    const projects = [
        {
            id: 1, title: "Creative Studio", category: "landing", rating: 5, year: 2025,
            description: "Лендинг креативной студии: крупный заголовок и блок услуг.",
            technologies: ["HTML", "CSS"], image: "images/projects/landing-1.svg"
        },
        {
            id: 2, title: "Coffee Time", category: "landing", rating: 4, year: 2024,
            description: "Одностраничный сайт кофейни с меню и формой бронирования.",
            technologies: ["HTML", "CSS", "JavaScript"], image: "images/projects/landing-2.svg"
        },
        {
            id: 3, title: "Fitness Pro", category: "landing", rating: 4, year: 2025,
            description: "Лендинг фитнес-клуба с тарифами и расписанием тренировок.",
            technologies: ["HTML", "CSS"], image: "images/projects/landing-3.svg"
        },
        {
            id: 4, title: "Travel Kyrgyzstan", category: "landing", rating: 5, year: 2026,
            description: "Туристический лендинг с маршрутами по Кыргызстану.",
            technologies: ["HTML", "CSS", "JavaScript"], image: "images/projects/landing-4.svg"
        },
        {
            id: 5, title: "Sneaker Hub", category: "shop", rating: 4, year: 2025,
            description: "Магазин кроссовок: каталог, карточки товаров и корзина.",
            technologies: ["HTML", "CSS", "JavaScript", "React"], image: "images/projects/shop-1.svg"
        },
        {
            id: 6, title: "Book Corner", category: "shop", rating: 3, year: 2024,
            description: "Книжный магазин с подборками и описанием книг.",
            technologies: ["HTML", "CSS", "JavaScript"], image: "images/projects/shop-2.svg"
        },
        {
            id: 7, title: "Tech Market", category: "shop", rating: 5, year: 2026,
            description: "Интернет-магазин электроники с фильтрами по цене.",
            technologies: ["HTML", "CSS", "JavaScript", "React"], image: "images/projects/shop-3.svg"
        },
        {
            id: 8, title: "Fresh Food", category: "shop", rating: 3, year: 2023,
            description: "Витрина доставки продуктов с простым каталогом.",
            technologies: ["HTML", "CSS"], image: "images/projects/shop-4.svg"
        },
        {
            id: 9, title: "Task Planner", category: "app", rating: 5, year: 2025,
            description: "Планировщик задач со списком дел и статусами.",
            technologies: ["HTML", "CSS", "JavaScript", "React"], image: "images/projects/app-1.svg"
        },
        {
            id: 10, title: "Weather Now", category: "app", rating: 4, year: 2024,
            description: "Приложение прогноза погоды с карточками по дням.",
            technologies: ["HTML", "CSS", "JavaScript"], image: "images/projects/app-2.svg"
        },
        {
            id: 11, title: "Quiz Master", category: "app", rating: 4, year: 2026,
            description: "Викторина с вопросами, вариантами ответов и счётом.",
            technologies: ["HTML", "CSS", "JavaScript", "React"], image: "images/projects/app-3.svg"
        },
        {
            id: 12, title: "Budget Tracker", category: "app", rating: 3, year: 2023,
            description: "Учёт доходов и расходов с простой статистикой.",
            technologies: ["HTML", "CSS", "JavaScript"], image: "images/projects/app-4.svg"
        }
    ];

    // ============ ЛР12, ЗАДАНИЕ 2. HTML-структура ============
    // В index.html (раздел #projects): кнопки .category с data-category, select #tech и #sort,
    // счётчик #count, пустой #projects-list, #empty-state и кнопка #show-more. Карточек в HTML нет.

    // ============ ЛР12, ЗАДАНИЕ 3. Оформление ============
    // Стили в конце styles.css: Grid для карточек, Flexbox для категорий и тегов,
    // класс active у выбранной категории, класс hidden скрывает элементы.

    // ============ ЛР12, ЗАДАНИЕ 4. map(): названия проектов ============
    const titles = projects.map(project => project.title);   // новый массив строк
    console.log(titles);
    console.log(titles.length === projects.length);          // true: длина та же

    // ============ ЛР12, ЗАДАНИЕ 5. find(): проект по ID ============
    const foundProject = projects.find(project => project.id === 3);
    console.log(foundProject);                                // объект с id 3
    const missingProject = projects.find(project => project.id === 999);
    console.log(missingProject);                              // undefined — такого id нет
    if (missingProject) {
        console.log(missingProject.title);
    } else {
        console.log("Проект с id 999 не найден");
    }
    // Нельзя писать missingProject.title сразу: у undefined нет свойств, будет TypeError.

    // ============ ЛР12, ЗАДАНИЕ 6. some() и includes() ============
    console.log(projects.some(project => project.technologies.includes("React")));   // true
    console.log(projects.some(project => project.technologies.includes("Vue")));     // false

    // ============ ЛР12, ЗАДАНИЕ 7. createProjectCard(project) ============
    function createProjectCard(project) {
        const card = document.createElement("article");
        card.classList.add("project-card");

        const image = document.createElement("img");
        image.classList.add("project-image");
        image.src = project.image;
        image.alt = project.title;

        const body = document.createElement("div");
        body.classList.add("project-body");

        const title = document.createElement("h3");
        title.classList.add("project-title");
        title.textContent = project.title;

        const desc = document.createElement("p");
        desc.classList.add("project-desc");
        desc.textContent = project.description;

        const tags = document.createElement("div");
        tags.classList.add("project-tags");
        project.technologies.forEach(technologyName => {
            const tag = document.createElement("span");
            tag.classList.add("project-tag");
            tag.textContent = technologyName;
            tags.appendChild(tag);
        });

        const info = document.createElement("div");
        info.classList.add("project-info");
        const rating = document.createElement("span");
        rating.classList.add("project-rating");
        rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
        rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");
        const year = document.createElement("span");
        year.textContent = project.year;
        info.appendChild(rating);
        info.appendChild(year);

        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(tags);
        body.appendChild(info);
        card.appendChild(image);
        card.appendChild(body);
<<<<<<< HEAD

        // ЛР14, задание 7: сердечко
        const active = favorites.includes(project.id);
        const heart = document.createElement("button");
        heart.type = "button";
        heart.classList.add("favorite-button");
        heart.textContent = active ? "♥" : "♡";
        heart.setAttribute("aria-pressed", String(active));
        heart.setAttribute("aria-label", "Избранное: " + project.title);
        heart.addEventListener("click", () => toggleFavorite(project.id));
        card.appendChild(heart);
=======
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
        return card;                        // возвращаем готовый DOM-элемент
    }

    // ============ ЛР12, ЗАДАНИЕ 8. renderProjects(projects, limit = 4) ============
    const projectsList = document.querySelector("#projects-list");

    function renderProjects(projects, limit = 4) {
        projectsList.textContent = "";                       // очищаем контейнер (без дублей)
        projects.slice(0, limit).forEach(project => {        // первые limit проектов
            projectsList.appendChild(createProjectCard(project));
        });
    }

    // ============ ЛР12, ЗАДАНИЕ 9. filterProjects(projects, category = "all") ============
    function filterProjects(projects, category = "all") {
        if (category === "all") {
            return projects;
        }
        return projects.filter(project => project.category === category);
    }

    // ============ ЛР12, ЗАДАНИЕ 10. filterByTechnology(projects, technology = "all") ============
    function filterByTechnology(projects, technology = "all") {
        if (technology === "all") {
            return projects;
        }
        return projects.filter(project => project.technologies.includes(technology));
    }

    // ============ ЛР12, ЗАДАНИЕ 11. sortProjects(projects, sortBy = "default") ============
    function sortProjects(projects, sortBy = "default") {
        const sorted = [...projects];                        // копия: исходный массив не переставляется
        if (sortBy === "title-asc") {
            sorted.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === "title-desc") {
            sorted.sort((a, b) => b.title.localeCompare(a.title));
        } else if (sortBy === "rating") {
            sorted.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "year") {
            sorted.sort((a, b) => b.year - a.year);
        }
        return sorted;
    }

    // ============ ЛР13, ЗАДАНИЯ 3–4. searchProjects(projects, query = "") — поиск по title, description и technologies ============
    function searchProjects(projects, query = "") {
        query = query.trim().toLowerCase();                  // " REACT " → "react"; пустой запрос находит всё
        return projects.filter(project =>
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.technologies.some(tech => tech.toLowerCase().includes(query))
        );
    }

    // ============ ЛР12, ЗАДАНИЕ 13 (часть). Состояние приложения ============
    // ЗАДАНИЕ 15: состояние — выбранная категория, технология, сортировка и лимит карточек.
    let category = "all";
    let technology = "all";
    let sortBy = "default";
    let limit = 4;
    let query = "";                          // ЛР13: текст поискового запроса

<<<<<<< HEAD
    // ЛР14: чтение JSON с защитой от повреждённых данных
    function readJSON(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch (error) {
            return fallback;
        }
    }

    // ЛР14, задания 7–8: избранное (храним только ID)
    const storedFavorites = readJSON("favorites", []);
    let favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
    let onlyFavorites = false;
    const favoritesButton = document.querySelector("#favorites-toggle");

    function updateFavoritesButton() {
        favoritesButton.textContent = "♥ Избранное (" + favorites.length + ")";
        favoritesButton.setAttribute("aria-pressed", String(onlyFavorites));
        favoritesButton.classList.toggle("active", onlyFavorites);
    }
    function toggleFavorite(id) {
        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
        updateProjects();
    }
    favoritesButton.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        limit = 4;
        updateProjects();
    });

=======
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
    // ============ ЛР12, ЗАДАНИЕ 12. updateCounter(count) ============
    const countElement = document.querySelector("#count");

    function updateCounter(count) {
        const shown = Math.min(count, limit);                // отображается не больше лимита
        countElement.textContent = "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
    }

    // ============ ЛР12, ЗАДАНИЕ 14. updateEmptyState(projects) ============
    const emptyState = document.querySelector("#empty-state");
    const showMoreButton = document.querySelector("#show-more");

    function updateEmptyState(projects) {
        emptyState.classList.toggle("hidden", projects.length !== 0);   // сообщение только при 0
        showMoreButton.classList.toggle("hidden", limit >= projects.length);   // кнопка скрыта, если всё показано
    }

    // ============ ЛР12, ЗАДАНИЕ 15. updateProjects(): единое обновление ============
    function updateProjects() {
        const searched = searchProjects(projects, query);                // 1) поиск
        const byCategory = filterProjects(searched, category);          // 2) категория
        const byTechnology = filterByTechnology(byCategory, technology); // 3) технология
<<<<<<< HEAD
        let sorted = sortProjects(byTechnology, sortBy);                // 4) сортировка
        if (onlyFavorites) sorted = sorted.filter(p => favorites.includes(p.id));
        updateFavoritesButton();
=======
        const sorted = sortProjects(byTechnology, sortBy);              // 4) сортировка
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
        renderProjects(sorted, limit);                                  // 5) карточки
        updateCounter(sorted.length);                                   // 6) счётчик
        updateEmptyState(sorted);                                       // 7) Empty State и кнопка
    }

    // ============ ЛР12, ЗАДАНИЕ 13. showMore() ============
    function showMore() {
        limit = limit + 4;                                   // 4 → 8 → 12
        updateProjects();
    }

    // Обработчики: каждый меняет состояние, сбрасывает лимит (кроме «Показать ещё») и вызывает updateProjects()
    const categoryButtons = document.querySelectorAll(".category");
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            category = button.dataset.category;              // all / landing / shop / app
            categoryButtons.forEach(other => other.classList.remove("active"));
            button.classList.add("active");
            limit = 4;
            updateProjects();
        });
    });

    document.querySelector("#tech").addEventListener("change", (event) => {
        technology = event.target.value;
        limit = 4;
        updateProjects();
    });

    document.querySelector("#sort").addEventListener("change", (event) => {
        sortBy = event.target.value;
        limit = 4;
        updateProjects();
    });

    showMoreButton.addEventListener("click", showMore);

    // ============ ЛР13, ЗАДАНИЕ 2. Поле поиска ============
    const searchInput = document.querySelector("#project-search");
<<<<<<< HEAD
    // ЛР14, задание 11: Debounce
    function debounce(fn, delay = 300) {
        let timerId;
        return (...args) => {
            clearTimeout(timerId);
            timerId = setTimeout(() => fn(...args), delay);
        };
    }
    const delayedUpdate = debounce(updateProjects, 300);
    searchInput.addEventListener("input", () => {
        query = searchInput.value;                           // State меняем сразу
        limit = 4;
        delayedUpdate();                                     // рендер — после паузы
        if (query === "") updateProjects();                  // очистка — сразу
=======
    searchInput.addEventListener("input", () => {
        query = searchInput.value;                           // что ввёл пользователь
        limit = 4;                                           // новый запрос — снова четыре карточки
        updateProjects();
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
    });
    document.querySelector("#clear-search").addEventListener("click", () => {
        searchInput.value = "";                              // очищаем поле
        query = "";
        limit = 4;
        updateProjects();                                    // обновляем вручную: событие input здесь не срабатывает
        searchInput.focus();
    });

<<<<<<< HEAD
    // ЛР14, задание 4: фильтры
    const techSelect = document.querySelector("#tech");
    const sortSelect = document.querySelector("#sort");
    const saved = readJSON("filters", {});
    const hasOption = (select, value) => [...select.options].some(o => o.value === value);

    if ([...categoryButtons].some(b => b.dataset.category === saved.category)) category = saved.category;
    if (hasOption(techSelect, saved.technology)) technology = saved.technology;
    if (hasOption(sortSelect, saved.sortBy)) sortBy = saved.sortBy;
    techSelect.value = technology;
    sortSelect.value = sortBy;
    categoryButtons.forEach(b => b.classList.toggle("active", b.dataset.category === category));

    function saveFilters() {
        localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
    }
    // эти обработчики добавлены позже прежних, поэтому State уже обновлён
    categoryButtons.forEach(b => b.addEventListener("click", saveFilters));
    techSelect.addEventListener("change", saveFilters);
    sortSelect.addEventListener("change", saveFilters);

    updateProjects();                                        // начальный вызов после подключения событий

    // ЛР14, задание 1: JSON
    const jsonProjects = JSON.stringify(projects);
    const restored = JSON.parse(jsonProjects);
    console.log(typeof jsonProjects, restored.length, projects.length);

=======
    updateProjects();                                        // начальный вызов после подключения событий

>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
    // =================================================================
    // ЛАБОРАТОРНАЯ РАБОТА №13 — форма, RegExp, валидация
    // =================================================================

    // ============ ЛР13, ЗАДАНИЕ 7. Получение данных формы ============
    const contactForm = document.querySelector("#contact-form");
<<<<<<< HEAD
    // ЛР14, задание 14: состояния интерфейса
    const formStatus = document.querySelector("#form-status");
    const spinner = formStatus.querySelector(".spinner");
    const formStatusText = document.querySelector("#form-status-text");
    const sendBtn = document.querySelector("#send-btn");
    function setState(type, message = "") {
        formStatus.classList.remove("loading", "success", "error");
        formStatus.classList.add(type);
        formStatus.hidden = false;
        spinner.hidden = type !== "loading";
        formStatusText.textContent = message;
        sendBtn.disabled = type === "loading";
    }

    // ЛР14, задание 12: имитация запроса
    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve("Заявка принята!");
                else reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }, 2000);
        });
    }

    // ЛР14, задание 13: асинхронная отправка
    let sending = false;
    function lockFields(locked) {
        [...contactForm.elements].forEach(element => { element.disabled = locked; });
    }
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;
        const checks = [validateName(), validateEmail(), validatePhone(),
            validateService(), validateMessage(), validateAgreement()];
        if (!checks.every(Boolean)) {
            formStatus.hidden = true;
            return;
        }
        const data = Object.fromEntries(new FormData(contactForm));   // до блокировки полей
        console.log("Данные формы (без сервера):", data);
        sending = true;
        setState("loading", "Отправляем...");
        lockFields(true);
        try {
            const result = await sendForm(Math.random() > 0.3);       // для проверки: true или false
            contactForm.reset();
            clearFormState();
            localStorage.removeItem("draft");
            setState("success", result);
        } catch (error) {
            setState("error", error.message);                         // данные остаются
        } finally {
            sending = false;
            lockFields(false);
        }
=======
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();                                       // страница не перезагружается
        formFeedback.textContent = "";

        // ЗАДАНИЕ 13: вызываем ВСЕ шесть проверок отдельно, чтобы ошибки были видны одновременно
        const nameOk = validateName();
        const emailOk = validateEmail();
        const phoneOk = validatePhone();
        const serviceOk = validateService();
        const messageOk = validateMessage();
        const agreementOk = validateAgreement();
        if (!(nameOk && emailOk && phoneOk && serviceOk && messageOk && agreementOk)) {
            return;                                                   // при ошибке форму не очищаем
        }

        const data = Object.fromEntries(new FormData(contactForm));   // ключи — это атрибуты name
        console.log("Данные формы (без сервера):", data);
        formFeedback.textContent = "Спасибо, " + data.name + "! Сообщение обработано на странице, на сервер оно не отправляется.";

        contactForm.reset();                                          // возвращаем поля к начальным значениям
        clearFormState();                                             // reset() не убирает ошибки и стили — делаем это сами
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
    });

    // ============ ЛР13: ссылки на поля формы и места для ошибок ============
    const nameInput = document.querySelector("#contact-name");
    const emailInput = document.querySelector("#contact-email");
    const phoneInput = document.querySelector("#contact-phone");
    const serviceSelect = document.querySelector("#contact-service");
    const messageInput = document.querySelector("#contact-message");
    const agreementInput = document.querySelector("#contact-agreement");
    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const phoneError = document.querySelector("#phone-error");
    const serviceError = document.querySelector("#service-error");
    const messageError = document.querySelector("#message-error");
    const agreementError = document.querySelector("#agreement-error");
    const messageCounter = document.querySelector("#message-counter");
<<<<<<< HEAD
=======
    const formFeedback = document.querySelector("#form-feedback");
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0

    // Регулярные выражения
    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;      // буквы любого алфавита, между словами пробел или дефис
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;        // учебный формат: что-то@что-то.что-то
    const phoneRe = /^\+996\d{9}$/;                      // +996 и ровно девять цифр

    // Показывает ошибку под полем и меняет вид поля; возвращает true, если ошибки нет
    function showResult(input, error, message) {
        error.textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    // ============ ЛР13, ЗАДАНИЕ 8. validateName() ============
    function validateName() {
        const value = nameInput.value.trim();
        const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
        return showResult(nameInput, nameError, valid ? "" : "Введите имя: 2–50 букв, между словами пробел или дефис");
    }

    // ============ ЛР13, ЗАДАНИЕ 9. validateEmail() ============
    function validateEmail() {
        const valid = emailRe.test(emailInput.value.trim());
        return showResult(emailInput, emailError, valid ? "" : "Введите корректный email, например student@example.com");
    }

    // ============ ЛР13, ЗАДАНИЕ 10. validatePhone() ============
    function validatePhone() {
        const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");   // убираем пробелы, скобки и дефисы
        const valid = phoneRe.test(phone);
        return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456");
    }

    // ============ ЛР13, ЗАДАНИЕ 12. Остальные поля ============
    function validateService() {
        return showResult(serviceSelect, serviceError, serviceSelect.value !== "" ? "" : "Выберите услугу");
    }

    function validateMessage() {
        const length = messageInput.value.trim().length;
        const valid = length >= 10 && length <= 500;
        return showResult(messageInput, messageError, valid ? "" : "Сообщение должно содержать от 10 до 500 символов");
    }

    function validateAgreement() {
        return showResult(agreementInput, agreementError, agreementInput.checked ? "" : "Нужно согласие на обработку данных");
    }

    // Проверка поля, когда пользователь его покинул (blur) или выбрал значение (change)
    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    phoneInput.addEventListener("blur", validatePhone);
    serviceSelect.addEventListener("change", validateService);
    messageInput.addEventListener("blur", validateMessage);
    agreementInput.addEventListener("change", validateAgreement);

    // Счётчик символов сообщения: фактическая длина от 0 до 500
    messageInput.addEventListener("input", () => {
        messageCounter.textContent = messageInput.value.length + " / 500";
    });

    // ============ ЛР13, ЗАДАНИЕ 11. Маска телефона ============
    // Из строки берём только цифры; если ввод начинается с кода 996, отделяем его (вставка полного номера)
    function getNationalDigits(value) {
        let digits = value.replace(/\D/g, "");
        if (digits.startsWith("996")) {
            digits = digits.slice(3);
        }
        return digits.slice(0, 9);                           // национальная часть — не больше девяти цифр
    }

    // Из цифр собираем строку вида +996 (700) 123-456 по мере ввода
    function formatPhone(digits) {
        let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
        return result;
    }

    let previousPhoneDigits = "";
    phoneInput.addEventListener("input", (event) => {
        let digits = getNationalDigits(phoneInput.value);
        const isDeleting = event.inputType && event.inputType.startsWith("delete");
        // Удалили только разделитель (цифры те же) — убираем последнюю цифру, иначе маска вернёт символ обратно
        if (isDeleting && digits !== "" && digits === previousPhoneDigits) {
            digits = digits.slice(0, -1);
        }
        previousPhoneDigits = digits;
        phoneInput.value = formatPhone(digits);              // пустое поле остаётся пустым
    });

    // Убираем ошибки, рамки valid/invalid и обнуляем счётчик после успешной отправки
    function clearFormState() {
        [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput].forEach(field => {
            field.classList.remove("valid", "invalid");
            field.removeAttribute("aria-invalid");
        });
        [nameError, emailError, phoneError, serviceError, messageError, agreementError].forEach(error => {
            error.textContent = "";
        });
        messageCounter.textContent = "0 / 500";
        previousPhoneDigits = "";
    }
<<<<<<< HEAD

    // ЛР14, задание 5: черновик сообщения
    messageInput.value = localStorage.getItem("draft") ?? "";
    messageCounter.textContent = messageInput.value.length + " / 500";
    messageInput.addEventListener("input", () => {
        localStorage.setItem("draft", messageInput.value);
    });

    // ЛР14, задание 6: загрузки страницы в этой вкладке
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    document.querySelector("#visit-count").textContent = "Загрузок во вкладке: " + visits;
=======
>>>>>>> af017ee8bff66306526d439350fa2f9c9c9e7fa0
}
