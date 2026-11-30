import type { Locale } from "../i18n";

interface AboutLink {
  label: string;
  url: string;
}

export type AboutParagraph =
  | string
  | {
      before: string;
      label: string;
      path: string;
      after: string;
    };

interface AboutFocusArea {
  title: string;
  text: string;
}

interface AboutEducation {
  period: string;
  institution: string;
  programme: string;
  programmeUrl: string;
  details: string[];
  note?: string;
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
  trajectoryHeading: string;
  trajectory: AboutParagraph[];
  teamHeading: string;
  team: string[];
  educationHeading: string;
  education: AboutEducation[];
  researchHeading: string;
  researchIntroduction: AboutParagraph[];
  researchLinkLabel: string;
  recognitionHeading: string;
  recognition: AboutRecognition[];
  mentionsHeading: string;
  mentions: AboutMention[];
  principlesHeading: string;
  principles: AboutPrinciple[];
  principlesConclusion: string;
}

export const aboutContent: Partial<Record<Locale, AboutContent>> = {
  en: {
    title: "About",
    metaDescription:
      "About Sergey Galichenko, an HSE MSc student working in DevOps, systems integration and software observability. Engineering approach, teamwork and research.",
    introduction: [
      "I am pursuing an MSc in System and Software Engineering at HSE University. My main areas of work and professional development are DevOps, systems integration and software observability.",
      "I started with equipment control systems and gradually moved towards component integration, Linux administration and infrastructure for distributed applications. I am interested not only in how individual components work, but also in how they interact, what constraints shape system behaviour, and how to verify that a system operates as intended.",
    ],
    portraitLabel: "Sergey Galichenko",
    trajectoryHeading: "From Control Systems to Infrastructure",
    trajectory: [
      "At Moscow Polytechnic University, I worked with control systems in which software interacts with sensors, actuators and physical processes.",
      {
        before: "The ",
        label: "City Farm",
        path: "projects/city-farm",
        after:
          " project extended this experience into Linux server administration, secure access configuration, equipment integration and experimental data processing automation.",
      },
      {
        before: "In my bachelor's thesis, I applied ",
        label: "computer vision to aeroponic irrigation monitoring",
        path: "projects/vision",
        after:
          ". The architecture separated equipment control, image processing and diagnostics. Experimental evaluation helped assess the suitability of the selected methods for detecting abnormal irrigation conditions.",
      },
      {
        before: "During my master's studies, ",
        label: "SIRD",
        path: "projects/sird",
        after:
          " became the next step in this progression. The main engineering tasks involved distributed service integration, infrastructure configuration, data persistence, monitoring and troubleshooting.",
      },
    ],
    focusHeading: "Current Focus",
    focus: [
      {
        title: "Infrastructure & Systems Integration",
        text: "Distributed application deployment and integration, CI automation, configuration and infrastructure dependency management. I am particularly interested in service interactions and diagnosing problems at component boundaries.",
      },
      {
        title: "Reliability & Observability",
        text: "Understanding software system behaviour through telemetry, identifying the causes of failures and verifying recovery.",
      },
      {
        title: "Software Architecture",
        text: "I study architectural approaches, component responsibilities and the effects of design decisions on system maintainability, reliability and evolution.",
      },
    ],
    principlesHeading: "Engineering Approach",
    principles: [
      {
        title: "Choose solutions based on requirements and constraints",
        paragraphs: [
          "When designing a system, it is important to understand what problem each component solves and what additional dependencies it introduces. A new technology should address a specific engineering need.",
        ],
      },
      {
        title: "Investigate the causes of failures",
        paragraphs: [
          "While working on SIRD, one service communication issue was traced to a mismatch between a network policy and actual pod labels. Resolving it required comparing deployment configuration with the Kubernetes resources running in the cluster.",
        ],
      },
      {
        title: "Verify results at the system level",
        paragraphs: [
          "Running services do not necessarily mean that an application works correctly. Following infrastructure recovery in SIRD, the complete document processing workflow was tested, and the returned results were compared against test data.",
        ],
      },
      {
        title: "Recognise the limits of verified results",
        paragraphs: [
          "A successful test establishes a specific system property under particular conditions. Creating backups, for example, does not demonstrate that full recovery is possible, and the performance of an individual algorithm does not establish overall system performance.",
        ],
      },
    ],
    principlesConclusion:
      "In my project write-ups, I therefore distinguish implemented capabilities, verified results and remaining limitations.",
    teamHeading: "Teamwork & Knowledge Sharing",
    team: [
      "In City Farm, I progressed from engineering work to leading a multidisciplinary student team that grew to 12 members. My responsibilities included task allocation, reviewing results, coordinating development and onboarding new participants.",
      "I introduced Jira and Yandex Boards for work planning and task tracking. Before completing the project, the team prepared documentation and instructions for future equipment maintenance.",
      "Teaching programming and robotics at PIXEL gave me experience in explaining technical concepts, preparing development environments and troubleshooting issues during classes.",
      "I also served as Deputy Chair of the Student Scientific Society at Moscow Polytechnic University, represented the university at research events and contributed to activities aimed at involving students in research.",
    ],
    researchHeading: "Research",
    researchIntroduction: [
      "Research complements my engineering practice by providing a way to evaluate solutions experimentally, analyse data and establish the limits of the results.",
      {
        before:
          "During my bachelor's studies, I worked on automated plant cultivation systems and the application of computer vision to aeroponic irrigation monitoring. This work resulted in research publications, including a paper published in the proceedings of ",
        label: "IEEE UralCon 2026",
        path: "research/uralcon-aeroponic-nozzle-monitoring",
        after: ".",
      },
      "My current research at HSE University focuses on observability in multi-agent AI systems. My coursework project examines methods for collecting, integrating and representing execution data on individual agent actions and interactions.",
    ],
    researchLinkLabel: "View research archive",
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
    recognitionHeading: "Awards & Recognition",
    recognition: [
      {
        year: "2026",
        title: "Finatlon",
        distinction: "Laureate, 2nd degree",
        context:
          "International scientific and practical conference for young researchers and specialists in sustainable development, investment and financial risks.",
      },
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
    ],
    mentionsHeading: "Media & University Coverage",
    mentions: [
      {
        date: "14 February 2025",
        source: "Moscow Polytechnic University",
        title:
          "Студент Сергей Галиченко: «Интерес к науке возник, когда я столкнулся с явлением триболюминесценции»",
        titleLanguage: "ru",
        context:
          "An interview covering my path into research, City Farm and technical mentoring.",
        link: {
          label: "Read the interview (in Russian)",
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
          "Coverage of a roundtable where I presented an approach to involving students in research through meetings with young scientists.",
        link: {
          label: "View the event coverage (in Russian)",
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
          "University coverage of one of my early engineering research projects, presented at the Gagarin Readings conference at Moscow Aviation Institute.",
        link: {
          label: "Read the conference story (in Russian)",
          url: "https://mospolytech.ru/news/molodye-uchenye-moskovskogo-politekha-prezentovali-razrabotku-na-nauchnoy-konferentsii/",
        },
      },
    ],
  },
  ru: {
    title: "Обо мне",
    metaDescription:
      "О Сергее Галиченко, магистранте НИУ ВШЭ. DevOps, системная интеграция и наблюдаемость программных систем, инженерный подход, работа с командой и исследования.",
    introduction: [
      "Я магистрант программы «Системная и программная инженерия» НИУ ВШЭ. Основные направления моей работы и профессионального развития — DevOps, системная интеграция и наблюдаемость программных систем.",
      "Начинал с разработки систем управления оборудованием и постепенно перешёл к интеграции компонентов, администрированию Linux и работе с инфраструктурой распределённых приложений. Меня интересует не только разработка отдельных компонентов, но и то, как они взаимодействуют, какие ограничения определяют поведение системы и как проверять её работоспособность.",
    ],
    portraitLabel: "Сергей Галиченко",
    trajectoryHeading: "От систем управления к инфраструктуре",
    trajectory: [
      "В Московском Политехе я занимался системами управления, в которых программное обеспечение взаимодействует с датчиками, исполнительными устройствами и физическими процессами.",
      {
        before: "В проекте ",
        label: "«Сити-ферма»",
        path: "projects/city-farm",
        after:
          " этот опыт дополнился администрированием Linux-сервера, настройкой защищённого доступа, интеграцией оборудования и автоматизацией обработки экспериментальных данных.",
      },
      {
        before: "В выпускной работе бакалавриата использовал ",
        label: "компьютерное зрение для мониторинга аэропонного орошения",
        path: "projects/vision",
        after:
          ". Разработанная архитектура разделяла управление оборудованием, обработку изображений и диагностику. Экспериментальная проверка позволила оценить применимость выбранных методов для выявления нарушений в работе установки.",
      },
      {
        before: "В магистратуре проект ",
        label: "SIRD",
        path: "projects/sird",
        after:
          " стал следующим этапом: основными задачами стали интеграция распределённых сервисов, настройка инфраструктуры, сохранение данных, мониторинг и диагностика сбоев.",
      },
    ],
    focusHeading: "Текущие направления",
    focus: [
      {
        title: "Инфраструктура и системная интеграция",
        text: "Развёртывание и интеграция распределённых приложений, автоматизация CI, управление конфигурациями и инфраструктурными зависимостями. Особый интерес представляют взаимодействие сервисов и диагностика проблем на границах между ними.",
      },
      {
        title: "Надёжность и наблюдаемость",
        text: "Анализ поведения программных систем на основе телеметрии, выявление причин неисправностей и проверка восстановления работоспособности.",
      },
      {
        title: "Архитектура программных систем",
        text: "Изучаю архитектурные подходы, распределение ответственности между компонентами и влияние проектных решений на сопровождаемость, надёжность и развитие системы.",
      },
    ],
    principlesHeading: "Инженерный подход",
    principles: [
      {
        title: "Выбирать решения исходя из требований и ограничений",
        paragraphs: [
          "При проектировании системы важно понимать, какую задачу решает каждый компонент и какие дополнительные зависимости он создаёт. Использование новой технологии оправданно, когда она помогает решить конкретную проблему.",
        ],
      },
      {
        title: "Искать причины неисправностей",
        paragraphs: [
          "При работе над SIRD одна из проблем межсервисного взаимодействия оказалась связана с несоответствием сетевой политики фактическим меткам подов. Для её устранения потребовалось сопоставить конфигурацию развёртывания с реальными объектами Kubernetes.",
        ],
      },
      {
        title: "Проверять результат на уровне всей системы",
        paragraphs: [
          "Запуск отдельных сервисов не гарантирует работоспособность приложения. После восстановления инфраструктуры SIRD проверялось прохождение запроса через всю цепочку обработки документов и соответствие полученного результата тестовым данным.",
        ],
      },
      {
        title: "Учитывать границы полученных результатов",
        paragraphs: [
          "Успешный тест подтверждает конкретное свойство системы в определённых условиях. Например, создание резервных копий не доказывает возможность полного восстановления, а производительность отдельного алгоритма не характеризует производительность всей системы.",
        ],
      },
    ],
    principlesConclusion:
      "Поэтому в описаниях своих проектов я разграничиваю реализованные возможности, результаты проверок и оставшиеся ограничения.",
    teamHeading: "Работа с командой и передача знаний",
    team: [
      "В проекте «Сити-ферма» прошёл путь от инженера до руководителя междисциплинарной студенческой команды, численность которой достигла 12 человек. Занимался распределением задач, проверкой результатов, координацией разработки и адаптацией новых участников.",
      "Для планирования работ и отслеживания задач внедрил Jira и Yandex Boards. Перед завершением проекта команда подготовила документацию и инструкции по дальнейшему обслуживанию оборудования.",
      "Работа преподавателем программирования и робототехники в PIXEL дала мне опыт объяснения технических концепций, подготовки сред разработки и диагностики возникающих во время занятий проблем.",
      "Также занимал должность заместителя председателя студенческого научного общества Московского Политеха, представлял университет на научных мероприятиях и участвовал в работе по вовлечению студентов в исследования.",
    ],
    researchHeading: "Исследования",
    researchIntroduction: [
      "Исследовательская деятельность дополняет мою инженерную практику: позволяет экспериментально оценивать решения, анализировать данные и определять границы применимости полученных результатов.",
      {
        before:
          "В бакалавриате занимался автоматизированными системами выращивания растений и применением компьютерного зрения для мониторинга аэропонного орошения. Среди результатов этой работы — научная статья, опубликованная в трудах конференции ",
        label: "IEEE UralCon 2026",
        path: "research/uralcon-aeroponic-nozzle-monitoring",
        after: ".",
      },
      "Текущее исследование в НИУ ВШЭ посвящено наблюдаемости многоагентных ИИ-систем. В рамках курсового проекта рассматриваю методы сбора, объединения и представления данных о действиях агентов и их взаимодействиях в ходе выполнения системы.",
    ],
    researchLinkLabel: "Архив исследований",
    educationHeading: "Образование",
    education: [
      {
        period: "2026 — настоящее время",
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
    recognitionHeading: "Награды и достижения",
    recognition: [
      {
        year: "2026",
        title: "«Финатлон»",
        distinction: "Лауреат II степени",
        context:
          "Международная научно-практическая конференция для молодых исследователей и специалистов в области устойчивого развития, инвестиций и финансовых рисков.",
      },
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
    ],
    mentionsHeading: "Публикации в СМИ и на сайтах университетов",
    mentions: [
      {
        date: "14 февраля 2025",
        source: "Московский Политех",
        title:
          "Студент Сергей Галиченко: «Интерес к науке возник, когда я столкнулся с явлением триболюминесценции»",
        titleLanguage: "ru",
        context:
          "Интервью о научной деятельности, проекте «Сити-ферма» и техническом наставничестве.",
        link: {
          label: "Читать интервью",
          url: "https://mospolytech.ru/news/student-sergey-galichenko-interes-k-nauke-voznik-kogda-ya-stolknulsya-s-yavleniem-tribolyuminestsents/",
        },
      },
      {
        date: "4 апреля 2024",
        source: "Российский государственный гуманитарный университет",
        title:
          "В РГГУ прошел круглый стол по теме «Студенческая наука в РГГУ: традиции и новации исследовательских школ» в рамках Гуманитарных чтений РГГУ «Корни и крона»",
        titleLanguage: "ru",
        context:
          "Материал о мероприятии, на котором я представил доклад о вовлечении студентов в науку через встречи с молодыми учёными.",
        link: {
          label: "Подробнее о мероприятии",
          url: "https://www.rsuh.ru/news/sovet-molodykh-uchenykh-rggu/v-rggu-proshel-kruglyy-stol-po-teme-studencheskaya-nauka-v-rggu-traditsii-i-novatsii-issledovatelskikh-shkol-v-ramkakh-gumanitarnykh-chteniy-rggu-korni-i-krona/",
        },
      },
      {
        date: "21 апреля 2023",
        source: "Московский Политех",
        title:
          "Молодые ученые Московского Политеха презентовали разработку на научной конференции",
        titleLanguage: "ru",
        context:
          "Материал об одном из моих первых инженерных исследований, представленном на конференции «Гагаринские чтения» в Московском авиационном институте.",
        link: {
          label: "Читать материал о конференции",
          url: "https://mospolytech.ru/news/molodye-uchenye-moskovskogo-politekha-prezentovali-razrabotku-na-nauchnoy-konferentsii/",
        },
      },
    ],
  },
};
