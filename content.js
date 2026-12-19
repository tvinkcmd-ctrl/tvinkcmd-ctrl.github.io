// ВСЁ СОДЕРЖИМОЕ САЙТА. Обычно нужно менять только этот файл.
// Тексты пишутся в кавычках, после каждого пункта списка стоит запятая.
window.SITE = {
  discord: "", // ссылка-приглашение, например "https://discord.gg/XXXX"
  programs: [
    {
      id: "browser", // латиницей, без пробелов: это адрес вкладки
      name: "Браузер",
      title: "Useless Solutions Browser",
      lead: "Лёгкая оболочка на Rust вокруг системного WebView2. Движок не дублируется внутри программы, поэтому браузер занимает мало места и быстро стартует.",
      download: "https://github.com/tvinkcmd-ctrl/update/releases/latest/download/UselessSolutions-windows-x64.exe",
      // версия и список изменений подтягиваются из этого файла сами
      changelog: "https://raw.githubusercontent.com/tvinkcmd-ctrl/update/HEAD/CHANGELOG.md",
      facts: [["~10 МБ", "занимает сам браузер"], ["~200–400 МБ", "памяти на 5–10 вкладок"], ["~0,5–1 с", "запуск"]],
      features: [
        ["Вкладки и профили", "Вертикальные вкладки, профили, импорт из Chrome и расширения."],
        ["Островок", "Панель поверх окон с текущим треком и громкостью вкладки."],
        ["Сеть и помощник", "WARP, прокси и встроенный ИИ-помощник."],
        ["Внешний вид", "OLED-режим, обои и настройка каждого элемента интерфейса."],
        ["Бережёт ресурсы", "Умный сон вкладок и отключаемые анимации."]
      ],
      screenshots: [] // например ["assets/browser-1.png"]
    },
    {
      id: "optimizer",
      name: "Оптимизатор",
      title: "Useless Solutions Optimizer",
      lead: "Оптимизатор Windows 10/11 в одном окне: всё для стабильного FPS и низкой задержки.",
      version: "1.0.0",
      download: "https://github.com/tvinkcmd-ctrl/tweaker/releases/download/1.0.0/useless.solutions.optimizer.exe",
      note: "Твики и оптимизация применяются строго на ваш страх и риск.",
      facts: [["122", "твика с откатом в один клик"], ["10 и 11", "версии Windows"], ["2", "языка: русский и английский"]],
      features: [
        ["Твики", "Исходные значения сохраняются, откат в один клик."],
        ["Boost Up перед игрой", "Очистка временных файлов, приоритет игры, сброс кэша шейдеров."],
        ["FACEIT", "Отдельная страница подготовки без ручных команд реестра."],
        ["Железо и система", "Сканер железа и здоровья системы."],
        ["Мониторинг и сеть", "CPU, GPU и RAM вживую, задержка и джиттер, HTML-отчёт."],
        ["Интерфейс", "Тёмный OLED-дизайн и быстрый запуск за счёт кэша сканирования."]
      ],
      screenshots: []
    },
    {
      id: "discord",
      name: "Discord",
      title: "Useless Discord",
      lead: "Нативный клиент Discord на Rust от Useless Solutions. Без Electron и Chromium: быстрый старт, скромный расход памяти, автообновление одного exe и отчёты о вылетах напрямую в Discord.",
      download: "https://github.com/tvinkcmd-ctrl/Useless-Solutions-discord-update/releases/latest/download/UselessDiscord.exe",
      // версия и список изменений подтягиваются из этого файла сами
      changelog: "https://raw.githubusercontent.com/tvinkcmd-ctrl/Useless-Solutions-discord-update/HEAD/CHANGELOG.md",
      facts: [["~100 МБ", "один exe без Electron"], ["0", "сторонней телеметрии"], ["6 ч", "интервал проверки обновлений"]],
      features: [
        ["Легче обычного Discord", "Нативный Rust и egui вместо Electron/Chromium: меньше памяти, быстрый старт, mimalloc, сборка x86-64-v3, пауза отрисовки в трее и EcoQoS для свёрнутого окна."],
        ["Автообновление", "Проверяет releases/latest в вашем репозитории, качает только exe и SHA-256, сверяет хеш и подменяет файл после выхода."],
        ["Краши и жалобы", "Паника или жалоба уходит ботом Useless в ваш Discord-вебхук: поток, backtrace, хвост лога и полный файл вложением. Без сети ждёт следующего запуска."],
        ["Голос и эфир", "RNNoise, DeepFilterNet3, AEC3, горячая смена WASAPI-устройств и демонстрация экрана Go Live."],
        ["Rencord-плагины без патчей", "Самостоятельный клиент, а не плагин поверх официального Discord: при этом встроена система плагинов в духе Vencord."],
        ["Против других кастомных клиентов", "Один exe с автообновлением из вашего репозитория, отчётами о вылетах в ваш вебхук, голосом с DeepFilterNet3 и Go Live, установщиком, ярлыками и сайтом — без сторонней телеметрии."],
        ["Своё окружение", "Иконка и издатель Useless Solutions, пути %LOCALAPPDATA%\\Useless Discord, установщик, ярлыки рабочего стола и меню «Пуск»."]
      ],
      screenshots: []
    }
  ],
  // НОВОСТИ: новую добавляй В НАЧАЛО списка. program = id программы.
  news: [
    { date: "2026-12-19", program: "discord", title: "Вышел Useless Discord 1.0.0", text: "Нативный клиент Discord на Rust: автообновление одного exe, отчёты о вылетах в ваш Discord, голос с DeepFilterNet3 и Rencord-плагины." },
    { date: "2026-12-18", program: "browser", title: "Useless Solutions 1.2.8", text: "Исправлены вылет с «either event handler is re-entrant» и запуск после сбоя WebView2 с ошибкой 0x8007139F." },
    { date: "2026-12-18", program: "browser", title: "Useless Solutions 1.2.7", text: "Новый логотип и иконка на прозрачном фоне, обновление ярлыков на рабочем столе и в панели задач." },
    { date: "2026-12-17", program: "browser", title: "Тестовая версия браузера доступна", text: "Первый публичный билд уже можно скачать и проверить. Буду рад фидбеку." },
    { date: "2026-12-17", program: "optimizer", title: "Вышел Optimizer 1.0.0", text: "В планах ещё больше твиков и готовые профили под конкретные игры." }
  ]
};
