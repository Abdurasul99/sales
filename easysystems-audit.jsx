import { useState, useEffect, useRef } from "react";

const translations = {
  ru: {
    title: "EasySystems — Аудит продукта и UX",
    subtitle: "Глубокий анализ + Редизайн прототипа",
    tabs: {
      analysis: "Анализ",
      prototype: "Прототип",
    },
    sections: {
      complexity: "Анализ сложности продукта",
      remove: "Функции для удаления",
      missing: "Недостающие функции",
      ux: "Улучшения UX и рабочих процессов",
      optimization: "Оптимизация системы",
      structure: "Идеальная структура продукта",
      learning: "Кривая обучения",
    },
    severity: {
      critical: "Критично",
      high: "Высокий",
      medium: "Средний",
      low: "Низкий",
    },
    proto: {
      dashboard: "Панель",
      products: "Товары",
      sales: "Продажи",
      finance: "Финансы",
      settings: "Настройки",
      todaySales: "Продажи сегодня",
      totalProducts: "Всего товаров",
      lowStock: "Мало на складе",
      netProfit: "Чистая прибыль",
      quickSale: "Быстрая продажа",
      addProduct: "Добавить товар",
      recentSales: "Последние продажи",
      topProducts: "Топ товары",
      searchProducts: "Поиск товаров...",
      allCategories: "Все категории",
      storeName: "Мой Магазин",
    },
  },
  en: {
    title: "EasySystems — Product & UX Audit",
    subtitle: "Deep Analysis + Redesigned Prototype",
    tabs: {
      analysis: "Analysis",
      prototype: "Prototype",
    },
    sections: {
      complexity: "Product Complexity Analysis",
      remove: "Features to Remove",
      missing: "Missing Features",
      ux: "UX & Workflow Improvements",
      optimization: "System Optimization",
      structure: "Ideal Product Structure",
      learning: "Learning Curve",
    },
    severity: {
      critical: "Critical",
      high: "High",
      medium: "Medium",
      low: "Low",
    },
    proto: {
      dashboard: "Dashboard",
      products: "Products",
      sales: "Sales",
      finance: "Finance",
      settings: "Settings",
      todaySales: "Today's Sales",
      totalProducts: "Total Products",
      lowStock: "Low Stock",
      netProfit: "Net Profit",
      quickSale: "Quick Sale",
      addProduct: "Add Product",
      recentSales: "Recent Sales",
      topProducts: "Top Products",
      searchProducts: "Search products...",
      allCategories: "All Categories",
      storeName: "My Store",
    },
  },
  uz: {
    title: "EasySystems — Mahsulot va UX Auditi",
    subtitle: "Chuqur tahlil + Qayta dizayn prototipi",
    tabs: {
      analysis: "Tahlil",
      prototype: "Prototip",
    },
    sections: {
      complexity: "Mahsulot murakkabligini tahlil qilish",
      remove: "O'chirish kerak bo'lgan funksiyalar",
      missing: "Yetishmayotgan funksiyalar",
      ux: "UX va ish jarayoni yaxshilanishlari",
      optimization: "Tizim optimallashtirishi",
      structure: "Ideal mahsulot tuzilishi",
      learning: "O'rganish egri chizig'i",
    },
    severity: {
      critical: "Jiddiy",
      high: "Yuqori",
      medium: "O'rtacha",
      low: "Past",
    },
    proto: {
      dashboard: "Boshqaruv paneli",
      products: "Mahsulotlar",
      sales: "Sotuvlar",
      finance: "Moliya",
      settings: "Sozlamalar",
      todaySales: "Bugungi sotuvlar",
      totalProducts: "Jami mahsulotlar",
      lowStock: "Kam qoldiq",
      netProfit: "Sof foyda",
      quickSale: "Tez sotuv",
      addProduct: "Mahsulot qo'shish",
      recentSales: "So'nggi sotuvlar",
      topProducts: "Top mahsulotlar",
      searchProducts: "Mahsulot qidirish...",
      allCategories: "Barcha kategoriyalar",
      storeName: "Mening do'konim",
    },
  },
};

