import type { Locale } from "../i18n";

interface AboutLink {
  label: string;
  url: string;
}

interface AboutInternalLink {
  label: string;
  path: string;
}

interface AboutFocusArea {
  title: string;
  paragraphs: string[];
  scope?: string[];
  link?: AboutInternalLink;
}

interface AboutExperience {
  period: string;
  role: string;
  organization: string;
  paragraphs: string[];
  link?: AboutInternalLink;
}

interface AboutEducation {
  period: string;
  institution: string;
  programme: string;
  programmeUrl: string;
  details: string[];
  note?: string;
}

interface AboutCommunity {
  role: string;
  organization: string;
  paragraphs: string[];
}

interface AboutRecognition {
  year: string;
  title: string;
  distinction: string;
  context: string;
  evidence?: AboutLink;
}

interface AboutMention {
  date: string;
  source: string;
  title: string;
  titleLanguage: string;
  context: string;
  link: AboutLink;
}

interface AboutPrinciple {
  title: string;
  paragraphs: string[];
}

export interface AboutContent {
  title: string;
  metaDescription: string;
  introduction: string[];
  portraitLabel: string;
  focusHeading: string;
  focus: AboutFocusArea[];
  professionalExperienceHeading: string;
  professionalExperience: AboutExperience[];
  projectLeadershipHeading: string;
  projectLeadership: AboutExperience[];
  trajectoryHeading: string;
  trajectory: string[];
  educationHeading: string;
  education: AboutEducation[];
  researchHeading: string;
  researchIntroduction: string[];
  researchLinkLabel: string;
  community: AboutCommunity;
  recognitionHeading: string;
  recognition: AboutRecognition[];
  mentionsHeading: string;
  mentions: AboutMention[];
  principlesHeading: string;
  principles: AboutPrinciple[];
}

