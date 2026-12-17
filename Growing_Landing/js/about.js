// Лабораторная работа №7 — условия и логические операторы
// Этот файл подключён только к about.html


const studentName = "Тариэл";
const age = 18;                 // возраст
const experience = 6;           // опыт в месяцах
const projectsCount = 9;        // количество проектов
const userRole = "teacher";     // student, teacher или guest
const isRegistered = true;      // зарегистрирован ли пользователь
const basePrice = 10000;        // исходная цена в сомах
const progress = 100;           // готовность проекта в процентах



// Уровень по количеству проектов (if ... else if ... else)
let level;
if (projectsCount < 0) {
    level = "Ошибка: количество проектов не может быть отрицательным";
} else if (projectsCount === 0) {
    level = "Нет проектов";
} else if (projectsCount <= 2) {
    level = "Новичок";
} else if (projectsCount <= 5) {
    level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    level = "Продвинутый разработчик";
} else {
    level = "Опытный разработчик";
}

// Совершеннолетие
let ageStatus;
if (age >= 18) {
    ageStatus = "Совершеннолетний";
} else {
    ageStatus = "Несовершеннолетний";
}

// Может ли претендовать на Junior: все три условия сразу (&&)
let juniorStatus;
if (projectsCount < 0) {
    juniorStatus = "Невозможно определить: ошибочные данные";
} else if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorStatus = "Может претендовать на Junior";
} else {
    juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#level-name").textContent = level;
document.querySelector("#level-age").textContent = ageStatus;
document.querySelector("#level-junior").textContent = juniorStatus;



// Доступ: зарегистрирован И совершеннолетний И (student ИЛИ teacher)
let accessStatus;
if (isRegistered && age >= 18 && (userRole === "student" || userRole === "teacher")) {
    accessStatus = "Доступ разрешён";
} else if (!isRegistered) {
    accessStatus = "Доступ закрыт: пользователь не зарегистрирован";
} else if (age < 18) {
    accessStatus = "Доступ закрыт: пользователь несовершеннолетний";
} else {
    accessStatus = "Доступ закрыт: нужен статус student или teacher";
}

// Тексты для вывода цены
let basePriceText;
let discountPercentText;
let discountSumText;
let finalPriceText;

if (basePrice < 0) {
    // Цена отрицательная — вместо расчёта показываем ошибку
    basePriceText = "Ошибка: цена не может быть отрицательной";
    discountPercentText = "—";
    discountSumText = "—";
    finalPriceText = "—";
} else {
    // Процент скидки по статусу
    let discountPercent = 0;
    if (userRole === "student") {
        discountPercent = 30;
    } else if (userRole === "teacher") {
        discountPercent = 20;
    }

    const discountSum = basePrice * discountPercent / 100;   // сумма скидки
    const finalPrice = basePrice - discountSum;              // итоговая цена

    basePriceText = basePrice + " сом";
    discountPercentText = discountPercent + "%";
    discountSumText = discountSum + " сом";
    finalPriceText = finalPrice + " сом";
}

document.querySelector("#access-status").textContent = accessStatus;
document.querySelector("#price-base").textContent = basePriceText;
document.querySelector("#price-percent").textContent = discountPercentText;
document.querySelector("#price-sum").textContent = discountSumText;
document.querySelector("#price-final").textContent = finalPriceText;

// ============ ЗАДАНИЕ 3. Категория проекта (switch) ============

// .value — значение атрибута value выбранного option (а не его текст)
const projectType = document.querySelector("#projectType").value;

let categoryName;
let categoryDescription;
let categoryExample;

switch (projectType) {
    case "web":
        categoryName = "Веб-сайт";
        categoryDescription = "Сайты и веб-приложения, которые открываются в браузере.";
        categoryExample = "Интернет-магазин";
        break;
    case "mobile":
        categoryName = "Мобильное приложение";
        categoryDescription = "Программы для смартфонов и планшетов.";
        categoryExample = "Приложение доставки";
        break;
    case "game":
        categoryName = "Игра";
        categoryDescription = "Развлекательные программы с игровым процессом.";
        categoryExample = "2D-платформер";
        break;
    case "design":
        categoryName = "UX/UI дизайн";
        categoryDescription = "Проектирование внешнего вида и удобства интерфейсов.";
        categoryExample = "Макет в Figma";
        break;
    case "other":
        categoryName = "Другое";
        categoryDescription = "Проекты, которые не подходят под остальные категории.";
        categoryExample = "Собственный проект";
        break;
    default:
        categoryName = "Категория не найдена";
        categoryDescription = "—";
        categoryExample = "—";
}

document.querySelector("#category-name").textContent = categoryName;
document.querySelector("#category-description").textContent = categoryDescription;
document.querySelector("#category-example").textContent = categoryExample;

// ============ ЗАДАНИЕ 4. Итоговая карточка ============

// Тернарный оператор: проект завершён, только если готовность равна 100%
const projectStatus = progress === 100 ? "Завершён" : "В разработке";

// Все значения уже посчитаны выше — просто выводим их
document.querySelector("#card-name").textContent = studentName;
document.querySelector("#card-age").textContent = age + " лет, " + ageStatus;
document.querySelector("#card-projects").textContent = projectsCount;
document.querySelector("#card-level").textContent = level;
document.querySelector("#card-experience").textContent = experience + " мес.";
document.querySelector("#card-junior").textContent = juniorStatus;
document.querySelector("#card-category").textContent = categoryName;
document.querySelector("#card-description").textContent = categoryDescription;
document.querySelector("#card-example").textContent = categoryExample;
document.querySelector("#card-access").textContent = accessStatus;
document.querySelector("#card-price").textContent = basePriceText;
document.querySelector("#card-percent").textContent = discountPercentText;
document.querySelector("#card-sum").textContent = discountSumText;
document.querySelector("#card-final").textContent = finalPriceText;
document.querySelector("#card-status").textContent = projectStatus;