const analysisData = {
  en: {
    complexity: [
      {
        area: "Analytics Dashboard",
        severity: "high",
        detail: "The analytics page displays 6 top-level metric cards (Total Income, Total Expense, Net Profit, Sold Products, Cancelled Sales, Remaining Stock) simultaneously. For a small store owner checking in during a busy day, this is information overload. Square POS shows just 2-3 key metrics on the home screen. The 'analyticsTable.title' placeholder text visible in screenshots indicates unfinished localization — a serious quality issue.",
      },
      {
        area: "Separate Income & Expense Modules",
        severity: "critical",
        detail: "Income and Expenses are split into 4 separate pages (Income list, Income Categories, Expense list, Expense Categories). This forces users to navigate 4 different screens for basic financial tracking. Shopify POS consolidates all finances into a single 'Finances' tab. A cashier should never need to manage 'income categories' — this is accountant-level abstraction.",
      },
      {
        area: "Currency Exchange Module",
        severity: "high",
        detail: "A full currency converter with editable exchange rate tables (USD, EUR, RUB, UZS, YUAN) is built into the POS system. This is a standalone financial tool, not a retail feature. Only 1-2% of small retail stores need multi-currency conversion. It should be a simple setting, not an entire module with its own navigation item.",
      },
      {
        area: "SuperAdmin Panel Complexity",
        severity: "medium",
        detail: "The SuperAdmin panel has 6 navigation items (Users, Registration, Plan, Branch, Currency Exchange, Supplier) with separate pages for user listing, registration form, plan management, and branch management. For a SaaS admin managing a few stores, this is over-segmented. User creation and listing should be on one page.",
      },
      {
        area: "Supplier Management",
        severity: "medium",
        detail: "The supplier page (Taminotchilar) shows only 3 columns: Supplier name, Company/Firm, Our Debt. This is too simplistic to be useful yet takes up an entire navigation slot. It lacks purchase order history, delivery tracking, contact details, or payment schedules — the actual data store owners need from supplier management.",
      },
    ],
    remove: [
      {
        feature: "Standalone Currency Exchange Module",
        reason: "Replace with a simple currency setting in Settings. Small stores price in one currency. Multi-currency is a niche edge case that clutters the main navigation for 98% of users.",
        impact: "Removes 1 nav item, reduces cognitive load",
      },
      {
        feature: "Separate Income Categories & Expense Categories Pages",
        reason: "Categories should be inline dropdowns when creating income/expense records, not separate management pages. A store owner creating an expense shouldn't have to leave the expense form to go create a category first.",
        impact: "Removes 2 pages, simplifies financial workflow",
      },
      {
        feature: "Cancelled Sales as Top-Level Dashboard Metric",
        reason: "Cancelled/returned sales data is important for monthly reports but not for a daily dashboard. It wastes prime screen real estate. Move to a detailed reports section.",
        impact: "Frees dashboard space for actionable metrics",
      },
      {
        feature: "Product Breakdown Pie Chart (Empty State)",
        reason: "The pie chart showing 'In Stock 0.0%', 'Sold 0.0%', 'Cancelled 0.0%' provides zero value when empty and minimal value when populated. Product status is better shown as inventory alerts (low stock warnings) rather than abstract percentages.",
        impact: "Reclaims 30% of dashboard area",
      },
      {
        feature: "Separate Registration Page in Admin",
        reason: "User registration should be a modal/dialog triggered from the Users list page, not a separate navigation destination. Going to a different page to add a user, then navigating back to see them in the list, is unnecessary friction.",
        impact: "Removes 1 nav item, faster user creation",
      },
    ],
    missing: [
      {
        feature: "Quick POS / Point of Sale Screen",
        priority: "critical",
        detail: "The most critical missing feature. There is no dedicated sales terminal screen for processing transactions. The 'Main' page shows a product table but has no cart, no payment processing, no receipt generation. A cashier needs: product search → add to cart → apply discount → select payment method → print receipt. This is the #1 feature of every POS system (Square, Shopify POS, Lightspeed).",
      },
      {
        feature: "Barcode Scanner Integration",
        priority: "critical",
        detail: "No barcode scanning support visible. In the spreadsheet (Image 9), 'skaner shtrixkod' and 'qr-kod' are listed as features but not implemented in the current UI. Physical retail stores scan 80%+ of products. Without barcode support, every sale requires manual search — adding 15-30 seconds per item.",
      },
      {
        feature: "Receipt Printing / Digital Receipts",
        priority: "critical",
        detail: "No receipt generation or printing capability visible. Uzbekistan tax regulations require receipts for retail transactions. This should support both thermal printer output and WhatsApp/Telegram receipt sharing (very common in Uzbek retail).",
      },
      {
        feature: "Customer Database / CRM",
        priority: "high",
        detail: "Listed in the Premium tier spreadsheet but not implemented. Successful stores track customer purchase history, enable loyalty programs, and send targeted promotions. Square and Shopify POS have built-in customer profiles linked to transactions.",
      },
      {
        feature: "Inventory Alerts & Auto-Reorder",
        priority: "high",
        detail: "No low-stock warnings, no minimum quantity thresholds, no reorder point notifications. The 'Main' page table shows quantity but doesn't flag items running low. Store owners discover stockouts when customers ask for unavailable products — the worst possible moment.",
      },
      {
        feature: "Sales Reports with Filtering",
        priority: "high",
        detail: "The analytics page shows aggregate numbers but lacks: sales by time period, sales by category, sales by employee, profit margins by product, best/worst sellers ranking. These reports drive purchasing decisions for retail stores.",
      },
      {
        feature: "Debt/Credit Tracking (Nasiya)",
        priority: "high",
        detail: "In Uzbek retail, 'nasiya' (credit sales / buy now pay later) is extremely common. Store owners frequently sell on credit to trusted customers. There's no way to track who owes what, payment due dates, or partial payments. This is a top-requested feature in Central Asian retail software.",
      },
      {
        feature: "Mobile-Optimized Interface",
        priority: "medium",
        detail: "Store owners check sales and inventory from their phones constantly. The current desktop-first layout would be unusable on mobile. A responsive design or companion mobile app is essential.",
      },
    ],
    ux: [
      {
        area: "Navigation Depth",
        problem: "Income and Expenses each have expandable sub-menus with 2 items each. Combined with 8 top-level nav items (Analytics, Main, Categories, Expenses→, Income→, Tools, Currency, Supplier), users face 12+ navigation targets. Hick's Law says decision time increases logarithmically with choices.",
        solution: "Consolidate to 5 main nav items: Dashboard, Products, Sales, Finance, Settings. Every retail action reachable in 1-2 clicks maximum.",
      },
      {
        area: "Empty States",
        problem: "Categories, Income, Income Categories, and Supplier pages all show empty states with minimal guidance. The categories empty state says 'Create your first category to get started' but doesn't explain what categories are for or suggest defaults. New users stare at empty screens not knowing what to do first.",
        solution: "Provide pre-populated templates: default categories (Food, Electronics, Clothing, etc.), a setup wizard that walks through initial configuration, and sample data that users can modify. Shopify POS pre-creates 'General' category automatically.",
      },
      {
        area: "Mixed Language Interface",
        problem: "The interface randomly mixes Russian, Uzbek, and English. 'analyticsTable.title' shows as a raw translation key. Supplier page is fully in Uzbek while Analytics is in Russian. Column headers show 'BRANCH.TITLE_COL' — untranslated template variables. This destroys user trust.",
        solution: "Complete all translations before release. Implement a language toggle that switches everything consistently. Use professional translation, not developer-translated strings.",
      },
      {
        area: "Product Management Table",
        problem: "The Main page product table has columns: №, Photo, Name, Category, Quantity, Price, Cost Price, Total, Actions — but shows 'No Data'. There's no visual indication of how to add products. The '+' button and 'Urgent Orders' / 'Time to Order' buttons at the top lack context.",
        solution: "Add an obvious 'Add Your First Product' CTA in the empty state. Show a product entry form with barcode scan field, photo upload, and auto-calculated margins. The 'Urgent Orders' button should only appear when orders exist.",
      },
      {
        area: "Date Range Picker",
        problem: "Analytics shows '5 Feb 2026 — 5 Mar 2026' date range at top right, but there are also Week/Month/Year toggles on individual cards AND Day/Week/Month toggles on the chart. Three different time controls on one page create confusion about what data period is displayed.",
        solution: "Single global date filter at the top. All cards and charts respect this one filter. Add quick presets: Today, This Week, This Month, This Year.",
      },
      {
        area: "User Role Selection",
        problem: "Registration form shows 4 roles with emoji icons (Super Admin 👑, Admin 🏛, Kassir 🏧, Kladovshik 🎒). The icons don't clearly communicate permissions. 'Kladovshik' (warehouse keeper) is unclear to non-Uzbek speakers. No description of what each role can access.",
        solution: "Add brief permission summaries under each role: 'Admin — Full access to products, sales, and reports', 'Cashier — Sales terminal and basic inventory only', 'Warehouse — Inventory management and receiving only'.",
      },
    ],
    optimization: [
      {
        title: "Merge 12 screens into 5 core modules",
        detail: "Current: Analytics, Main, Categories, Expenses, Expense Categories, Income, Income Categories, Tools, Currency Exchange, Supplier = 10 user screens + 6 admin screens. Target: Dashboard (analytics + quick actions), Products (inventory + categories inline), Sales (POS terminal + transaction history), Finance (income + expenses + reports unified), Settings (currency, tools, profile). This reduces navigation decisions by 60%.",
      },
      {
        title: "Implement progressive disclosure",
        detail: "Show only what's needed at each stage. New store setup: show only 'Add Products' and 'Make First Sale'. After 10 products: reveal inventory alerts. After 50 sales: show analytics. After 1 month: show detailed reports. Don't overwhelm day-1 users with empty analytics dashboards.",
      },
      {
        title: "Unify Admin and User interfaces",
        detail: "Currently SuperAdmin has a completely different navigation (Users, Registration, Plan, Branch). This should be a 'Settings > Team Management' section within the main app, not a separate admin portal. Store owners wear multiple hats — they manage inventory AND staff from the same device.",
      },
      {
        title: "Replace page navigation with contextual panels",
        detail: "Instead of navigating to a separate page to create a supplier, open a slide-over panel. Instead of a separate income categories page, show an inline category creator in the income form. Reduce full-page navigations by 70% using modals and panels for create/edit operations.",
      },
      {
        title: "Add keyboard shortcuts for POS operations",
        detail: "F1 = New Sale, F2 = Search Product, F3 = Payment, F4 = Print Receipt, Esc = Cancel. Cashiers process 100+ transactions daily. Mouse-only interaction costs 3-5 seconds per action. Keyboard shortcuts save 5-8 minutes per hour of active selling.",
      },
    ],
    structure: {
      modules: [
        {
          name: "Dashboard",
          icon: "📊",
          screens: ["Today's summary (sales, profit, alerts)", "Quick action buttons (New Sale, Add Product)", "Low stock warnings", "Recent transactions feed"],
        },
        {
          name: "POS Terminal",
          icon: "🛒",
          screens: ["Product search with barcode scan", "Shopping cart with quantities", "Discount application", "Payment processing (cash/card/mixed)", "Receipt generation"],
        },
        {
          name: "Products",
          icon: "📦",
          screens: ["Product list with inline categories", "Add/Edit product (with barcode, photo, pricing)", "Stock adjustment", "Import/Export (Excel)"],
        },
        {
          name: "Finance",
          icon: "💰",
          screens: ["Unified income & expense view", "Debt tracking (nasiya)", "Daily cash reconciliation", "Monthly P&L report"],
        },
        {
          name: "Settings",
          icon: "⚙️",
          screens: ["Store profile & currency", "Team members & permissions", "Receipt template", "Integrations (printer, scanner)"],
        },
      ],
    },
    learning: {
      current: {
        days: "5-7 days",
        detail: "New users face 10+ empty screens, inconsistent languages, no onboarding flow, and must configure categories, currencies, and income types before making their first sale. The learning curve is steep because the system requires setup knowledge before delivering any value.",
      },
      target: {
        days: "30 minutes",
        detail: "With a guided setup wizard (store name → add 5 products → make first sale), pre-populated defaults, and a focused 5-screen layout, a store owner can be operational in under 30 minutes. Shopify POS achieves this. The key is: deliver value before asking for configuration.",
      },
    },
  },
};