export const aboutContent: Partial<Record<Locale, AboutContent>> = {
  en: {
    title: "About",
    metaDescription:
      "About Sergey Galichenko: DevOps and systems integration with a foundation in control, embedded systems, Linux infrastructure and applied research.",
    introduction: [
      "I'm a System and Software Engineering MSc student at HSE University focused on DevOps and systems integration.",
      "My background spans control and embedded systems, Linux infrastructure and applied research. I now apply that experience to distributed software systems, working with service integration, deployment, infrastructure automation and observability.",
    ],
    portraitLabel: "Sergey Galichenko",
    focusHeading: "Current focus",
    focus: [
      {
        title: "Infrastructure & systems integration",
        paragraphs: [
          "In the SIRD university project, I worked with Kubernetes, Helm, CI pipelines, databases, messaging, object storage and identity management. My contribution focused on integrating distributed services, diagnosing configuration and runtime issues, and verifying end-to-end application behaviour.",
        ],
        link: {
          label: "View SIRD project",
          path: "projects/sird/",
        },
      },
      {
        title: "Observability & reliability",
        paragraphs: [
          "My interests include understanding system behaviour through telemetry, diagnosing failures and verifying recovery. I have applied these approaches to infrastructure monitoring and service integration.",
        ],
      },
      {
        title: "Engineering foundation",
        paragraphs: [
          "Earlier work with microcontrollers, Raspberry Pi, Linux and control systems gave me experience tracing problems across software and physical layers.",
        ],
        scope: [
          "Microcontrollers",
          "Raspberry Pi",
          "Linux",
          "Sensors & actuators",
          "Control systems",
        ],
      },
    ],
    professionalExperienceHeading: "Professional experience",
    professionalExperience: [
      {
        period: "December 2025 — August 2026",
        role: "Programming Teacher",
        organization: "PIXEL Programming & Robotics School",
        paragraphs: [
          "I taught programming and robotics to children and teenagers in small groups, prepared development environments, and diagnosed software, dependency and network-related problems during classes.",
          "The role strengthened two practical skills that transfer directly to engineering work: troubleshooting under time constraints and explaining technical systems clearly enough for another person to work with them.",
        ],
      },
      {
        period: "September 2023 — November 2024",
        role: "Engineering & Technical Staff · Core R&D Project Team",
        organization: "Moscow Polytechnic University",
        paragraphs: [
          "I worked within the engineering and technical staff as a member of the core team delivering a university R&D project.",
          "As part of that experience, I used Python to automate recurring data-processing and document workflows.",
          "This was one of my first experiences of using software to remove routine work from a real organisational process rather than only solving an academic programming task.",
        ],
      },
    ],
    projectLeadershipHeading: "Project leadership",
    projectLeadership: [
      {
        period: "February 2023 — June 2025",
        role: "Engineer, later Project Lead",
        organization:
          "City Farm · Moscow Polytechnic University · Student engineering project",
        paragraphs: [
          "Within a project-based learning programme, I progressed from hands-on engineering work to leading a multidisciplinary student team that grew to 12 people.",
          "My work covered control systems, Linux-based infrastructure, experiments, task planning, project delivery, onboarding and coordination across several cultivation installations.",
        ],
        link: {
          label: "View City Farm project",
          path: "projects/city-farm/",
        },
      },
    ],
    trajectoryHeading: "From control systems to infrastructure",
    trajectory: [
      "I started in control systems, where software had to coordinate sensors, actuators, timing and physical processes. City Farm expanded that work into Linux administration, secure server access, integration and project leadership.",
      "My bachelor's thesis research used computer vision as a diagnostic channel for an aeroponic system. The part most relevant to my current direction was the system architecture: separating deterministic control, edge processing and operator-level analysis, then validating the complete workflow experimentally.",
      "During my master's studies, the SIRD project extended this experience to distributed software systems, where service boundaries, deployment configuration, persistence and operational visibility became central engineering concerns.",
    ],
    educationHeading: "Education",
    education: [
      {
        period: "2026 — Present",
        institution: "HSE University",
        programme: "MSc · System and Software Engineering",
        programmeUrl: "https://www.hse.ru/en/ma/se",
        details: ["Faculty of Computer Science"],
      },
      {
        period: "2022 — 2026",
        institution: "Moscow Polytechnic University",
        programme: "BSc · Control in Technical Systems",
        programmeUrl:
          "https://mospolytech.ru/postupayushchim/programmy-obucheniya/elektronnye-sistemy-upravleniya/",
        details: ["Electronic Control Systems"],
        note: "Graduated with honours",
      },
    ],
    researchHeading: "Research & scientific community",
    researchIntroduction: [
      "Research is part of my engineering background and a way to document methods, experiments and limitations. My recent work includes two 2026 papers on aeroponic irrigation monitoring; earlier work spans automated cultivation systems, sustainable technologies and interdisciplinary topics.",
      "My current research focuses on observability in multi-agent AI systems, particularly the collection, integration and representation of execution data describing individual agent actions and interactions.",
    ],
    researchLinkLabel: "View research archive",
    community: {
      role: "Deputy Chair",
      organization:
        "Student Scientific Society · Moscow Polytechnic University",
      paragraphs: [
        "I served as Deputy Chair of the Student Scientific Society, represented the university at student-research events and worked on activities intended to involve more students in research.",
      ],
    },
    recognitionHeading: "Selected recognition",
    recognition: [
      {
        year: "2025",
        title: "Alfa-Future Scholarships",
        distinction: "Winner",
        context: "Competitive scholarship programme by Alfa-Bank.",
      },
      {
        year: "2025",
        title: "PIK Award",
        distinction: "Person of the Year in Research",
        context: "Moscow Polytechnic annual student achievement award.",
        evidence: {
          label: "Official award announcement",
          url: "https://mospolytech.ru/news/v-moskovskom-politekhe-pozdravili-pobediteley-premii-pik/",
        },
      },
      {
        year: "2024",
        title: "TechnoMentors",
        distinction:
          "Winner · Interregional Competition for the Best Mentor of Children's and Youth Technology Projects",
        context:
          "Competition organised within the nationwide TechnoMentors initiative.",
        evidence: {
          label: "Moscow Polytechnic profile",
          url: "https://mospolytech.ru/news/student-sergey-galichenko-interes-k-nauke-voznik-kogda-ya-stolknulsya-s-yavleniem-tribolyuminestsents/",
        },
      },
      {
        year: "2026",
        title: "Finatlon",
        distinction: "Laureate, 2nd degree",
        context:
          "International scientific and practical conference for young researchers and specialists in sustainable development, investment and financial risks.",
      },
    ],
    mentionsHeading: "Selected mentions",
    mentions: [
      {
        date: "14 February 2025",
        source: "Moscow Polytechnic University",
        title:
          "Студент Сергей Галиченко: «Интерес к науке возник, когда я столкнулся с явлением триболюминесценции»",
        titleLanguage: "ru",
        context:
          "A profile interview about my path into research, City Farm, technical mentorship, student scientific activity and the projects I was working on at Moscow Polytechnic.",
        link: {
          label: "Read the interview",
          url: "https://mospolytech.ru/news/student-sergey-galichenko-interes-k-nauke-voznik-kogda-ya-stolknulsya-s-yavleniem-tribolyuminestsents/",
        },
      },
      {
        date: "4 April 2024",
        source: "Russian State University for the Humanities",
        title:
          "В РГГУ прошел круглый стол по теме «Студенческая наука в РГГУ: традиции и новации исследовательских школ» в рамках Гуманитарных чтений РГГУ «Корни и крона»",
        titleLanguage: "ru",
        context:
          "Official coverage of a student-research round table where I presented an approach to involving students in research through meetings with young scientists. The talk was «Вовлечение студентов в науку через встречи с молодыми учёными».",
        link: {
          label: "View the event coverage",
          url: "https://www.rsuh.ru/news/sovet-molodykh-uchenykh-rggu/v-rggu-proshel-kruglyy-stol-po-teme-studencheskaya-nauka-v-rggu-traditsii-i-novatsii-issledovatelskikh-shkol-v-ramkakh-gumanitarnykh-chteniy-rggu-korni-i-krona/",
        },
      },
      {
        date: "21 April 2023",
        source: "Moscow Polytechnic University",
        title:
          "Молодые ученые Московского Политеха презентовали разработку на научной конференции",
        titleLanguage: "ru",
        context:
          "Coverage of an early engineering research project presented at the Gagarin Readings conference at Moscow Aviation Institute.",
        link: {
          label: "Read the conference story",
          url: "https://mospolytech.ru/news/molodye-uchenye-moskovskogo-politekha-prezentovali-razrabotku-na-nauchnoy-konferentsii/",
        },
      },
    ],
    principlesHeading: "Engineering approach",
    principles: [
      {
        title: "Define boundaries before adding infrastructure",
        paragraphs: [
          "A new service or infrastructure tool should solve a demonstrated problem in ownership, deployment, isolation, scaling or observability.",
        ],
      },
      {
        title: "Verify the end-to-end path",
        paragraphs: [
          "A healthy component is not enough; I verify the request path, networking, persistence and logs across the system.",
        ],
      },
    ],
  },
  ru: {
    title: "Обо мне",
    metaDescription:
      "Сергей Галиченко: DevOps и системная интеграция, опыт работы с системами управления, встраиваемыми системами, Linux-инфраструктурой и прикладными исследованиями.",
    introduction: [
      "Я магистрант программы «Системная и программная инженерия» НИУ ВШЭ. Основные направления моей работы — DevOps и системная интеграция.",
      "Мой инженерный опыт охватывает системы управления, встраиваемые системы, Linux-инфраструктуру и прикладные исследования. Сейчас я применяю этот опыт в работе с распределёнными программными системами: занимаюсь интеграцией сервисов, развёртыванием, автоматизацией инфраструктуры и наблюдаемостью.",
    ],
    portraitLabel: "Сергей Галиченко",
    focusHeading: "Текущие направления",
    focus: [
      {
        title: "Инфраструктура и системная интеграция",
        paragraphs: [
          "В рамках университетского проекта SIRD я работал с Kubernetes, Helm, CI-пайплайнами, базами данных, системами обмена сообщениями, объектными хранилищами и средствами управления идентификацией и доступом. Основная часть моей работы была связана с интеграцией распределённых сервисов, диагностикой ошибок конфигурации и сбоев при выполнении, а также сквозной проверкой поведения приложения.",
        ],
        link: {
          label: "Подробнее о проекте SIRD",
          path: "projects/sird/",
        },
      },
      {
        title: "Наблюдаемость и надёжность",
        paragraphs: [
          "Меня интересуют анализ поведения систем на основе телеметрии, диагностика отказов и проверка восстановления работоспособности. Я применял эти подходы при мониторинге инфраструктуры и интеграции сервисов.",
        ],
      },
      {
        title: "Инженерная база",
        paragraphs: [
          "Работа с микроконтроллерами, Raspberry Pi, Linux и системами управления дала мне опыт поиска причин неисправностей как на программном, так и на физическом уровне.",
        ],
        scope: [
          "Микроконтроллеры",
          "Raspberry Pi",
          "Linux",
          "Датчики и исполнительные устройства",
          "Системы управления",
        ],
      },
    ],
    professionalExperienceHeading: "Профессиональный опыт",
    professionalExperience: [
      {
        period: "Декабрь\u00a02025 — август\u00a02026",
        role: "Преподаватель программирования",
        organization: "Школа программирования и робототехники PIXEL",
        paragraphs: [
          "Преподавал программирование и робототехнику детям и подросткам в небольших группах, настраивал среды разработки и диагностировал проблемы с программным обеспечением, зависимостями и сетевым подключением во время занятий.",
          "Эта работа помогла мне развить два важных для инженера навыка: устранять неисправности в условиях ограниченного времени и объяснять устройство технических систем так, чтобы другие могли самостоятельно с ними работать.",
        ],
      },
      {
        period: "Сентябрь\u00a02023 — ноябрь\u00a02024",
        role: "Инженерно-технический персонал · Основная команда проекта НИОКР",
        organization: "Московский Политех",
        paragraphs: [
          "Работал в составе инженерно-технического персонала, в основной команде университетского проекта НИОКР.",
          "Использовал Python для автоматизации повторяющихся задач по обработке данных и работе с документами.",
          "Это был один из моих первых опытов применения программирования для сокращения ручной работы в реальных процессах организации, а не только для решения учебных задач.",
        ],
      },
    ],
    projectLeadershipHeading: "Руководство проектами",
    projectLeadership: [
      {
        period: "Февраль\u00a02023 — июнь\u00a02025",
        role: "Инженер, впоследствии руководитель проекта",
        organization:
          "«Сити-ферма» · Московский Политех · Студенческий инженерный проект",
        paragraphs: [
          "В рамках проектного обучения прошёл путь от инженера до руководителя междисциплинарной студенческой команды, численность которой достигла 12 человек.",
          "Занимался системами управления, Linux-инфраструктурой, проведением экспериментов, планированием задач, реализацией проекта, адаптацией новых участников и координацией работ над несколькими установками для выращивания.",
        ],
        link: {
          label: "Подробнее о проекте «Сити-ферма»",
          path: "projects/city-farm/",
        },
      },
    ],
    trajectoryHeading: "От систем управления к инфраструктуре",
    trajectory: [
      "Я начинал с систем управления, где программное обеспечение должно согласовывать работу датчиков и исполнительных устройств с ходом физических процессов и временными ограничениями. Проект «Сити-ферма» расширил этот опыт: я занимался администрированием Linux, настройкой защищённого доступа к серверу, интеграцией компонентов и руководством проектом.",
      "В выпускной работе бакалавриата я использовал компьютерное зрение для диагностики аэропонной установки. Наиболее значимой для моей текущей специализации стала архитектура системы: разделение детерминированного управления, обработки данных на периферийном устройстве и анализа на диспетчерском уровне с последующей экспериментальной проверкой работы всей системы.",
      "В магистратуре проект SIRD позволил перенести этот опыт на распределённые программные системы, где основными инженерными задачами стали определение границ сервисов, настройка развёртывания, сохранение данных и наблюдаемость.",
    ],
    educationHeading: "Образование",
    education: [
      {
        period: "2026 — настоящее\u00a0время",
        institution: "НИУ ВШЭ",
        programme: "Магистратура · Системная и программная инженерия",
        programmeUrl: "https://www.hse.ru/ma/se",
        details: ["Факультет компьютерных наук"],
      },
      {
        period: "2022–2026",
        institution: "Московский Политех",
        programme: "Бакалавриат · Управление в технических системах",
        programmeUrl:
          "https://mospolytech.ru/postupayushchim/programmy-obucheniya/elektronnye-sistemy-upravleniya/",
        details: ["Электронные системы управления"],
        note: "Диплом с отличием",
      },
    ],
    researchHeading: "Исследования и научное сообщество",
    researchIntroduction: [
      "Научная деятельность — часть моего инженерного опыта и способ документировать методы, эксперименты и ограничения решений. Среди моих последних работ — две статьи 2026 года, посвящённые мониторингу аэропонного орошения. Более ранние исследования охватывают автоматизированные системы выращивания, устойчивые технологии и междисциплинарные задачи.",
      "Моё текущее исследование посвящено наблюдаемости многоагентных ИИ-систем, в частности сбору, объединению и представлению данных о действиях отдельных агентов и их взаимодействиях в ходе работы системы.",
    ],
    researchLinkLabel: "Архив исследований",
    community: {
      role: "Заместитель председателя",
      organization: "Студенческое научное общество · Московский Политех",
      paragraphs: [
        "Занимал должность заместителя председателя студенческого научного общества, представлял университет на мероприятиях студенческой науки и участвовал в работе по вовлечению студентов в исследования.",
      ],
    },
    recognitionHeading: "Награды и достижения",
    recognition: [
      {
        year: "2025",
        title: "Стипендиальная программа «Альфа-Будущее»",
        distinction: "Победитель",
        context: "Конкурсная стипендиальная программа Альфа-Банка.",
      },
      {
        year: "2025",
        title: "Премия «ПИК»",
        distinction: "Персона года в научно-исследовательской деятельности",
        context:
          "Ежегодная премия Московского Политеха за студенческие достижения.",
        evidence: {
          label: "Официальное сообщение о награждении",
          url: "https://mospolytech.ru/news/v-moskovskom-politekhe-pozdravili-pobediteley-premii-pik/",
        },
      },
      {
        year: "2024",
        title: "«ТехноНаставники»",
        distinction:
          "Победитель межрегионального конкурса на лучшего наставника детских и молодёжных технологических проектов",
        context: "Конкурс в рамках всероссийской инициативы «ТехноНаставники».",
        evidence: {
          label: "Материал Московского Политеха",
          url: "https://mospolytech.ru/news/student-sergey-galichenko-interes-k-nauke-voznik-kogda-ya-stolknulsya-s-yavleniem-tribolyuminestsents/",
        },
      },
      {
        year: "2026",
        title: "«Финатлон»",
        distinction: "Лауреат II степени",
        context:
          "Международная научно-практическая конференция для молодых исследователей и специалистов в области устойчивого развития, инвестиций и финансовых рисков.",
      },
    ],
    mentionsHeading: "Публикации в СМИ и на сайтах университетов",
    mentions: [
      {
        date: "14\u00a0февраля\u00a02025",
        source: "Московский Политех",
        title:
          "Студент Сергей Галиченко: «Интерес к науке возник, когда я столкнулся с явлением триболюминесценции»",
        titleLanguage: "ru",
        context:
          "Интервью о моём пути в науку, проекте «Сити-ферма», техническом наставничестве, студенческой научной деятельности и проектах, над которыми я работал в Московском Политехе.",
        link: {
          label: "Читать интервью",
          url: "https://mospolytech.ru/news/student-sergey-galichenko-interes-k-nauke-voznik-kogda-ya-stolknulsya-s-yavleniem-tribolyuminestsents/",
        },
      },
      {
        date: "4\u00a0апреля\u00a02024",
        source: "Российский государственный гуманитарный университет",
        title:
          "В РГГУ прошел круглый стол по теме «Студенческая наука в РГГУ: традиции и новации исследовательских школ» в рамках Гуманитарных чтений РГГУ «Корни и крона»",
        titleLanguage: "ru",
        context:
          "Официальный материал о круглом столе по вопросам студенческой науки, на котором я представил подход к вовлечению студентов в исследования через встречи с молодыми учёными. Тема доклада — «Вовлечение студентов в науку через встречи с молодыми учёными».",
        link: {
          label: "Подробнее о мероприятии",
          url: "https://www.rsuh.ru/news/sovet-molodykh-uchenykh-rggu/v-rggu-proshel-kruglyy-stol-po-teme-studencheskaya-nauka-v-rggu-traditsii-i-novatsii-issledovatelskikh-shkol-v-ramkakh-gumanitarnykh-chteniy-rggu-korni-i-krona/",
        },
      },
      {
        date: "21\u00a0апреля\u00a02023",
        source: "Московский Политех",
        title:
          "Молодые ученые Московского Политеха презентовали разработку на научной конференции",
        titleLanguage: "ru",
        context:
          "Материал об одном из моих первых инженерных исследований, представленном на научной конференции «Гагаринские чтения» в Московском авиационном институте.",
        link: {
          label: "Читать материал о конференции",
          url: "https://mospolytech.ru/news/molodye-uchenye-moskovskogo-politekha-prezentovali-razrabotku-na-nauchnoy-konferentsii/",
        },
      },
    ],
    principlesHeading: "Инженерный подход",
    principles: [
      {
        title: "Определять границы системы до усложнения инфраструктуры",
        paragraphs: [
          "Новый сервис или инфраструктурный инструмент должен решать конкретную, выявленную на практике проблему, связанную с распределением ответственности, развёртыванием, изоляцией, масштабированием или наблюдаемостью.",
        ],
      },
      {
        title: "Проверять работу системы целиком",
        paragraphs: [
          "Работоспособности отдельных компонентов недостаточно. Я проверяю весь путь прохождения запроса, сетевое взаимодействие, сохранение данных и журналы событий на разных уровнях системы.",
        ],
      },
    ],
  },
};
