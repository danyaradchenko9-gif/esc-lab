export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "zh", label: "中文", name: "中文" },
  { code: "es", label: "ES", name: "Español" }
] as const;

export type Language = (typeof languages)[number]["code"];

export const translations = {
  en: {
    nav: { services: "Services", process: "Process", projects: "Projects", contact: "Contact", menu: "Menu" },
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
      eyebrow: "Services",
      title: "Small studio speed, lab-grade execution.",
      subtitle: "Choose one focused fix or a complete product build. Everything is structured to stay useful after launch.",
      items: [
        ["Website Development", "Responsive landing pages, portfolios, and product sites with clean structure."],
        ["App & Website Design", "Interfaces, design systems, wireframes, and polished UI kits."],
        ["Full-Stack Development", "Frontends, backends, dashboards, auth flows, data, and integrations."],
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
    projects: {
      eyebrow: "Showcase",
      title: "Template-ready project cards.",
      subtitle: "Swap these placeholders with live work, case studies, or product experiments.",
      label: "Case study placeholder",
      items: ["SaaS Landing Page", "Telegram Bot Dashboard", "Crypto Assistant Interface", "Portfolio Website", "Mobile App UI Kit"]
    },
    why: {
      eyebrow: "Why Esc. Lab",
      title: "Creative builds with practical edges.",
      items: ["Fast MVP creation", "Clean design", "Practical automation", "AI-assisted development", "Responsive interfaces", "Support after launch"]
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
    nav: { services: "Услуги", process: "Процесс", projects: "Проекты", contact: "Контакты", menu: "Меню" },
    hero: {
      eyebrow: "Цифровая студия / лаборатория автоматизации",
      title: "Vibe-coded продукты, боты и веб-опыт.",
      subtitle:
        "Esc. Lab создает сайты, дизайн приложений, full-stack функциональность, Telegram-ботов, инструменты автоматизации, исправления ошибок и крипто-ботов помощников для практичных рабочих процессов.",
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
      eyebrow: "Услуги",
      title: "Скорость маленькой студии, точность лаборатории.",
      subtitle: "Можно заказать точечную правку или полноценную сборку продукта, который удобно развивать дальше.",
      items: [
        ["Разработка сайтов", "Адаптивные лендинги, портфолио и продуктовые сайты с чистой структурой."],
        ["Дизайн приложений и сайтов", "Интерфейсы, дизайн-системы, вайрфреймы и аккуратные UI-киты."],
        ["Full-stack разработка", "Фронтенд, бэкенд, дашборды, авторизация, данные и интеграции."],
        ["Исправление ошибок", "Производительность, UX-проблемы, сломанные сценарии и техническая чистка."],
        ["Telegram-боты", "Боты для заявок, поддержки, уведомлений, сообществ и внутренних процессов."],
        ["Крипто-боты помощники", "Сигнальные помощники, мониторинг портфеля, уведомления и автоматизация."],
        ["Автоматизация", "Скрипты, панели и интеграции, которые убирают повторяющуюся работу."]
      ]
    },
    process: {
      eyebrow: "Процесс",
      title: "От сигнала к запуску.",
      subtitle: "Понятный путь от сырой идеи до живого продукта с тестированием и улучшениями.",
      steps: ["Идея", "Дизайн", "Сборка", "Тест", "Запуск", "Улучшение"]
    },
    projects: {
      eyebrow: "Витрина",
      title: "Карточки проектов для шаблона.",
      subtitle: "Замените заглушки на реальные работы, кейсы или продуктовые эксперименты.",
      label: "Заглушка кейса",
      items: ["SaaS-лендинг", "Дашборд Telegram-бота", "Интерфейс крипто-помощника", "Портфолио", "UI-кит мобильного приложения"]
    },
    why: {
      eyebrow: "Почему Esc. Lab",
      title: "Креативная сборка с практичным краем.",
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
    nav: { services: "服务", process: "流程", projects: "项目", contact: "联系", menu: "菜单" },
    hero: {
      eyebrow: "数字工作室 / 自动化实验室",
      title: "Vibe-coded 数字产品、机器人与网页体验。",
      subtitle: "Esc. Lab 打造网站、应用设计、全栈功能、Telegram 机器人、自动化工具、错误修复，以及用于实际流程的加密交易辅助机器人。",
      primary: "开始项目",
      secondary: "查看服务",
      statOne: "MVP、网站、机器人",
      statTwo: "设计 + 构建",
      statThree: "上线后支持",
      telegramEyebrow: "Telegram 频道",
      telegramTitle: "关注我们的 Telegram 频道",
      telegramText: "获取更新、最新作品、客户反馈、案例研究和 Esc. Lab 新闻。"
    },
    services: {
      eyebrow: "服务",
      title: "小团队速度，实验室级执行。",
      subtitle: "可以是一次精准修复，也可以是完整产品交付，结构清晰，便于后续迭代。",
      items: [
        ["网站开发", "响应式落地页、作品集和产品网站，结构清晰。"],
        ["应用与网站设计", "界面、设计系统、线框图和精致 UI Kit。"],
        ["全栈开发", "前端、后端、仪表盘、登录、数据和集成。"],
        ["错误修复与优化", "性能、体验问题、损坏流程和技术清理。"],
        ["Telegram 机器人", "用于线索、支持、提醒、社群和内部运营的机器人。"],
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
    projects: {
      eyebrow: "展示",
      title: "可替换的项目卡片。",
      subtitle: "把这些占位内容替换为真实作品、案例研究或产品实验。",
      label: "案例占位",
      items: ["SaaS 落地页", "Telegram 机器人仪表盘", "加密助手界面", "作品集网站", "移动应用 UI Kit"]
    },
    why: {
      eyebrow: "为什么选择 Esc. Lab",
      title: "创意构建，也保持实用。",
      items: ["快速 MVP", "干净设计", "实用自动化", "AI 辅助开发", "响应式界面", "上线后支持"]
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
      slogan: "锋利的网站、应用、机器人与自动化。",
      copyright: "版权所有。"
    }
  },
  es: {
    nav: { services: "Servicios", process: "Proceso", projects: "Proyectos", contact: "Contacto", menu: "Menú" },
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
      eyebrow: "Servicios",
      title: "Velocidad de estudio pequeño, ejecución de laboratorio.",
      subtitle: "Elige una mejora puntual o un producto completo, pensado para seguir siendo útil después del lanzamiento.",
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
    projects: {
      eyebrow: "Showcase",
      title: "Tarjetas de proyecto listas para plantilla.",
      subtitle: "Cambia estos placeholders por trabajos reales, casos de estudio o experimentos.",
      label: "Placeholder de caso",
      items: ["Landing SaaS", "Dashboard de bot Telegram", "Interfaz de asistente cripto", "Sitio portfolio", "UI Kit móvil"]
    },
    why: {
      eyebrow: "Por qué Esc. Lab",
      title: "Construcciones creativas con utilidad real.",
      items: ["MVPs rápidos", "Diseño limpio", "Automatización práctica", "Desarrollo asistido por IA", "Interfaces responsivas", "Soporte tras lanzar"]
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