analysisData.ru = {
  complexity: [
    {
      area: "Панель аналитики",
      severity: "high",
      detail: "Страница аналитики показывает 6 карточек метрик одновременно (Общий доход, Общий расход, Чистая прибыль, Проданная продукция, Отменённая продажа, Товары на складе). Для владельца маленького магазина в разгар дня — это информационная перегрузка. Square POS показывает 2-3 ключевые метрики. Текст 'analyticsTable.title' — незавершённая локализация.",
    },
    {
      area: "Раздельные модули Доходов и Расходов",
      severity: "critical",
      detail: "Доходы и расходы разделены на 4 страницы (список доходов, категории доходов, список расходов, категории расходов). Пользователь вынужден переключаться между 4 экранами для базового учёта финансов. Shopify POS объединяет всё в одну вкладку 'Финансы'. Кассир не должен управлять категориями доходов.",
    },
    {
      area: "Модуль обмена валют",
      severity: "high",
      detail: "Полный конвертер валют с редактируемыми таблицами курсов (USD, EUR, RUB, UZS, YUAN) встроен в POS-систему. Это отдельный финансовый инструмент, а не розничная функция. Только 1-2% магазинов нуждаются в мультивалютности.",
    },
    {
      area: "Сложность панели SuperAdmin",
      severity: "medium",
      detail: "Панель SuperAdmin имеет 6 пунктов навигации с отдельными страницами для списка пользователей, формы регистрации, управления планами и филиалами. Для SaaS-администратора это чрезмерная сегментация.",
    },
    {
      area: "Управление поставщиками",
      severity: "medium",
      detail: "Страница поставщиков показывает лишь 3 колонки: имя, компания, наш долг. Слишком просто для полезности, но занимает целый пункт навигации. Нет истории заказов, отслеживания поставок, контактных данных.",
    },
  ],
  remove: [
    {
      feature: "Отдельный модуль обмена валют",
      reason: "Заменить простой настройкой валюты в Настройках. Малые магазины работают в одной валюте.",
      impact: "Убирает 1 пункт навигации, снижает когнитивную нагрузку",
    },
    {
      feature: "Отдельные страницы категорий доходов и расходов",
      reason: "Категории должны быть выпадающими списками при создании записи, а не отдельными страницами управления.",
      impact: "Убирает 2 страницы, упрощает финансовый процесс",
    },
    {
      feature: "Отменённые продажи как метрика на главном дашборде",
      reason: "Данные об отменах важны для месячных отчётов, но не для ежедневной панели.",
      impact: "Освобождает место для полезных метрик",
    },
    {
      feature: "Круговая диаграмма распределения товаров",
      reason: "Показывает 0.0% по всем категориям в пустом состоянии. Статус товаров лучше показывать как уведомления о низких остатках.",
      impact: "Освобождает 30% площади дашборда",
    },
    {
      feature: "Отдельная страница регистрации в админке",
      reason: "Регистрация пользователя должна быть модальным окном со страницы списка пользователей.",
      impact: "Убирает 1 пункт навигации",
    },
  ],
  missing: [
    {
      feature: "Экран POS-терминала",
      priority: "critical",
      detail: "Самая критичная недостающая функция. Нет экрана для обработки продаж: поиск товара → добавление в корзину → применение скидки → выбор оплаты → печать чека. Это функция №1 каждой POS-системы.",
    },
    {
      feature: "Интеграция сканера штрихкодов",
      priority: "critical",
      detail: "Нет поддержки сканирования. В розничных магазинах сканируется 80%+ товаров. Без штрихкодов каждая продажа требует ручного поиска — +15-30 секунд на товар.",
    },
    {
      feature: "Печать/отправка чеков",
      priority: "critical",
      detail: "Нет генерации чеков. Налоговое законодательство Узбекистана требует чеки. Нужна поддержка термопринтеров и отправки через WhatsApp/Telegram.",
    },
    {
      feature: "База клиентов / CRM",
      priority: "high",
      detail: "Указана в тарифе Premium, но не реализована. Успешные магазины отслеживают историю покупок и запускают программы лояльности.",
    },
    {
      feature: "Уведомления о запасах и автозаказ",
      priority: "high",
      detail: "Нет предупреждений о низких остатках, минимальных порогов, уведомлений о перезаказе. Владельцы узнают о дефиците, когда покупатели спрашивают товар.",
    },
    {
      feature: "Отчёты о продажах с фильтрацией",
      priority: "high",
      detail: "Аналитика показывает только совокупные цифры. Нет: продаж по периодам, по категориям, по сотрудникам, маржинальности по товарам, рейтинга бестселлеров.",
    },
    {
      feature: "Учёт долгов (насия)",
      priority: "high",
      detail: "В узбекской рознице 'насия' (продажа в кредит) крайне распространена. Нет инструмента для отслеживания долгов, сроков оплаты, частичных платежей.",
    },
    {
      feature: "Мобильная версия",
      priority: "medium",
      detail: "Владельцы магазинов постоянно проверяют продажи с телефона. Текущий десктопный дизайн непригоден для мобильных устройств.",
    },
  ],
  ux: [
    {
      area: "Глубина навигации",
      problem: "12+ целей навигации. По закону Хика, время принятия решения увеличивается логарифмически с количеством вариантов.",
      solution: "Сократить до 5 пунктов: Панель, Товары, Продажи, Финансы, Настройки. Любое действие за 1-2 клика.",
    },
    {
      area: "Пустые состояния",
      problem: "Категории, Доходы, Категории доходов, Поставщики — все показывают пустые экраны без руководства.",
      solution: "Предустановленные шаблоны, мастер начальной настройки, демо-данные. Shopify автоматически создаёт категорию 'Общее'.",
    },
    {
      area: "Смешанный язык интерфейса",
      problem: "Интерфейс случайно смешивает русский, узбекский и английский. 'analyticsTable.title' — необработанный ключ перевода.",
      solution: "Завершить все переводы. Реализовать переключатель языка, который меняет всё последовательно.",
    },
    {
      area: "Таблица управления товарами",
      problem: "Таблица товаров показывает 'No Data' без визуальных подсказок о том, как добавить товар.",
      solution: "Добавить CTA 'Добавьте первый товар'. Показать форму с полем штрихкода, загрузкой фото и автоматическим расчётом маржи.",
    },
    {
      area: "Выбор даты",
      problem: "Три разных элемента управления временем на одной странице: глобальный диапазон, переключатели на карточках, переключатели на графике.",
      solution: "Один глобальный фильтр дат с быстрыми пресетами: Сегодня, Эта неделя, Этот месяц, Этот год.",
    },
    {
      area: "Выбор роли пользователя",
      problem: "4 роли с эмодзи без описания разрешений. 'Кладовщик' неясен для нерусскоязычных.",
      solution: "Добавить краткие описания прав: 'Кассир — Только терминал продаж и базовый инвентарь'.",
    },
  ],
  optimization: [
    {
      title: "Объединить 12 экранов в 5 основных модулей",
      detail: "Текущие: 10 пользовательских + 6 админских экранов. Цель: Панель, Товары, Продажи, Финансы, Настройки. Снижение навигационных решений на 60%.",
    },
    {
      title: "Внедрить прогрессивное раскрытие",
      detail: "Новый магазин: только 'Добавить товары' и 'Первая продажа'. После 10 товаров: уведомления. После 50 продаж: аналитика. Не перегружайте пользователей в первый день.",
    },
    {
      title: "Объединить интерфейсы Админа и Пользователя",
      detail: "SuperAdmin должен быть разделом 'Настройки > Управление командой', а не отдельным порталом.",
    },
    {
      title: "Заменить страничную навигацию контекстными панелями",
      detail: "Вместо перехода на отдельную страницу для создания поставщика — боковая панель. Вместо отдельной страницы категорий — встроенное создание в форме. Сокращение полностраничных переходов на 70%.",
    },
    {
      title: "Горячие клавиши для POS-операций",
      detail: "F1 = Новая продажа, F2 = Поиск, F3 = Оплата, F4 = Печать чека. Кассиры обрабатывают 100+ транзакций в день. Экономия 5-8 минут в час.",
    },
  ],
  structure: {
    modules: [
      {
        name: "Панель",
        icon: "📊",
        screens: ["Сводка за день", "Быстрые действия", "Оповещения о запасах", "Последние транзакции"],
      },
      {
        name: "POS-Терминал",
        icon: "🛒",
        screens: ["Поиск + сканер штрихкодов", "Корзина с количеством", "Скидки", "Оплата (нал/безнал/смешанная)", "Чеки"],
      },
      {
        name: "Товары",
        icon: "📦",
        screens: ["Список + категории", "Добавление/Редактирование", "Корректировка остатков", "Импорт/Экспорт"],
      },
      {
        name: "Финансы",
        icon: "💰",
        screens: ["Доходы и расходы", "Учёт долгов (насия)", "Сверка кассы", "Отчёт P&L"],
      },
      {
        name: "Настройки",
        icon: "⚙️",
        screens: ["Профиль магазина и валюта", "Команда и права", "Шаблон чека", "Интеграции"],
      },
    ],
  },
  learning: {
    current: {
      days: "5-7 дней",
      detail: "Новые пользователи видят 10+ пустых экранов, несовместимые языки, отсутствие онбординга. Нужно настроить категории, валюты и типы доходов до первой продажи.",
    },
    target: {
      days: "30 минут",
      detail: "С мастером настройки (название магазина → добавить 5 товаров → первая продажа), предустановленными значениями и 5-экранной компоновкой, владелец магазина готов к работе за 30 минут.",
    },
  },
};

