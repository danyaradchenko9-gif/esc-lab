export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "zh", label: "中文", name: "中文" },
  { code: "es", label: "ES", name: "Español" },
  { code: "de", label: "DE", name: "Deutsch" }
] as const;

export type Language = (typeof languages)[number]["code"];

export const translations = {
  en: {
    nav: { services: "Services", process: "Process", contact: "Contact", menu: "Menu" },
    hero: {
      eyebrow: "Digital studio / automation lab",
      title: "Vibe-coded digital products, bots, and web experiences.",
      subtitle:
        "Esc. Lab creates sharp websites, app designs, full-stack functionality, Telegram bots, automation tools, bug fixes, and crypto trading assistant bots built for practical workflows.",
      primary: "Start a project",
      secondary: "View services",
      statOne: "MVPs, sites, bots",
      statTwo: "Design + build",
      statThree: "Support after launch",
      telegramEyebrow: "Telegram Channel",
      telegramTitle: "Follow our Telegram channel",
      telegramText: "Updates, recent works, client feedback, case studies, and Esc. Lab news."
    },
    services: {
      eyebrow: "SERVICES",
      title: "Build from scratch or improve what already exists.",
      subtitle:
        "Esc. Lab can create a new website, app, bot, or automation from zero — or help you redesign, fix, optimize, and expand an existing product.",
      items: [
        ["Website Development", "Responsive landing pages, portfolios, and product websites with clean structure."],
        ["App & Website Design", "Interfaces, design systems, wireframes, and polished UI kits."],
        ["Full-stack Development", "Frontends, backends, dashboards, auth flows, data, and integrations."],
        ["Bug Fixes & Optimization", "Performance, UX issues, broken flows, and technical cleanups."],
        ["Telegram Bots", "Bots for leads, support, alerts, communities, and internal operations."],
        ["Crypto Trading Assistant Bots", "Signal helpers, portfolio monitors, alerts, and workflow automation."],
        ["Automation Tools", "Scripts, dashboards, and integrations that remove repetitive work."]
      ]
    },
    process: {
      eyebrow: "Process",
      title: "From signal to shipped.",
      subtitle: "A clear path from rough idea to live product, with testing and iteration built in.",
      steps: ["Idea", "Design", "Build", "Test", "Launch", "Improve"]
    },
    why: {
      eyebrow: "WHY ESC. LAB",
      title: "Design, code, and automation in one place.",
      subtitle:
        "We help turn ideas into clean websites, useful bots, practical automations, and digital products that are easy to launch and improve.",
      items: ["Fast MVPs", "Clean design", "Practical automation", "AI-assisted development", "Responsive interfaces", "Support after launch"]
    },
    contact: {
      eyebrow: "Contact",
      title: "Ready to build something?",
      subtitle: "Contact Esc. Lab directly and tell us what you want to create, fix, automate, or improve.",
      writeTelegram: "Write on Telegram",
      emailUs: "Email us",
      emailLabel: "Email",
      founderLabel: "Founder",
      telegramLabel: "Telegram",
      telegramChannelLabel: "Telegram channel",
      instagramLabel: "Instagram",
      channelTitle: "Follow our Telegram channel",
      channelText: "News, recent works, client feedback, case studies, and Esc. Lab updates.",
      channelButton: "Open Telegram channel"
    },
    footer: {
      slogan: "Ink-sharp websites, apps, bots, and automation.",
      copyright: "All rights reserved."
    }
  },
  ru: {
    nav: { services: "Услуги", process: "Процесс", contact: "Контакты", menu: "Меню" },
    hero: {
      eyebrow: "Цифровая студия / лаборатория автоматизации",
      title: "Vibe-coded продукты, боты и веб-опыт.",
      subtitle:
        "Esc. Lab создаёт сайты, дизайн приложений, full-stack функциональность, Telegram-ботов, инструменты автоматизации, исправления ошибок и крипто-ботов помощников для практичных рабочих процессов.",
      primary: "Начать проект",
      secondary: "Смотреть услуги",
      statOne: "MVP, сайты, боты",
      statTwo: "Дизайн + разработка",
      statThree: "Поддержка после запуска",
      telegramEyebrow: "Telegram-канал",
      telegramTitle: "Подпишитесь на наш Telegram-канал",
      telegramText: "Обновления, новые работы, отзывы клиентов, кейсы и новости Esc. Lab."
    },
    services: {
      eyebrow: "УСЛУГИ",
      title: "Создаём с нуля или улучшаем уже готовое.",
      subtitle:
        "Esc. Lab может разработать новый сайт, приложение, бота или автоматизацию с нуля — либо помочь переделать, исправить, оптимизировать и расширить уже существующий продукт.",
      items: [
        ["Разработка сайтов", "Адаптивные лендинги, портфолио и продуктовые сайты с чистой структурой."],
        ["Дизайн приложений и сайтов", "Интерфейсы, дизайн-системы, вайрфреймы и аккуратные UI-киты."],
        ["Full-stack разработка", "Фронтенд, бэкенд, дашборды, авторизация, данные и интеграции."],
        ["Исправление ошибок и оптимизация", "Производительность, UX-проблемы, сломанные сценарии и техническая чистка."],
        ["Telegram-боты", "Боты для заявок, поддержки, уведомлений, сообществ и внутренних процессов."],
        ["Крипто-боты помощники", "Сигнальные помощники, мониторинг портфеля, уведомления и автоматизация."],
        ["Инструменты автоматизации", "Скрипты, панели и интеграции, которые убирают повторяющуюся работу."]
      ]
    },
    process: {
      eyebrow: "Процесс",
      title: "От сигнала к запуску.",
      subtitle: "Понятный путь от сырой идеи до живого продукта с тестированием и улучшениями.",
      steps: ["Идея", "Дизайн", "Сборка", "Тест", "Запуск", "Улучшение"]
    },
    why: {
      eyebrow: "ПОЧЕМУ ESC. LAB",
      title: "Дизайн, код и автоматизация в одном месте.",
      subtitle:
        "Мы помогаем превращать идеи в аккуратные сайты, полезных ботов, практичные автоматизации и цифровые продукты, которые легко запускать и развивать.",
      items: ["Быстрые MVP", "Чистый дизайн", "Практичная автоматизация", "AI-assisted разработка", "Адаптивные интерфейсы", "Поддержка после запуска"]
    },
    contact: {
      eyebrow: "Контакт",
      title: "Готовы создать что-то?",
      subtitle: "Свяжитесь с Esc. Lab напрямую и расскажите, что вы хотите создать, исправить, автоматизировать или улучшить.",
      writeTelegram: "Написать в Telegram",
      emailUs: "Написать на почту",
      emailLabel: "Почта",
      founderLabel: "Основатель",
      telegramLabel: "Telegram",
      telegramChannelLabel: "Telegram-канал",
      instagramLabel: "Instagram",
      channelTitle: "Подпишитесь на наш Telegram-канал",
      channelText: "Новости, новые работы, отзывы клиентов, кейсы и обновления Esc. Lab.",
      channelButton: "Открыть Telegram-канал"
    },
    footer: {
      slogan: "Точные сайты, приложения, боты и автоматизация.",
      copyright: "Все права защищены."
    }
  },
  zh: {
    nav: { services: "服务", process: "流程", contact: "联系", menu: "菜单" },
    hero: {
      eyebrow: "数字工作室 / 自动化实验室",
      title: "Vibe-coded 数字产品、机器人与网页体验。",
      subtitle:
        "Esc. Lab 打造清晰的网站、应用设计、全栈功能、Telegram 机器人、自动化工具、错误修复，以及用于实际工作流的加密交易辅助机器人。",
      primary: "开始项目",
      secondary: "查看服务",
      statOne: "MVP、网站、机器人",
      statTwo: "设计 + 构建",
      statThree: "发布后支持",
      telegramEyebrow: "Telegram 频道",
      telegramTitle: "关注我们的 Telegram 频道",
      telegramText: "获取更新、最新作品、客户反馈、案例研究和 Esc. Lab 新闻。"
    },
    services: {
      eyebrow: "服务",
      title: "从零构建，或优化已有项目。",
      subtitle: "Esc. Lab 可以从零创建网站、应用、机器人或自动化工具，也可以帮助你重新设计、修复、优化和扩展已有产品。",
      items: [
        ["网站开发", "结构清晰的响应式落地页、作品集和产品网站。"],
        ["应用与网站设计", "界面、设计系统、线框图和精致 UI Kit。"],
        ["全栈开发", "前端、后端、仪表盘、认证流程、数据和集成。"],
        ["错误修复与优化", "性能、UX 问题、损坏流程和技术清理。"],
        ["Telegram 机器人", "用于线索、支持、提醒、社区和内部运营的机器人。"],
        ["加密交易辅助机器人", "信号助手、投资组合监控、提醒和流程自动化。"],
        ["自动化工具", "脚本、仪表盘和集成，减少重复工作。"]
      ]
    },
    process: {
      eyebrow: "流程",
      title: "从信号到上线。",
      subtitle: "从粗略想法到在线产品的清晰路径，包含测试与迭代。",
      steps: ["想法", "设计", "构建", "测试", "上线", "改进"]
    },
    why: {
      eyebrow: "为什么选择 ESC. LAB",
      title: "设计、代码和自动化，一站完成。",
      subtitle: "我们帮助将想法转化为清晰的网站、实用的机器人、自动化工具和易于发布与迭代的数字产品。",
      items: ["快速 MVP", "清晰设计", "实用自动化", "AI 辅助开发", "响应式界面", "发布后支持"]
    },
    contact: {
      eyebrow: "联系",
      title: "准备好开始创建了吗？",
      subtitle: "直接联系 Esc. Lab，告诉我们你想创建、修复、自动化或改进什么。",
      writeTelegram: "在 Telegram 联系",
      emailUs: "给我们发邮件",
      emailLabel: "邮箱",
      founderLabel: "创始人",
      telegramLabel: "Telegram",
      telegramChannelLabel: "Telegram 频道",
      instagramLabel: "Instagram",
      channelTitle: "关注我们的 Telegram 频道",
      channelText: "新闻、最新作品、客户反馈、案例研究和 Esc. Lab 更新。",
      channelButton: "打开 Telegram 频道"
    },
    footer: {
      slogan: "清晰的网站、应用、机器人与自动化。",
      copyright: "版权所有。"
    }
  },
  es: {
    nav: { services: "Servicios", process: "Proceso", contact: "Contacto", menu: "Menú" },
    hero: {
      eyebrow: "Estudio digital / laboratorio de automatización",
      title: "Productos digitales, bots y experiencias web vibe-coded.",
      subtitle:
        "Esc. Lab crea sitios web, diseños de apps, funcionalidad full-stack, bots de Telegram, herramientas de automatización, corrección de bugs y bots asistentes para trading cripto.",
      primary: "Iniciar proyecto",
      secondary: "Ver servicios",
      statOne: "MVPs, sitios, bots",
      statTwo: "Diseño + desarrollo",
      statThree: "Soporte post-lanzamiento",
      telegramEyebrow: "Canal de Telegram",
      telegramTitle: "Sigue nuestro canal de Telegram",
      telegramText: "Actualizaciones, trabajos recientes, opiniones de clientes, casos de estudio y noticias de Esc. Lab."
    },
    services: {
      eyebrow: "SERVICIOS",
      title: "Creamos desde cero o mejoramos lo que ya existe.",
      subtitle:
        "Esc. Lab puede crear un sitio web, una app, un bot o una automatización desde cero, o ayudarte a rediseñar, corregir, optimizar y ampliar un producto existente.",
      items: [
        ["Desarrollo web", "Landing pages, portfolios y sitios de producto responsivos y bien estructurados."],
        ["Diseño de apps y webs", "Interfaces, sistemas de diseño, wireframes y UI kits pulidos."],
        ["Desarrollo full-stack", "Frontends, backends, paneles, autenticación, datos e integraciones."],
        ["Bugs y optimización", "Rendimiento, problemas de UX, flujos rotos y limpieza técnica."],
        ["Bots de Telegram", "Bots para leads, soporte, alertas, comunidades y operaciones internas."],
        ["Bots asistentes cripto", "Ayudantes de señales, monitores de portafolio, alertas y automatización."],
        ["Herramientas de automatización", "Scripts, dashboards e integraciones que reducen trabajo repetitivo."]
      ]
    },
    process: {
      eyebrow: "Proceso",
      title: "De señal a lanzamiento.",
      subtitle: "Un camino claro desde una idea inicial hasta un producto vivo, con pruebas e iteración.",
      steps: ["Idea", "Diseño", "Construir", "Probar", "Lanzar", "Mejorar"]
    },
    why: {
      eyebrow: "POR QUÉ ESC. LAB",
      title: "Diseño, código y automatización en un solo lugar.",
      subtitle: "Ayudamos a convertir ideas en sitios web limpios, bots útiles, automatizaciones prácticas y productos digitales fáciles de lanzar y mejorar.",
      items: ["MVP rápidos", "Diseño limpio", "Automatización práctica", "Desarrollo asistido por IA", "Interfaces responsivas", "Soporte después del lanzamiento"]
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Listo para crear algo?",
      subtitle: "Contacta directamente con Esc. Lab y cuéntanos qué quieres crear, corregir, automatizar o mejorar.",
      writeTelegram: "Escribir en Telegram",
      emailUs: "Enviar email",
      emailLabel: "Email",
      founderLabel: "Fundador",
      telegramLabel: "Telegram",
      telegramChannelLabel: "Canal de Telegram",
      instagramLabel: "Instagram",
      channelTitle: "Sigue nuestro canal de Telegram",
      channelText: "Noticias, trabajos recientes, opiniones de clientes, casos de estudio y actualizaciones de Esc. Lab.",
      channelButton: "Abrir canal de Telegram"
    },
    footer: {
      slogan: "Sitios, apps, bots y automatización con filo de tinta.",
      copyright: "Todos los derechos reservados."
    }
  },
  de: {
    nav: { services: "Leistungen", process: "Prozess", contact: "Kontakt", menu: "Menü" },
    hero: {
      eyebrow: "Digitalstudio / Automation Lab",
      title: "Vibe-coded digitale Produkte, Bots und Web-Erlebnisse.",
      subtitle:
        "Esc. Lab erstellt präzise Websites, App-Designs, Full-Stack-Funktionen, Telegram-Bots, Automatisierungstools, Bugfixes und Krypto-Trading-Assistenzbots für praktische Workflows.",
      primary: "Projekt starten",
      secondary: "Leistungen ansehen",
      statOne: "MVPs, Websites, Bots",
      statTwo: "Design + Entwicklung",
      statThree: "Support nach dem Launch",
      telegramEyebrow: "Telegram-Kanal",
      telegramTitle: "Folge unserem Telegram-Kanal",
      telegramText: "News, aktuelle Arbeiten, Kundenfeedback, Cases und Esc. Lab Updates."
    },
    services: {
      eyebrow: "LEISTUNGEN",
      title: "Von Grund auf neu oder bestehende Projekte verbessern.",
      subtitle:
        "Esc. Lab kann eine neue Website, App, einen Bot oder eine Automatisierung von null erstellen — oder dabei helfen, ein bestehendes Produkt neu zu gestalten, zu reparieren, zu optimieren und zu erweitern.",
      items: [
        ["Website-Entwicklung", "Responsive Landingpages, Portfolios und Produkt-Websites mit klarer Struktur."],
        ["App- und Website-Design", "Interfaces, Designsysteme, Wireframes und polierte UI-Kits."],
        ["Full-Stack-Entwicklung", "Frontends, Backends, Dashboards, Auth-Flows, Daten und Integrationen."],
        ["Bugfixes und Optimierung", "Performance, UX-Probleme, kaputte Abläufe und technische Aufräumarbeiten."],
        ["Telegram-Bots", "Bots für Leads, Support, Alerts, Communities und interne Abläufe."],
        ["Krypto-Trading-Assistenzbots", "Signalhelfer, Portfolio-Monitoring, Alerts und Workflow-Automatisierung."],
        ["Automatisierungstools", "Skripte, Dashboards und Integrationen, die wiederholte Arbeit reduzieren."]
      ]
    },
    process: {
      eyebrow: "Prozess",
      title: "Vom Signal zum Launch.",
      subtitle: "Ein klarer Weg von der ersten Idee bis zum live geschalteten Produkt, mit Tests und Iteration.",
      steps: ["Idee", "Design", "Entwicklung", "Test", "Launch", "Verbesserung"]
    },
    why: {
      eyebrow: "WARUM ESC. LAB",
      title: "Design, Code und Automatisierung an einem Ort.",
      subtitle:
        "Wir helfen dabei, Ideen in klare Websites, nützliche Bots, praktische Automatisierungen und digitale Produkte zu verwandeln, die sich leicht starten und weiterentwickeln lassen.",
      items: ["Schnelle MVPs", "Sauberes Design", "Praktische Automatisierung", "KI-gestützte Entwicklung", "Responsive Interfaces", "Support nach dem Launch"]
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Bereit, etwas zu bauen?",
      subtitle: "Kontaktiere Esc. Lab direkt und erzähle uns, was du erstellen, reparieren, automatisieren oder verbessern möchtest.",
      writeTelegram: "Auf Telegram schreiben",
      emailUs: "E-Mail senden",
      emailLabel: "E-Mail",
      founderLabel: "Gründer",
      telegramLabel: "Telegram",
      telegramChannelLabel: "Telegram-Kanal",
      instagramLabel: "Instagram",
      channelTitle: "Folge unserem Telegram-Kanal",
      channelText: "News, aktuelle Arbeiten, Kundenfeedback, Cases und Esc. Lab Updates.",
      channelButton: "Telegram-Kanal öffnen"
    },
    footer: {
      slogan: "Websites, Apps, Bots und Automatisierung mit klarer Kante.",
      copyright: "Alle Rechte vorbehalten."
    }
  }
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Translation = Widen<(typeof translations)["en"]>;
