
const translations = {
    ru: {
        school_short: 'Д/с-школа-интернат №1, г. Талдыкорган',
        school_full: 'Коммунальное государственное учреждение "Областной спецкомплекс \"детский сад-школа-интернат №1\" г. Талдыкорган" управления образования Жетісу',
        welcome: "Добро пожаловать!",
        news: "Новости", news1: "📅 1 сентября — Начало учебного года!", news2: "🎉 15 сентября — Школьный праздник.",
        about: "О школе", about_text: "Наша школа обеспечивает качественное образование и всестороннее развитие учеников.",
        contacts: "Контакты", address: "📍 Адрес: г. Талдыкорган, ул. Алдабергенова, 202", phone: "☎ Телефон: +7 707 824-45-98", mail: "✉ Email: oblkomplex@yandex.kz",
        schedule: "Расписание", schedule_table: "Расписание звонков",
        materials: "Учебные материалы", materials_list: "Электронные учебники, домашние задания и полезные ссылки.",
        documents: "Документы", documents_list: "Устав школы, лицензия, правила.",
        gallery: "Галерея", gallery_text: "Фото и видео с мероприятий.",
        parents: "Родителям", parents_text: "Советы для родителей и комитет.",
        students: "Ученикам", students_text: "Кружки, секции, олимпиады.",
        diary: "Дневник", diary_text: "Ссылка на электронный дневник.",
        feedback: "Обратная связь", send: "Отправить", name: "Ваше имя", email: "Email", message: "Сообщение"
    },
    kz: {
        school_short: '№1 балабақша-мектеп-интернаты, Талдықорған',
        school_full: '"Жетісу облысының білім басқармасы" "Талдықорған қаласының №1 арнайы кешені "балабақша-мектеп-интернат"',
        welcome: "Қош келдіңіздер!",
        news: "Жаңалықтар", news1: "📅 1 қыркүйек — Оқу жылының басталуы!", news2: "🎉 15 қыркүйек — Мектеп мерекесі.",
        about: "Мектеп туралы", about_text: "Біздің мектеп сапалы білім беріп, оқушыларды жан-жақты дамытуға бағытталған.",
        contacts: "Байланыс", address: "📍 Мекенжай: Талдықорған қ., Алдаберген, 202", phone: "☎ Тел: +7 707 824-45-98", mail: "✉ Email: oblkomplex@yandex.kz",
        schedule: "Сабақ кестесі", schedule_table: "Қоңырау кестесі",
        materials: "Оқу материалдары", materials_list: "Электронды оқулықтар, үй тапсырмалары және пайдалы сілтемелер.",
        documents: "Құжаттар", documents_list: "Мектеп жарғысы, лицензия, ережелер.",
        gallery: "Галерея", gallery_text: "Іс-шаралардан фото және видео.",
        parents: "Ата-аналарға", parents_text: "Ата-аналарға кеңестер және комитет.",
        students: "Оқушыларға", students_text: "Үйірмелер, секциялар, олимпиадалар.",
        diary: "Күнделік", diary_text: "Электрондық күнделікке сілтеме.",
        feedback: "Кері байланыс", send: "Жіберу", name: "Атыңыз", email: "Электрондық пошта", message: "Хабарлама"
    }
};

let currentLang = localStorage.getItem('lang') || 'ru';
function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(el=>{
        const key = el.getAttribute('data-i18n');
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.placeholder = translations[currentLang][key];
        else if (el.tagName === "BUTTON") el.textContent = translations[currentLang][key];
        else el.textContent = translations[currentLang][key];
    });
}
function switchLang(lang) { currentLang = lang; localStorage.setItem('lang', lang); applyLang(); }
document.addEventListener("DOMContentLoaded", applyLang);