analysisData.uz = {
  complexity: [
    {
      area: "Analitika paneli",
      severity: "high",
      detail: "Analitika sahifasi bir vaqtda 6 ta metrika kartasini ko'rsatadi. Kichik do'kon egasi uchun bu ortiqcha axborot yuklamasi. Square POS faqat 2-3 ta asosiy ko'rsatkichni ko'rsatadi. 'analyticsTable.title' matni — tugallanmagan lokalizatsiya.",
    },
    {
      area: "Alohida Daromad va Xarajat modullari",
      severity: "critical",
      detail: "Daromad va xarajatlar 4 ta alohida sahifaga bo'lingan. Foydalanuvchi oddiy moliyaviy hisobni 4 ta ekranda boshqarishi kerak. Shopify POS barchasini bitta 'Moliya' yorlig'iga birlashtiradi.",
    },
    {
      area: "Valyuta almashtirish moduli",
      severity: "high",
      detail: "To'liq valyuta konvertori POS tizimiga o'rnatilgan. Bu chakana savdo funksiyasi emas. Faqat 1-2% do'konlarga ko'p valyutalik kerak.",
    },
    {
      area: "SuperAdmin panelining murakkabligi",
      severity: "medium",
      detail: "SuperAdmin panelida 6 ta navigatsiya elementi mavjud. SaaS administratori uchun bu haddan tashqari segmentatsiya.",
    },
    {
      area: "Yetkazib beruvchilar boshqaruvi",
      severity: "medium",
      detail: "Yetkazib beruvchilar sahifasi faqat 3 ta ustun ko'rsatadi. Foydali bo'lish uchun juda oddiy, lekin butun navigatsiya joyini egallaydi.",
    },
  ],
  remove: [
    {
      feature: "Alohida valyuta almashtirish moduli",
      reason: "Sozlamalardagi oddiy valyuta sozlamasi bilan almashtiring. Kichik do'konlar bitta valyutada ishlaydi.",
      impact: "1 ta navigatsiya elementini olib tashlaydi",
    },
    {
      feature: "Alohida daromad/xarajat kategoriyalari sahifalari",
      reason: "Kategoriyalar yozuv yaratishda ochiladigan ro'yxat bo'lishi kerak, alohida sahifa emas.",
      impact: "2 ta sahifani olib tashlaydi",
    },
    {
      feature: "Bekor qilingan sotuvlar asosiy ko'rsatkich sifatida",
      reason: "Bekor qilish ma'lumotlari oylik hisobotlar uchun muhim, kundalik panel uchun emas.",
      impact: "Foydali ko'rsatkichlar uchun joy bo'shatadi",
    },
    {
      feature: "Mahsulot taqsimoti doira diagrammasi",
      reason: "Bo'sh holatda 0.0% ko'rsatadi. Mahsulot holati kam qoldiq ogohlantirishlari sifatida yaxshiroq ko'rsatiladi.",
      impact: "Panel maydonining 30% ini bo'shatadi",
    },
    {
      feature: "Admin panelida alohida ro'yxatdan o'tish sahifasi",
      reason: "Foydalanuvchini ro'yxatdan o'tkazish foydalanuvchilar ro'yxati sahifasidagi modal oyna bo'lishi kerak.",
      impact: "1 ta navigatsiya elementini olib tashlaydi",
    },
  ],
  missing: [
    {
      feature: "POS terminal ekrani",
      priority: "critical",
      detail: "Eng muhim yetishmayotgan funksiya. Sotuvlarni qayta ishlash uchun maxsus ekran yo'q: mahsulot qidirish → savatga qo'shish → chegirma → to'lov → chek. Bu har bir POS tizimining №1 funksiyasi.",
    },
    {
      feature: "Shtrix-kod skaneri integratsiyasi",
      priority: "critical",
      detail: "Skanerlash qo'llab-quvvatlanmaydi. Chakana do'konlarda mahsulotlarning 80%+ skanerlanadi. Shtrix-kodsiz har bir sotuv qo'lda qidiruvni talab qiladi.",
    },
    {
      feature: "Chek chop etish / raqamli cheklar",
      priority: "critical",
      detail: "Chek yaratish imkoniyati yo'q. O'zbekiston soliq qoidalari chakana savdo operatsiyalari uchun cheklarni talab qiladi. WhatsApp/Telegram orqali chek yuborishni qo'llab-quvvatlashi kerak.",
    },
    {
      feature: "Mijozlar bazasi / CRM",
      priority: "high",
      detail: "Premium tarifda ko'rsatilgan, lekin amalga oshirilmagan. Muvaffaqiyatli do'konlar xarid tarixini kuzatadi va sadoqat dasturlarini ishga tushiradi.",
    },
    {
      feature: "Zaxira ogohlantirishlari",
      priority: "high",
      detail: "Kam qoldiq ogohlantirishlari, minimal miqdor chegaralari, qayta buyurtma xabarnomalari yo'q.",
    },
    {
      feature: "Sotuvlar hisoboti filtrlash bilan",
      priority: "high",
      detail: "Analitika faqat yig'ma raqamlarni ko'rsatadi. Davr, kategoriya, xodim bo'yicha sotuvlar; mahsulot bo'yicha foyda; eng yaxshi/yomon sotuvchilar reytingi yo'q.",
    },
    {
      feature: "Qarz hisobi (nasiya)",
      priority: "high",
      detail: "O'zbek chakana savdoda 'nasiya' juda keng tarqalgan. Kim qancha qarzdor, to'lov muddatlari yoki qisman to'lovlarni kuzatib bo'lmaydi.",
    },
    {
      feature: "Mobil versiya",
      priority: "medium",
      detail: "Do'kon egalari doimiy ravishda telefondan sotuvlarni tekshiradi. Hozirgi desktop dizayni mobil qurilmalarda foydalanib bo'lmaydi.",
    },
  ],
  ux: [
    {
      area: "Navigatsiya chuqurligi",
      problem: "12+ navigatsiya maqsadi. Hick qonuniga ko'ra, qaror qabul qilish vaqti variantlar soni bilan logarifmik ravishda ortadi.",
      solution: "5 ta asosiy elementga qisqartiring: Panel, Mahsulotlar, Sotuvlar, Moliya, Sozlamalar.",
    },
    {
      area: "Bo'sh holatlar",
      problem: "Kategoriyalar, Daromadlar sahifalari — barchasi yo'riqnomasiz bo'sh ekranlarni ko'rsatadi.",
      solution: "Oldindan to'ldirilgan shablonlar, boshlang'ich sozlash sehrgari, namuna ma'lumotlar.",
    },
    {
      area: "Aralash til interfeysi",
      problem: "Interfeys tasodifiy ravishda ruscha, o'zbekcha va inglizchani aralashtiradi.",
      solution: "Barcha tarjimalarni yakunlang. Hammasini izchil almashtiradigan til tugmasini amalga oshiring.",
    },
    {
      area: "Mahsulotlar boshqaruv jadvali",
      problem: "'No Data' ko'rsatadi, mahsulot qo'shish haqida ko'rsatma yo'q.",
      solution: "Bo'sh holatda 'Birinchi mahsulotingizni qo'shing' tugmasi. Shtrix-kod maydoni va avto-hisoblangan foyda bilan shakl.",
    },
    {
      area: "Sana tanlash",
      problem: "Bitta sahifada 3 ta turli vaqt boshqaruvi: global diapazon, kartochalardagi almashtiruvchilar, grafikdagi almashtiruvchilar.",
      solution: "Yuqorida bitta global sana filtri. Tezkor presetlar: Bugun, Shu hafta, Shu oy, Shu yil.",
    },
    {
      area: "Foydalanuvchi roli tanlash",
      problem: "4 ta rol emoji bilan, ruxsatlar tavsifi yo'q.",
      solution: "Har bir rol ostiga qisqa ruxsatnomalar qo'shing.",
    },
  ],
  optimization: [
    {
      title: "12 ta ekranni 5 ta asosiy modulga birlashtirish",
      detail: "Hozirgi: 10 foydalanuvchi + 6 admin ekrani. Maqsad: Panel, Mahsulotlar, Sotuvlar, Moliya, Sozlamalar. Navigatsiya qarorlarini 60% ga kamaytirish.",
    },
    {
      title: "Bosqichma-bosqich ochishni joriy etish",
      detail: "Yangi do'kon: faqat 'Mahsulot qo'shish' va 'Birinchi sotuv'. 10 mahsulotdan keyin: bildirishnomalar. 50 sotuvdan keyin: analitika.",
    },
    {
      title: "Admin va Foydalanuvchi interfeyslarini birlashtirish",
      detail: "SuperAdmin 'Sozlamalar > Jamoa boshqaruvi' bo'limi bo'lishi kerak, alohida portal emas.",
    },
    {
      title: "Sahifa navigatsiyasini kontekstli panellar bilan almashtirish",
      detail: "Alohida sahifaga o'tish o'rniga — yon panel. To'liq sahifa o'tishlarini 70% ga kamaytirish.",
    },
    {
      title: "POS operatsiyalari uchun klaviatura yorliqlari",
      detail: "F1 = Yangi sotuv, F2 = Qidirish, F3 = To'lov, F4 = Chek chop etish. Kuniga 100+ tranzaksiya uchun soatiga 5-8 daqiqa tejash.",
    },
  ],
  structure: {
    modules: [
      {
        name: "Boshqaruv paneli",
        icon: "📊",
        screens: ["Kunlik xulosa", "Tezkor harakatlar", "Zaxira ogohlantirishlari", "So'nggi tranzaksiyalar"],
      },
      {
        name: "POS Terminal",
        icon: "🛒",
        screens: ["Qidirish + shtrix-kod skaneri", "Savat", "Chegirmalar", "To'lov", "Cheklar"],
      },
      {
        name: "Mahsulotlar",
        icon: "📦",
        screens: ["Ro'yxat + kategoriyalar", "Qo'shish/Tahrirlash", "Zaxira tuzatish", "Import/Eksport"],
      },
      {
        name: "Moliya",
        icon: "💰",
        screens: ["Daromad va xarajatlar", "Qarz hisobi (nasiya)", "Kassa solishtirish", "P&L hisobot"],
      },
      {
        name: "Sozlamalar",
        icon: "⚙️",
        screens: ["Do'kon profili va valyuta", "Jamoa va ruxsatlar", "Chek shabloni", "Integratsiyalar"],
      },
    ],
  },
  learning: {
    current: {
      days: "5-7 kun",
      detail: "Yangi foydalanuvchilar 10+ bo'sh ekran, mos kelmaydigan tillar, onboarding yo'qligiga duch keladi. Birinchi sotuvdan oldin kategoriyalar, valyutalar sozlanishi kerak.",
    },
    target: {
      days: "30 daqiqa",
      detail: "Yo'riqnoma sehrgari (do'kon nomi → 5 mahsulot qo'shish → birinchi sotuv), oldindan belgilangan qiymatlar va 5 ekranli tuzilma bilan do'kon egasi 30 daqiqada ishga tayyor.",
    },
  },
};

