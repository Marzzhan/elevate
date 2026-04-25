// Translations.js
// ELEVATE — Trilingual content layer (EN / RU / KZ)
// Context-based: every screen, every micro-copy, every soft-skill rule.
// Designed so a single t(key) call resolves regardless of nesting depth.

export const LANGS = ["EN", "RU", "KZ"];

export const translations = {
  EN: {
    meta: {
      appName: "ELEVATE",
      tagline: "Your Digital Social Lift.",
      mission:
        "From a village school to a Berlin lecture hall — ELEVATE pulls real cost data, real grants, and your real story into one decision engine.",
      poweredBy: "Built for the Social Lift Hackathon",
    },
    nav: {
      onboarding: "Start",
      analytics: "Choice",
      finance: "Finance",
      cv: "Shadow CV",
      portfolio: "Portfolio",
      switchLang: "Language",
      villageMode: "Village Mode",
      villageOn: "Low-Data ON",
      villageOff: "Low-Data OFF",
    },
    onboarding: {
      title: "Tell us where you're standing.",
      subtitle:
        "Two questions. We'll tune every grant, every cost, and every recommendation to your reality.",
      origin: "Where do you live now?",
      originUrban: "City (Almaty / Astana / Shymkent)",
      originRural: "Village or rural district (auyl)",
      goal: "What's the lift you want?",
      goalAbroad: "Study abroad on a full scholarship",
      goalLocal: "Top KZ university via Rural Quota",
      goalSkill: "Build a portfolio that beats grades",
      grade: "Grade level",
      grade9: "9th grade",
      grade10: "10th grade",
      grade11: "11th grade",
      grade12: "12th grade / graduate",
      cta: "Calibrate my lift",
      langPick: "Pick your language",
    },
    analytics: {
      title: "Cost of Choice",
      subtitle:
        "Monthly student-tier costs in USD. Sourced against Numbeo, DAAD and Bolashak 2025 baselines. Compare a city against your home base before you commit.",
      city: "City",
      country: "Country",
      rent: "Rent (shared)",
      food: "Food",
      transport: "Transport",
      health: "Health insurance",
      total: "Total / month",
      tuition: "Public tuition / year",
      stipend: "Avg. scholarship covers",
      verdict: "Verdict",
      verdictReachable: "Reachable on a full grant",
      verdictStretch: "Stretch — needs grant + part-time",
      verdictPremium: "Premium — full grant only",
      compare: "Compare with Almaty",
      legendNote:
        "Health-insurance line reflects the mandatory student plan, not premium add-ons.",
      sources: "Data: Numbeo Q1 2025 · DAAD · Bolashak Center · KOSIS · TÜİK",
    },
    finance: {
      title: "Funding Engine",
      subtitle:
        "We match every grant in your radius — from Bolashak to the Сельская квота — based on your origin, grade, and goal.",
      eligible: "You qualify",
      partial: "Partial fit",
      notyet: "Build first",
      apply: "How to apply",
      deadline: "Deadline",
      coverage: "Coverage",
      stipend: "Monthly stipend",
      country: "Destination",
      level: "Level",
      requirements: "Requirements",
      yourMatch: "Your match score",
      matchNote:
        "Score is computed from origin (rural bonus +20), grade level, and language fit.",
      filterAll: "All grants",
      filterRural: "Rural-priority",
      filterAbroad: "Study abroad",
      filterKz: "Inside Kazakhstan",
    },
    cv: {
      title: "Shadow CV Generator",
      subtitle:
        "The work you already do is your CV. We translate farming, sibling-care, and volunteer hours into the language admissions officers and DAAD reviewers actually read.",
      addExperience: "Add an experience",
      pickType: "What did you do?",
      duration: "How long?",
      duration_lt6: "Under 6 months",
      duration_6_24: "6–24 months",
      duration_gt24: "Over 2 years",
      scale: "How many people / animals / hectares?",
      scaleSmall: "Small (just family)",
      scaleMedium: "Medium (street, club, 10+)",
      scaleLarge: "Large (village, school, 50+)",
      generate: "Translate to soft skills",
      reset: "Clear",
      preview: "Your Shadow CV",
      previewEmpty:
        "Add your first experience above. Even one summer of cattle-tending generates 4 measurable skills.",
      typeFarming: "Farming / livestock",
      typeSibling: "Caring for siblings",
      typeChores: "Household chores at scale",
      typeVolunteer: "Local volunteering / mosque / church",
      typeMarket: "Selling at bazaar / online",
      typeRepair: "Repairing / building / mechanics",
      typeTeach: "Tutoring younger kids",
      typeSport: "Sports team / coaching",
      skillsLabel: "Soft skills unlocked",
      proofLine: "Proof line for your application",
      exportTxt: "Export as text",
      exportNote:
        "Hand this to a Bolashak essay coach or a DAAD letter writer — every line is reviewer-ready.",
    },
    skills: {
      Discipline: "Discipline",
      ResourceManagement: "Resource Management",
      Grit: "Grit",
      Stewardship: "Stewardship",
      Caregiving: "Caregiving / Empathy",
      Logistics: "Logistics & Planning",
      FinancialLiteracy: "Financial Literacy",
      CommunityLeadership: "Community Leadership",
      ProblemSolving: "Practical Problem-Solving",
      Negotiation: "Negotiation",
      ProjectManagement: "Project Management",
      Mentorship: "Mentorship",
      PhysicalEndurance: "Physical Endurance",
      RiskManagement: "Risk Management",
    },
    proofs: {
      farming:
        "Managed daily livestock and crop cycles across {scale}; zero supervisor; weather-driven decision making for {duration}.",
      sibling:
        "Primary caregiver for {scale} younger siblings for {duration} — meals, school runs, conflict mediation.",
      chores:
        "Ran a household-of-{scale} operations system for {duration}: budgeting, supply chain (bazaar runs), maintenance.",
      volunteer:
        "Organized community work in a group of {scale} for {duration}; trusted with cash, schedule, and elder coordination.",
      market:
        "Sold goods at scale of {scale} for {duration}; hands-on pricing, customer objection handling, daily P&L.",
      repair:
        "Repaired and built mechanical/structural items for {duration} at scale {scale}; root-cause diagnostics under cost pressure.",
      teach:
        "Tutored {scale} younger students for {duration}; built lesson plans, tracked weekly progress, parent reporting.",
      sport:
        "Led / played in a team of {scale} for {duration}; sustained training schedule, mentored juniors, performance under pressure.",
    },
    portfolio: {
      title: "Automated Portfolio",
      subtitle:
        "One page. Reviewer-ready. Grants, costs, and shadow-CV stitched into a single document you can print, email, or hand to a Bolashak alumnus.",
      header: "Application Dossier",
      sectionProfile: "Profile",
      sectionGoal: "Goal & destination",
      sectionFinance: "Funding plan",
      sectionSkills: "Soft-skill evidence",
      sectionAsk: "What I'm asking for",
      printBtn: "Print / Save as PDF",
      copyBtn: "Copy to clipboard",
      copied: "Copied.",
      defaultAsk:
        "Full-tuition scholarship, monthly stipend covering rent + food, mentorship pairing with a graduate from the destination program.",
    },
    village: {
      banner: "Low-Data Village Mode is ON",
      bannerOff: "Full visual mode",
      explainer:
        "Heavy charts and animations are off. You'll see grant text, deadlines, and the Сельская квота checklist first — even on 2G.",
      offlineTip: "Tip: every page works offline once you've opened it.",
    },
    common: {
      back: "Back",
      next: "Next",
      yes: "Yes",
      no: "No",
      monthly: "/month",
      yearly: "/year",
      free: "Free",
      partial: "Partial",
      full: "Full",
      loading: "Loading…",
      currency: "USD",
      add: "Add",
      remove: "Remove",
      edit: "Edit",
    },
  },

  RU: {
    meta: {
      appName: "ELEVATE",
      tagline: "Твой цифровой социальный лифт.",
      mission:
        "От сельской школы до аудитории в Берлине — ELEVATE собирает реальные расходы, реальные гранты и твою настоящую историю в одну систему решений.",
      poweredBy: "Создано для хакатона Social Lift",
    },
    nav: {
      onboarding: "Старт",
      analytics: "Выбор",
      finance: "Финансы",
      cv: "Теневое CV",
      portfolio: "Портфолио",
      switchLang: "Язык",
      villageMode: "Сельский режим",
      villageOn: "Эконом-трафик ВКЛ",
      villageOff: "Эконом-трафик ВЫКЛ",
    },
    onboarding: {
      title: "Скажи, откуда ты стартуешь.",
      subtitle:
        "Два вопроса. Мы подстроим каждый грант, каждую цифру и каждый совет под твою реальность.",
      origin: "Где ты сейчас живёшь?",
      originUrban: "Город (Алматы / Астана / Шымкент)",
      originRural: "Село или район (ауыл)",
      goal: "Какой подъём тебе нужен?",
      goalAbroad: "Учёба за границей по полному гранту",
      goalLocal: "Топ-вуз КЗ по сельской квоте",
      goalSkill: "Портфолио, которое весит больше оценок",
      grade: "Класс",
      grade9: "9 класс",
      grade10: "10 класс",
      grade11: "11 класс",
      grade12: "Выпускник",
      cta: "Калибровать мой лифт",
      langPick: "Выбери язык",
    },
    analytics: {
      title: "Цена выбора",
      subtitle:
        "Месячные расходы студента в USD. Сверено с Numbeo, DAAD и базой Болашак 2025. Сравни город со своей точкой отсчёта до того, как подашь документы.",
      city: "Город",
      country: "Страна",
      rent: "Аренда (комната)",
      food: "Питание",
      transport: "Транспорт",
      health: "Медстраховка",
      total: "Итого в месяц",
      tuition: "Гос. обучение / год",
      stipend: "Стипендия покрывает",
      verdict: "Вердикт",
      verdictReachable: "Достижимо при полном гранте",
      verdictStretch: "На грани — нужен грант + подработка",
      verdictPremium: "Премиум — только полный грант",
      compare: "Сравнить с Алматы",
      legendNote:
        "Строка медстраховки — обязательный студенческий план без премиум-опций.",
      sources: "Данные: Numbeo Q1 2025 · DAAD · Центр Болашак · KOSIS · TÜİK",
    },
    finance: {
      title: "Финансовый движок",
      subtitle:
        "Подбираем каждый грант под тебя — от Болашак до Сельской квоты — по месту жительства, классу и цели.",
      eligible: "Подходишь",
      partial: "Частично",
      notyet: "Сначала прокачай",
      apply: "Как подать",
      deadline: "Дедлайн",
      coverage: "Покрытие",
      stipend: "Стипендия в месяц",
      country: "Куда",
      level: "Уровень",
      requirements: "Требования",
      yourMatch: "Твой матч-скор",
      matchNote:
        "Скор считается из происхождения (бонус за село +20), класса и языкового соответствия.",
      filterAll: "Все гранты",
      filterRural: "Сельский приоритет",
      filterAbroad: "Учёба за рубежом",
      filterKz: "Внутри Казахстана",
    },
    cv: {
      title: "Генератор Теневого CV",
      subtitle:
        "Работа, которую ты уже делаешь — это и есть CV. Мы переводим хозяйство, заботу о младших и волонтёрство на язык, который читают приёмные комиссии и эксперты DAAD.",
      addExperience: "Добавить опыт",
      pickType: "Что ты делал(а)?",
      duration: "Сколько по времени?",
      duration_lt6: "Меньше 6 месяцев",
      duration_6_24: "6–24 месяца",
      duration_gt24: "Больше 2 лет",
      scale: "Сколько людей / животных / гектаров?",
      scaleSmall: "Мало (только семья)",
      scaleMedium: "Средне (улица, кружок, 10+)",
      scaleLarge: "Много (село, школа, 50+)",
      generate: "Перевести в soft skills",
      reset: "Очистить",
      preview: "Твоё Теневое CV",
      previewEmpty:
        "Добавь хотя бы один опыт. Даже одно лето с овцами даёт 4 измеримых навыка.",
      typeFarming: "Хозяйство / скот",
      typeSibling: "Уход за младшими",
      typeChores: "Большое домашнее хозяйство",
      typeVolunteer: "Волонтёрство / мечеть / церковь",
      typeMarket: "Продажа на базаре / онлайн",
      typeRepair: "Ремонт / стройка / механика",
      typeTeach: "Репетиторство для младших",
      typeSport: "Спортивная команда / тренерство",
      skillsLabel: "Открытые soft skills",
      proofLine: "Готовая строка для заявки",
      exportTxt: "Скачать текстом",
      exportNote:
        "Передай это эссе-коучу Болашак или редактору письма для DAAD — каждая строка готова к ревью.",
    },
    skills: {
      Discipline: "Дисциплина",
      ResourceManagement: "Управление ресурсами",
      Grit: "Стойкость",
      Stewardship: "Ответственность за актив",
      Caregiving: "Забота / эмпатия",
      Logistics: "Логистика и планирование",
      FinancialLiteracy: "Финансовая грамотность",
      CommunityLeadership: "Лидерство в сообществе",
      ProblemSolving: "Практическое решение задач",
      Negotiation: "Переговоры",
      ProjectManagement: "Проектное управление",
      Mentorship: "Менторство",
      PhysicalEndurance: "Физическая выносливость",
      RiskManagement: "Управление риском",
    },
    proofs: {
      farming:
        "Управлял(а) ежедневным циклом скота и посевов на масштабе {scale}; без надзора; решения по погоде в течение {duration}.",
      sibling:
        "Основной опекун для {scale} младших в течение {duration} — еда, школа, разрешение конфликтов.",
      chores:
        "Вёл(а) операционку домохозяйства {scale} в течение {duration}: бюджет, снабжение (базар), обслуживание.",
      volunteer:
        "Организовал(а) общественную работу в группе {scale} в течение {duration}; доверены деньги, расписание, координация со старшими.",
      market:
        "Торговал(а) на масштабе {scale} в течение {duration}; ценообразование, работа с возражениями, ежедневный P&L.",
      repair:
        "Ремонт и сборка механики/конструкций {duration} на масштабе {scale}; диагностика под бюджетным давлением.",
      teach:
        "Подтягивал(а) {scale} младших учеников в течение {duration}; план уроков, недельный прогресс, отчёт родителям.",
      sport:
        "Лидировал(а) / играл(а) в команде {scale} в течение {duration}; режим тренировок, наставничество, давление соревнований.",
    },
    portfolio: {
      title: "Авто-портфолио",
      subtitle:
        "Одна страница. Готова к ревью. Гранты, цены и Теневое CV сшиты в один документ — печатай, отправляй, передавай выпускнику Болашак.",
      header: "Заявочное досье",
      sectionProfile: "Профиль",
      sectionGoal: "Цель и направление",
      sectionFinance: "Финансовый план",
      sectionSkills: "Доказательная база soft skills",
      sectionAsk: "Что я прошу",
      printBtn: "Печать / Сохранить PDF",
      copyBtn: "Скопировать",
      copied: "Скопировано.",
      defaultAsk:
        "Полное покрытие обучения, ежемесячная стипендия на жильё и еду, ментор — выпускник целевой программы.",
    },
    village: {
      banner: "Сельский low-data режим ВКЛЮЧЁН",
      bannerOff: "Полный визуальный режим",
      explainer:
        "Тяжёлые графики и анимации отключены. Сначала текст по грантам, дедлайны и чек-лист по Сельской квоте — даже на 2G.",
      offlineTip: "Совет: каждая страница работает офлайн после первого открытия.",
    },
    common: {
      back: "Назад",
      next: "Далее",
      yes: "Да",
      no: "Нет",
      monthly: "/мес",
      yearly: "/год",
      free: "Бесплатно",
      partial: "Частично",
      full: "Полностью",
      loading: "Загрузка…",
      currency: "USD",
      add: "Добавить",
      remove: "Удалить",
      edit: "Изменить",
    },
  },

  KZ: {
    meta: {
      appName: "ELEVATE",
      tagline: "Сенің цифрлық әлеуметтік лифтің.",
      mission:
        "Ауыл мектебінен Берлин аудиториясына дейін — ELEVATE нақты шығынды, нақты гранттарды және сенің шынайы тарихыңды бір шешім жүйесіне жинайды.",
      poweredBy: "Social Lift хакатоны үшін жасалған",
    },
    nav: {
      onboarding: "Бастау",
      analytics: "Таңдау",
      finance: "Қаржы",
      cv: "Көлеңке CV",
      portfolio: "Портфолио",
      switchLang: "Тіл",
      villageMode: "Ауылдық режим",
      villageOn: "Аз трафик ҚОСУЛЫ",
      villageOff: "Аз трафик ӨШІРУЛІ",
    },
    onboarding: {
      title: "Қайдан бастап тұрсың — соны айт.",
      subtitle:
        "Екі сұрақ. Әр грантты, әр шығынды және әр кеңесті сенің шынайы жағдайыңа келтіреміз.",
      origin: "Қазір қайда тұрасың?",
      originUrban: "Қала (Алматы / Астана / Шымкент)",
      originRural: "Ауыл немесе аудан",
      goal: "Қандай көтерілу керек?",
      goalAbroad: "Толық грантпен шетелде оқу",
      goalLocal: "Ауыл квотасымен ҚР үздік ЖОО-да оқу",
      goalSkill: "Бағадан ауыр портфолио жасау",
      grade: "Сынып",
      grade9: "9 сынып",
      grade10: "10 сынып",
      grade11: "11 сынып",
      grade12: "Түлек",
      cta: "Лифтімді баптау",
      langPick: "Тілді таңда",
    },
    analytics: {
      title: "Таңдаудың бағасы",
      subtitle:
        "Айлық студенттік шығын USD-да. Numbeo, DAAD және Болашақ 2025 базасымен салыстырылған. Қалаған қалаңды Алматымен салыстырып ал, содан кейін құжат тапсыр.",
      city: "Қала",
      country: "Ел",
      rent: "Жалдау (бөлме)",
      food: "Тамақ",
      transport: "Көлік",
      health: "Медсақтандыру",
      total: "Айлық жиын",
      tuition: "Мем. оқу / жыл",
      stipend: "Стипендия жабатын сома",
      verdict: "Қорытынды",
      verdictReachable: "Толық грантпен қол жетімді",
      verdictStretch: "Шегінде — грант + жұмыс керек",
      verdictPremium: "Премиум — тек толық грант",
      compare: "Алматымен салыстыру",
      legendNote: "Медсақтандыру жолы — міндетті студенттік пакет.",
      sources: "Дерек: Numbeo Q1 2025 · DAAD · Болашақ орталығы · KOSIS · TÜİK",
    },
    finance: {
      title: "Қаржы қозғалтқышы",
      subtitle:
        "Сенің радиусыңдағы әр грантты табамыз — Болашақтан Сельская квотаға дейін — мекен-жайың, сыныбың, мақсатың бойынша.",
      eligible: "Сәйкес келесің",
      partial: "Жартылай",
      notyet: "Алдымен дайындал",
      apply: "Қалай тапсыру",
      deadline: "Соңғы күн",
      coverage: "Қамту",
      stipend: "Айлық стипендия",
      country: "Қайда",
      level: "Деңгей",
      requirements: "Талаптар",
      yourMatch: "Сенің сәйкестік ұпайың",
      matchNote:
        "Ұпай тегінен (ауылға +20 бонус), сыныбыңнан және тіл сәйкестігінен есептеледі.",
      filterAll: "Барлық грант",
      filterRural: "Ауылдық басымдық",
      filterAbroad: "Шетелде оқу",
      filterKz: "Қазақстан ішінде",
    },
    cv: {
      title: "Көлеңке CV генераторы",
      subtitle:
        "Сен әлдеқашан жасап жатқан жұмыс — бұл сенің CV-ың. Біз шаруашылықты, інілеріңе қарауды, волонтёрлік сағаттарды қабылдау комиссиялары мен DAAD сарапшылары оқитын тілге аударамыз.",
      addExperience: "Тәжірибе қосу",
      pickType: "Не істедің?",
      duration: "Қанша уақыт?",
      duration_lt6: "6 айдан аз",
      duration_6_24: "6–24 ай",
      duration_gt24: "2 жылдан көп",
      scale: "Қанша адам / мал / гектар?",
      scaleSmall: "Аз (тек отбасы)",
      scaleMedium: "Орташа (көше, үйірме, 10+)",
      scaleLarge: "Көп (ауыл, мектеп, 50+)",
      generate: "Soft skills-ке аудару",
      reset: "Тазалау",
      preview: "Сенің Көлеңке CV-ың",
      previewEmpty:
        "Жоғарыдан бір тәжірибе қос. Малмен өткен бір жаз — 4 өлшемді дағды.",
      typeFarming: "Шаруашылық / мал",
      typeSibling: "Інілерге / қарындастарға қарау",
      typeChores: "Үлкен үй шаруашылығы",
      typeVolunteer: "Волонтёр / мешіт / шіркеу",
      typeMarket: "Базар / онлайн сату",
      typeRepair: "Жөндеу / құрылыс / механика",
      typeTeach: "Кішілерге сабақ беру",
      typeSport: "Спорт командасы / жаттықтыру",
      skillsLabel: "Ашылған soft skills",
      proofLine: "Өтінімге дайын жол",
      exportTxt: "Мәтін ретінде жүктеу",
      exportNote:
        "Болашақ эссе коучына немесе DAAD хатының редакторына бер — әр жол ревьюге дайын.",
    },
    skills: {
      Discipline: "Тәртіп",
      ResourceManagement: "Ресурстарды басқару",
      Grit: "Төзімділік",
      Stewardship: "Активке жауаптылық",
      Caregiving: "Қамқорлық / эмпатия",
      Logistics: "Логистика және жоспарлау",
      FinancialLiteracy: "Қаржылық сауаттылық",
      CommunityLeadership: "Қауымдастық көшбасшылығы",
      ProblemSolving: "Практикалық мәселе шешу",
      Negotiation: "Келіссөз",
      ProjectManagement: "Жобалық басқару",
      Mentorship: "Тәлімгерлік",
      PhysicalEndurance: "Дене төзімділігі",
      RiskManagement: "Тәуекелді басқару",
    },
    proofs: {
      farming:
        "{scale} ауқымында мал мен егін циклін күн сайын басқардым; қадағалаушы жоқ; {duration} бойы ауа райына байланысты шешім қабылдадым.",
      sibling:
        "{duration} ішінде {scale} інім/қарындасыма басты қамқоршы болдым — тамақ, мектеп, дау-дамайды реттеу.",
      chores:
        "{duration} бойы {scale} үйдің операциясын алып жүрдім: бюджет, базар, жөндеу.",
      volunteer:
        "{duration} ішінде {scale} адамнан құралған топта қоғамдық жұмысты ұйымдастырдым; ақша, кесте, ақсақалдармен үйлестіру.",
      market:
        "{duration} бойы {scale} ауқымда сауда жасадым; баға қою, қарсылықпен жұмыс, күнделікті P&L.",
      repair:
        "{duration} бойы {scale} ауқымда механика/құрылым жөндедім; шектеулі бюджеттегі диагностика.",
      teach:
        "{duration} ішінде {scale} кішкентай оқушыға сабақ бердім; сабақ жоспары, апталық бақылау, ата-анаға есеп.",
      sport:
        "{duration} бойы {scale} құрамалы командада ойнадым/жетекшілік еттім; жаттығу режимі, кіші ойыншыларға тәлім, бәсеке қысымы.",
    },
    portfolio: {
      title: "Авто-портфолио",
      subtitle:
        "Бір бет. Ревьюге дайын. Гранттар, шығындар және Көлеңке CV — бір құжатта. Басып шығар, жолда, Болашақ түлегіне бер.",
      header: "Өтінім досьесі",
      sectionProfile: "Профиль",
      sectionGoal: "Мақсат және бағыт",
      sectionFinance: "Қаржы жоспары",
      sectionSkills: "Soft skills дәлелі",
      sectionAsk: "Не сұрап тұрмын",
      printBtn: "Басып шығару / PDF",
      copyBtn: "Көшіру",
      copied: "Көшірілді.",
      defaultAsk:
        "Толық оқу ақысы, тұрғын үй мен тамаққа ай сайын стипендия, мақсатты бағдарламадан ментор.",
    },
    village: {
      banner: "Ауылдық low-data режимі ҚОСУЛЫ",
      bannerOff: "Толық визуалды режим",
      explainer:
        "Ауыр графиктер мен анимация өшірулі. Алдымен грант мәтіні, дедлайн және Сельская квота чек-лист — тіпті 2G-де.",
      offlineTip: "Кеңес: әр бет бір рет ашылған соң офлайн жұмыс істейді.",
    },
    common: {
      back: "Артқа",
      next: "Әрі",
      yes: "Иә",
      no: "Жоқ",
      monthly: "/ай",
      yearly: "/жыл",
      free: "Тегін",
      partial: "Жартылай",
      full: "Толық",
      loading: "Жүктелуде…",
      currency: "USD",
      add: "Қосу",
      remove: "Өшіру",
      edit: "Өңдеу",
    },
  },
};

// Helper: dot-path lookup with safe fallback to EN, then to the key itself.
export function makeT(lang) {
  return function t(path, vars) {
    const segs = path.split(".");
    const dig = (obj) => segs.reduce((o, k) => (o == null ? o : o[k]), obj);
    let val = dig(translations[lang]) ?? dig(translations.EN) ?? path;
    if (vars && typeof val === "string") {
      Object.entries(vars).forEach(([k, v]) => {
        val = val.replace(new RegExp(`\\{${k}\\}`, "g"), v);
      });
    }
    return val;
  };
}