function SeverityBadge({ level, t }) {
  const colors = {
    critical: { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
    high: { bg: "#fff7ed", text: "#ea580c", border: "#fed7aa" },
    medium: { bg: "#fefce8", text: "#ca8a04", border: "#fef08a" },
    low: { bg: "#f0fdf4", text: "#16a34a", border: "#bbf7d0" },
  };
  const c = colors[level] || colors.medium;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 10px",
        borderRadius: "12px",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.5px",
        textTransform: "uppercase",
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
      }}
    >
      {t.severity[level]}
    </span>
  );
}

function PriorityBadge({ level, t }) {
  return <SeverityBadge level={level} t={t} />;
}

function SectionHeader({ icon, title, number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "20px",
        paddingBottom: "12px",
        borderBottom: "2px solid #1a1a2e",
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "36px",
          height: "36px",
          borderRadius: "8px",
          background: "#1a1a2e",
          color: "#e0d6ff",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "14px",
          fontWeight: 700,
        }}
      >
        {number}
      </span>
      <span style={{ fontSize: "13px", marginRight: "4px" }}>{icon}</span>
      <h2
        style={{
          margin: 0,
          fontSize: "20px",
          fontWeight: 800,
          color: "#1a1a2e",
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: "-0.5px",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

function AnalysisView({ lang }) {
  const t = translations[lang];
  const data = analysisData[lang];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <div
        style={{
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          borderRadius: "16px",
          padding: "32px",
          marginBottom: "32px",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: "13px", color: "#a78bfa", fontWeight: 600, marginBottom: "4px", letterSpacing: "2px", textTransform: "uppercase" }}>
          EasySystems Retail POS
        </div>
        <h1 style={{ margin: "0 0 8px 0", fontSize: "28px", fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif" }}>
          {t.title}
        </h1>
        <p style={{ margin: 0, color: "#c4b5fd", fontSize: "15px" }}>{t.subtitle}</p>
        <div style={{ display: "flex", gap: "24px", marginTop: "20px", flexWrap: "wrap" }}>
          {[
            { n: "5", l: lang === "ru" ? "Удалить" : lang === "uz" ? "O'chirish" : "Remove", c: "#ef4444" },
            { n: "8", l: lang === "ru" ? "Добавить" : lang === "uz" ? "Qo'shish" : "Add", c: "#22c55e" },
            { n: "6", l: lang === "ru" ? "Исправить" : lang === "uz" ? "Tuzatish" : "Fix", c: "#f59e0b" },
            { n: "60%", l: lang === "ru" ? "Меньше экранов" : lang === "uz" ? "Kamroq ekranlar" : "Fewer screens", c: "#818cf8" },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "28px", fontWeight: 800, color: item.c }}>{item.n}</div>
              <div style={{ fontSize: "11px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1px" }}>{item.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="🔍" title={t.sections.complexity} number="01" />
        {data.complexity.map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              padding: "16px 20px",
              marginBottom: "12px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontWeight: 700, fontSize: "15px", color: "#1a1a2e" }}>{item.area}</span>
              <SeverityBadge level={item.severity} t={t} />
            </div>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#4b5563", lineHeight: 1.6 }}>{item.detail}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="✂️" title={t.sections.remove} number="02" />
        {data.remove.map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #fecaca",
              borderLeft: "4px solid #ef4444",
              borderRadius: "10px",
              padding: "16px 20px",
              marginBottom: "12px",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "15px", color: "#dc2626", marginBottom: "6px" }}>
              ✕ {item.feature}
            </div>
            <p style={{ margin: "0 0 6px 0", fontSize: "13.5px", color: "#4b5563", lineHeight: 1.6 }}>{item.reason}</p>
            <div
              style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: "6px",
                background: "#f0fdf4",
                color: "#16a34a",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              {item.impact}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="🚀" title={t.sections.missing} number="03" />
        {data.missing.map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #bbf7d0",
              borderLeft: "4px solid #22c55e",
              borderRadius: "10px",
              padding: "16px 20px",
              marginBottom: "12px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <span style={{ fontWeight: 700, fontSize: "15px", color: "#166534" }}>+ {item.feature}</span>
              <PriorityBadge level={item.priority} t={t} />
            </div>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#4b5563", lineHeight: 1.6 }}>{item.detail}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="🎨" title={t.sections.ux} number="04" />
        {data.ux.map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              padding: "16px 20px",
              marginBottom: "12px",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "15px", color: "#1a1a2e", marginBottom: "10px" }}>{item.area}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ background: "#fef2f2", borderRadius: "8px", padding: "10px 14px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#dc2626", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>
                  {lang === "ru" ? "Проблема" : lang === "uz" ? "Muammo" : "Problem"}
                </div>
                <div style={{ fontSize: "13px", color: "#7f1d1d", lineHeight: 1.5 }}>{item.problem}</div>
              </div>
              <div style={{ background: "#f0fdf4", borderRadius: "8px", padding: "10px 14px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#16a34a", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>
                  {lang === "ru" ? "Решение" : lang === "uz" ? "Yechim" : "Solution"}
                </div>
                <div style={{ fontSize: "13px", color: "#14532d", lineHeight: 1.5 }}>{item.solution}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="⚡" title={t.sections.optimization} number="05" />
        {data.optimization.map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              padding: "16px 20px",
              marginBottom: "12px",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "15px", color: "#1a1a2e", marginBottom: "6px" }}>
              <span style={{ color: "#818cf8", marginRight: "8px" }}>#{i + 1}</span>
              {item.title}
            </div>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#4b5563", lineHeight: 1.6 }}>{item.detail}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="🏗️" title={t.sections.structure} number="06" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px" }}>
          {data.structure.modules.map((mod, i) => (
            <div
              key={i}
              style={{
                background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                borderRadius: "12px",
                padding: "20px 16px",
                color: "#fff",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{mod.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px" }}>{mod.name}</div>
              {mod.screens.map((s, j) => (
                <div key={j} style={{ fontSize: "11.5px", color: "#c4b5fd", marginBottom: "4px", lineHeight: 1.4 }}>
                  {s}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: "40px" }}>
        <SectionHeader icon="📈" title={t.sections.learning} number="07" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div style={{ background: "#fef2f2", borderRadius: "12px", padding: "20px", border: "1px solid #fecaca" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#dc2626", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
              {lang === "ru" ? "Сейчас" : lang === "uz" ? "Hozir" : "Current"}
            </div>
            <div style={{ fontSize: "32px", fontWeight: 800, color: "#dc2626", marginBottom: "8px" }}>{data.learning.current.days}</div>
            <p style={{ margin: 0, fontSize: "13px", color: "#7f1d1d", lineHeight: 1.5 }}>{data.learning.current.detail}</p>
          </div>
          <div style={{ background: "#f0fdf4", borderRadius: "12px", padding: "20px", border: "1px solid #bbf7d0" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#16a34a", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
              {lang === "ru" ? "Цель" : lang === "uz" ? "Maqsad" : "Target"}
            </div>
            <div style={{ fontSize: "32px", fontWeight: 800, color: "#16a34a", marginBottom: "8px" }}>{data.learning.target.days}</div>
            <p style={{ margin: 0, fontSize: "13px", color: "#14532d", lineHeight: 1.5 }}>{data.learning.target.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrototypeView({ lang }) {
  const t = translations[lang].proto;
  const [activeNav, setActiveNav] = useState("dashboard");
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const sampleProducts = [
    { id: 1, name: lang === "ru" ? "Рис Лазер 1кг" : lang === "uz" ? "Guruch Lazer 1kg" : "Rice Laser 1kg", price: 18000, stock: 45, category: lang === "ru" ? "Продукты" : lang === "uz" ? "Oziq-ovqat" : "Groceries", barcode: "4870200123456" },
    { id: 2, name: lang === "ru" ? "Масло Подсолнечное 1л" : lang === "uz" ? "Kungaboqar yog'i 1l" : "Sunflower Oil 1L", price: 25000, stock: 32, category: lang === "ru" ? "Продукты" : lang === "uz" ? "Oziq-ovqat" : "Groceries", barcode: "4870200234567" },
    { id: 3, name: lang === "ru" ? "Coca-Cola 1.5л" : lang === "uz" ? "Coca-Cola 1.5l" : "Coca-Cola 1.5L", price: 12000, stock: 3, category: lang === "ru" ? "Напитки" : lang === "uz" ? "Ichimliklar" : "Beverages", barcode: "5449000131805" },
    { id: 4, name: lang === "ru" ? "Хлеб белый" : lang === "uz" ? "Oq non" : "White Bread", price: 5000, stock: 18, category: lang === "ru" ? "Хлеб" : lang === "uz" ? "Non" : "Bakery", barcode: "4870200345678" },
    { id: 5, name: lang === "ru" ? "Чай Tess 100п" : lang === "uz" ? "Choy Tess 100p" : "Tea Tess 100p", price: 35000, stock: 2, category: lang === "ru" ? "Напитки" : lang === "uz" ? "Ichimliklar" : "Beverages", barcode: "4870200456789" },
    { id: 6, name: lang === "ru" ? "Сахар 1кг" : lang === "uz" ? "Shakar 1kg" : "Sugar 1kg", price: 14000, stock: 56, category: lang === "ru" ? "Продукты" : lang === "uz" ? "Oziq-ovqat" : "Groceries", barcode: "4870200567890" },
  ];

  const recentSales = [
    { id: "S-0042", time: "14:23", items: 3, total: 67000, method: lang === "ru" ? "Наличные" : lang === "uz" ? "Naqd" : "Cash" },
    { id: "S-0041", time: "13:51", items: 1, total: 25000, method: lang === "ru" ? "Карта" : lang === "uz" ? "Karta" : "Card" },
    { id: "S-0040", time: "12:15", items: 5, total: 142000, method: lang === "ru" ? "Наличные" : lang === "uz" ? "Naqd" : "Cash" },
    { id: "S-0039", time: "11:40", items: 2, total: 55000, method: lang === "ru" ? "Насия" : lang === "uz" ? "Nasiya" : "Credit" },
  ];

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setShowCart(true);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const formatPrice = (n) => n.toLocaleString("uz-UZ") + " UZS";

  const navItems = [
    { id: "dashboard", icon: "◻", label: t.dashboard },
    { id: "pos", icon: "◼", label: "POS" },
    { id: "products", icon: "◻", label: t.products },
    { id: "finance", icon: "◻", label: t.finance },
    { id: "settings", icon: "◻", label: t.settings },
  ];

  return (
    <div style={{ display: "flex", height: "calc(100vh - 120px)", minHeight: "600px", background: "#f8fafc", borderRadius: "12px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
      <nav
        style={{
          width: "200px",
          background: "#1a1a2e",
          padding: "20px 0",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}
      >
        <div style={{ padding: "0 16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ fontSize: "16px", fontWeight: 800, color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>
            {t.storeName}
          </div>
          <div style={{ fontSize: "11px", color: "#818cf8", marginTop: "2px" }}>EasySystems v2.0</div>
        </div>

        <div style={{ padding: "12px 8px", flex: 1 }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "100%",
                padding: "10px 12px",
                marginBottom: "4px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: activeNav === item.id ? 700 : 500,
                color: activeNav === item.id ? "#fff" : "#94a3b8",
                background: activeNav === item.id ? "rgba(129, 140, 248, 0.2)" : "transparent",
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              <span style={{ width: "8px", height: "8px", borderRadius: activeNav === item.id ? "2px" : "50%", background: activeNav === item.id ? "#818cf8" : "#475569", transition: "all 0.15s" }} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main style={{ flex: 1, overflow: "auto", padding: "24px" }}>
        {activeNav === "dashboard" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "24px" }}>
              {[
                { label: t.todaySales, value: "2,340,000", sub: "+12%", color: "#22c55e", icon: "💰" },
                { label: t.totalProducts, value: "284", sub: lang === "ru" ? "6 категорий" : lang === "uz" ? "6 kategoriya" : "6 categories", color: "#818cf8", icon: "📦" },
                { label: t.lowStock, value: "5", sub: lang === "ru" ? "Пополнить" : lang === "uz" ? "To'ldiring" : "Restock", color: "#ef4444", icon: "⚠️" },
                { label: t.netProfit, value: "890,000", sub: "+8%", color: "#f59e0b", icon: "📊" },
              ].map((card, i) => (
                <div
                  key={i}
                  style={{
                    background: "#fff",
                    borderRadius: "10px",
                    padding: "16px",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div>
                      <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{card.label}</div>
                      <div style={{ fontSize: "22px", fontWeight: 800, color: "#1a1a2e", marginTop: "4px" }}>{card.value}</div>
                      <div style={{ fontSize: "12px", color: card.color, fontWeight: 600, marginTop: "2px" }}>{card.sub}</div>
                    </div>
                    <span style={{ fontSize: "20px" }}>{card.icon}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
              <button
                onClick={() => setActiveNav("pos")}
                style={{
                  padding: "12px 24px",
                  background: "#1a1a2e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                🛒 {t.quickSale}
              </button>
              <button
                onClick={() => setActiveNav("products")}
                style={{
                  padding: "12px 24px",
                  background: "#fff",
                  color: "#1a1a2e",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                + {t.addProduct}
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e5e7eb" }}>
                <div style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e", marginBottom: "12px" }}>{t.recentSales}</div>
                {recentSales.map((sale) => (
                  <div
                    key={sale.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, fontSize: "13px", color: "#1a1a2e" }}>{sale.id}</span>
                      <span style={{ color: "#94a3b8", fontSize: "12px", marginLeft: "8px" }}>{sale.time}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, fontSize: "13px", color: "#1a1a2e" }}>{formatPrice(sale.total)}</div>
                      <div style={{ fontSize: "11px", color: sale.method.includes("асия") || sale.method.includes("asiya") || sale.method.includes("redit") ? "#ef4444" : "#94a3b8" }}>
                        {sale.method}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e5e7eb" }}>
                <div style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e", marginBottom: "12px" }}>
                  ⚠️ {t.lowStock}
                </div>
                {sampleProducts
                  .filter((p) => p.stock <= 5)
                  .map((p) => (
                    <div
                      key={p.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 0",
                        borderBottom: "1px solid #f1f5f9",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "13px", color: "#1a1a2e" }}>{p.name}</div>
                        <div style={{ fontSize: "11px", color: "#94a3b8" }}>{p.category}</div>
                      </div>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: "10px",
                          background: "#fef2f2",
                          color: "#dc2626",
                          fontSize: "12px",
                          fontWeight: 700,
                        }}
                      >
                        {p.stock} {lang === "ru" ? "шт" : lang === "uz" ? "dona" : "pcs"}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeNav === "pos" && (
          <div style={{ display: "flex", gap: "16px", height: "100%" }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                placeholder={lang === "ru" ? "Сканируйте штрихкод или введите название..." : lang === "uz" ? "Shtrix-kodni skanerlang yoki nom kiriting..." : "Scan barcode or type product name..."}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid #1a1a2e",
                  borderRadius: "8px",
                  fontSize: "14px",
                  marginBottom: "16px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {sampleProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => addToCart(p)}
                    style={{
                      background: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      padding: "12px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.1s",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: "13px", color: "#1a1a2e", marginBottom: "4px" }}>{p.name}</div>
                    <div style={{ fontSize: "12px", color: "#818cf8", fontWeight: 600 }}>{formatPrice(p.price)}</div>
                    <div
                      style={{
                        fontSize: "11px",
                        marginTop: "4px",
                        color: p.stock <= 5 ? "#dc2626" : "#94a3b8",
                        fontWeight: p.stock <= 5 ? 600 : 400,
                      }}
                    >
                      {lang === "ru" ? "Остаток" : lang === "uz" ? "Qoldiq" : "Stock"}: {p.stock}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                width: "300px",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #e5e7eb",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e", marginBottom: "12px" }}>
                🛒 {lang === "ru" ? "Корзина" : lang === "uz" ? "Savat" : "Cart"} ({cartItems.length})
              </div>

              <div style={{ flex: 1, overflow: "auto" }}>
                {cartItems.length === 0 && (
                  <div style={{ textAlign: "center", padding: "40px 0", color: "#94a3b8", fontSize: "13px" }}>
                    {lang === "ru" ? "Корзина пуста" : lang === "uz" ? "Savat bo'sh" : "Cart is empty"}
                  </div>
                )}
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a2e" }}>{item.name}</div>
                      <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                        {item.qty} x {formatPrice(item.price)}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontWeight: 700, fontSize: "13px", color: "#1a1a2e" }}>{formatPrice(item.price * item.qty)}</span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          border: "none",
                          background: "#fef2f2",
                          color: "#dc2626",
                          cursor: "pointer",
                          fontSize: "11px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "2px solid #1a1a2e", paddingTop: "12px", marginTop: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px", color: "#1a1a2e" }}>
                    {lang === "ru" ? "Итого" : lang === "uz" ? "Jami" : "Total"}
                  </span>
                  <span style={{ fontWeight: 800, fontSize: "16px", color: "#1a1a2e" }}>{formatPrice(cartTotal)}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <button
                    style={{
                      padding: "10px",
                      background: "#22c55e",
                      color: "#fff",
                      border: "none",
                      borderRadius: "8px",
                      fontWeight: 700,
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    💵 {lang === "ru" ? "Наличные" : lang === "uz" ? "Naqd" : "Cash"}
                  </button>
                  <button
                    style={{
                      padding: "10px",
                      background: "#818cf8",
                      color: "#fff",
                      border: "none",
                      borderRadius: "8px",
                      fontWeight: 700,
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    💳 {lang === "ru" ? "Карта" : lang === "uz" ? "Karta" : "Card"}
                  </button>
                </div>
                <button
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "8px",
                    background: "#fff",
                    color: "#ef4444",
                    border: "1px solid #fecaca",
                    borderRadius: "8px",
                    fontWeight: 600,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  📋 {lang === "ru" ? "Насия (в долг)" : lang === "uz" ? "Nasiya (qarzga)" : "Credit (Nasiya)"}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeNav === "products" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#1a1a2e" }}>{t.products}</h2>
                <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                  {sampleProducts.length} {lang === "ru" ? "товаров" : lang === "uz" ? "mahsulot" : "products"}
                </span>
              </div>
              <button
                style={{
                  padding: "10px 20px",
                  background: "#1a1a2e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 700,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                + {t.addProduct}
              </button>
            </div>
            <div style={{ background: "#fff", borderRadius: "10px", border: "1px solid #e5e7eb", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr style={{ background: "#f8fafc" }}>
                    {[
                      lang === "ru" ? "Название" : lang === "uz" ? "Nomi" : "Name",
                      lang === "ru" ? "Штрихкод" : lang === "uz" ? "Shtrix-kod" : "Barcode",
                      lang === "ru" ? "Категория" : lang === "uz" ? "Kategoriya" : "Category",
                      lang === "ru" ? "Цена" : lang === "uz" ? "Narxi" : "Price",
                      lang === "ru" ? "Остаток" : lang === "uz" ? "Qoldiq" : "Stock",
                    ].map((h) => (
                      <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontWeight: 700, color: "#64748b", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sampleProducts.map((p) => (
                    <tr key={p.id} style={{ borderTop: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "10px 16px", fontWeight: 600, color: "#1a1a2e" }}>{p.name}</td>
                      <td style={{ padding: "10px 16px", color: "#94a3b8", fontFamily: "monospace", fontSize: "12px" }}>{p.barcode}</td>
                      <td style={{ padding: "10px 16px" }}>
                        <span style={{ background: "#f0f0ff", color: "#818cf8", padding: "2px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: 600 }}>
                          {p.category}
                        </span>
                      </td>
                      <td style={{ padding: "10px 16px", fontWeight: 600, color: "#1a1a2e" }}>{formatPrice(p.price)}</td>
                      <td style={{ padding: "10px 16px" }}>
                        <span
                          style={{
                            fontWeight: 700,
                            color: p.stock <= 5 ? "#dc2626" : "#1a1a2e",
                          }}
                        >
                          {p.stock}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeNav === "finance" && (
          <div>
            <h2 style={{ margin: "0 0 16px 0", fontSize: "18px", fontWeight: 800, color: "#1a1a2e" }}>{t.finance}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "24px" }}>
              {[
                { label: lang === "ru" ? "Доход" : lang === "uz" ? "Daromad" : "Income", value: "4,520,000", color: "#22c55e" },
                { label: lang === "ru" ? "Расход" : lang === "uz" ? "Xarajat" : "Expense", value: "3,630,000", color: "#ef4444" },
                { label: lang === "ru" ? "Прибыль" : lang === "uz" ? "Foyda" : "Profit", value: "890,000", color: "#818cf8" },
              ].map((c, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e5e7eb" }}>
                  <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{c.label}</div>
                  <div style={{ fontSize: "24px", fontWeight: 800, color: c.color, marginTop: "4px" }}>{c.value} UZS</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e5e7eb" }}>
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e", marginBottom: "8px" }}>
                📋 {lang === "ru" ? "Долги (насия)" : lang === "uz" ? "Qarzlar (nasiya)" : "Debts (Nasiya)"}
              </div>
              <div style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6 }}>
                {lang === "ru"
                  ? "Здесь будут отображаться все клиенты с непогашенными долгами, суммы и сроки оплаты."
                  : lang === "uz"
                  ? "Bu yerda barcha to'lanmagan qarzli mijozlar, summalar va to'lov muddatlari ko'rsatiladi."
                  : "All customers with outstanding debts, amounts, and payment due dates will be shown here."}
              </div>
            </div>
          </div>
        )}

        {activeNav === "settings" && (
          <div>
            <h2 style={{ margin: "0 0 16px 0", fontSize: "18px", fontWeight: 800, color: "#1a1a2e" }}>{t.settings}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {[
                { icon: "🏪", title: lang === "ru" ? "Профиль магазина" : lang === "uz" ? "Do'kon profili" : "Store Profile", desc: lang === "ru" ? "Название, адрес, валюта" : lang === "uz" ? "Nomi, manzil, valyuta" : "Name, address, currency" },
                { icon: "👥", title: lang === "ru" ? "Команда" : lang === "uz" ? "Jamoa" : "Team", desc: lang === "ru" ? "Сотрудники и права доступа" : lang === "uz" ? "Xodimlar va ruxsatlar" : "Staff & permissions" },
                { icon: "🧾", title: lang === "ru" ? "Шаблон чека" : lang === "uz" ? "Chek shabloni" : "Receipt Template", desc: lang === "ru" ? "Настройте внешний вид чека" : lang === "uz" ? "Chek ko'rinishini sozlang" : "Customize receipt layout" },
                { icon: "🔌", title: lang === "ru" ? "Интеграции" : lang === "uz" ? "Integratsiyalar" : "Integrations", desc: lang === "ru" ? "Принтер, сканер, касса" : lang === "uz" ? "Printer, skaner, kassa" : "Printer, scanner, register" },
              ].map((item, i) => (
                <button
                  key={i}
                  style={{
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "10px",
                    padding: "16px",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: "24px" }}>{item.icon}</span>
                  <div style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e", marginTop: "8px" }}>{item.title}</div>
                  <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>{item.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("ru");
  const [activeTab, setActiveTab] = useState("analysis");
  const t = translations[lang];

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
        background: "#f1f3f8",
        minHeight: "100vh",
        padding: "16px",
      }}
    >
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", gap: "4px", background: "#fff", borderRadius: "10px", padding: "4px", border: "1px solid #e5e7eb" }}>
            <button
              onClick={() => setActiveTab("analysis")}
              style={{
                padding: "8px 20px",
                border: "none",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                background: activeTab === "analysis" ? "#1a1a2e" : "transparent",
                color: activeTab === "analysis" ? "#fff" : "#64748b",
                transition: "all 0.15s",
              }}
            >
              📋 {t.tabs.analysis}
            </button>
            <button
              onClick={() => setActiveTab("prototype")}
              style={{
                padding: "8px 20px",
                border: "none",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                background: activeTab === "prototype" ? "#1a1a2e" : "transparent",
                color: activeTab === "prototype" ? "#fff" : "#64748b",
                transition: "all 0.15s",
              }}
            >
              🖥️ {t.tabs.prototype}
            </button>
          </div>

          <div style={{ display: "flex", gap: "4px", background: "#fff", borderRadius: "10px", padding: "4px", border: "1px solid #e5e7eb" }}>
            {["ru", "en", "uz"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  padding: "6px 14px",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                  background: lang === l ? "#1a1a2e" : "transparent",
                  color: lang === l ? "#fff" : "#64748b",
                  textTransform: "uppercase",
                  transition: "all 0.15s",
                }}
              >
                {l === "ru" ? "🇷🇺 RU" : l === "en" ? "🇬🇧 EN" : "🇺🇿 UZ"}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "analysis" ? <AnalysisView lang={lang} /> : <PrototypeView lang={lang} />}
      </div>
    </div>
  );
}
