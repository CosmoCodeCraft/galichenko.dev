import type { Locale } from "../i18n";

export interface CvPeriod {
  start: string;
  end?: string;
  present?: boolean;
}

export interface CvLink {
  label: string;
  path?: string;
  url?: string;
}

export interface CvProject {
  title: string;
  context: string;
  period: CvPeriod;
  bullets: string[];
  technologies: string[];
  result?: string;
  links: CvLink[];
}

export interface CvExperience {
  organization: string;
  role: string;
  period: CvPeriod;
  bullets: string[];
}

export interface CvEducation {
  heading?: string;
  institution: string;
  faculty?: string;
  degree: string;
  period: CvPeriod;
  programmeUrl?: string;
  details?: string;
  distinction?: string;
}

export interface CvContent {
  metaTitle: string;
  metaDescription: string;
  professionalTitle: string;
  location: string;
  pdfLabels: Record<Locale, string>;
  summaryHeading: string;
  summary: string[];
  skillsHeading: string;
  skills: Array<{ label: string; items: string[] }>;
  additionalSkillsHeading: string;
  additionalSkills: CvContent["skills"];
  projectsHeading: string;
  projects: CvProject[];
  experienceHeading: string;
  experience: CvExperience[];
  educationHeading: string;
  education: CvEducation[];
  recognitionHeading: string;
  recognition: string[];
}

const periods = {
  sird: { start: "2026-09", end: "2026-10" },
  cityFarm: { start: "2023-02", end: "2025-06" },
  vision: { start: "2025-01", end: "2026-06" },
  pixel: { start: "2025-12", end: "2026-08" },
  universityResearch: { start: "2023-09", end: "2024-11" },
  hse: { start: "2026", present: true },
  polytech: { start: "2022", end: "2026" },
  retraining: { start: "2023", end: "2024" },
} satisfies Record<string, CvPeriod>;

export const resumeFiles = {
  en: "/files/sergey-galichenko-resume-en.pdf",
  ru: "/files/sergey-galichenko-resume-ru.pdf",
} satisfies Record<Locale, string>;

export const cvContent: Partial<Record<Locale, CvContent>> = {
  en: {
    metaTitle: "Sergey Galichenko — DevOps & Systems Integration Engineer",
    metaDescription:
      "Sergey Galichenko — DevOps & Systems Integration Engineer and HSE MSc student with hands-on experience in Linux administration, Kubernetes integration, CI automation and infrastructure monitoring.",
    professionalTitle: "DevOps & Systems Integration Engineer",
    location: "Moscow, Russia",
    pdfLabels: {
      en: "Download Resume (EN)",
      ru: "Download Resume (RU)",
    },
    summaryHeading: "Professional Summary",
    summary: [
      "Hands-on experience in Linux administration, service deployment and integration in Kubernetes, CI automation, infrastructure monitoring and troubleshooting.",
      "I am pursuing an MSc in System and Software Engineering at HSE University. My earlier experience includes control system development, data processing automation, applied research and multidisciplinary project leadership.",
    ],
    skillsHeading: "Technical Skills",
    skills: [
      {
        label: "Linux, Networking & Security",
        items: [
          "Linux (Debian)",
          "SSH",
          "Nginx",
          "UFW",
          "fail2ban",
          "TCP/IP",
          "DNS",
          "HTTP",
        ],
      },
      {
        label: "Containerisation & Orchestration",
        items: ["Docker", "Docker Compose", "Kubernetes (k3s)", "Helm"],
      },
      {
        label: "CI & Automation",
        items: ["Git", "GitHub Actions", "GHCR", "Bash", "Python"],
      },
      {
        label: "Observability",
        items: ["Prometheus", "Grafana", "Loki", "Alloy"],
      },
      {
        label: "Data & Integration",
        items: [
          "SQL",
          "PostgreSQL",
          "RabbitMQ",
          "S3 (RustFS)",
          "Keycloak",
          "OIDC",
        ],
      },
    ],
    additionalSkillsHeading: "Additional Technical Experience",
    additionalSkills: [
      {
        label: "Interfaces & Data Exchange",
        items: ["REST", "gRPC", "AMQP", "WebSocket"],
      },
      {
        label: "Programming & Computer Vision",
        items: ["C/C++", "OpenCV"],
      },
      {
        label: "Embedded Systems",
        items: ["Raspberry Pi", "ESP32", "ATmega328P", "UART"],
      },
    ],
    projectsHeading: "Engineering Projects",
    projects: [
      {
        title: "SIRD — Distributed Document Recognition System",
        context:
          "DevOps & Systems Integration Engineer · HSE University team project",
        period: periods.sird,
        bullets: [
          "Deployed a Kubernetes (k3s) cluster on two Debian virtual machines, configured persistent volumes, and set up PostgreSQL databases and access permissions. Integrated applications with RabbitMQ, RustFS S3-compatible storage and Keycloak using Helm.",
          "Automated Gradle checks and container image publishing to GHCR for three services using GitHub Actions. Four of my pull requests were merged into the project.",
          "Deployed Prometheus and Grafana, configured ServiceMonitor resources, and verified metrics collection from applications and RabbitMQ. Contributed to configuring Loki and Alloy for infrastructure logging.",
          "Diagnosed a communication issue between Process and OCR, identified a NetworkPolicy selector mismatch with Process pod labels, and corrected the configuration.",
          "Coordinated application and RabbitMQ configuration recovery following an incident during Helm release reinstallation. An end-to-end API test confirmed correct recognition of a synthetic test document.",
          "Enabled encryption of Kubernetes Secrets in k3s, created encrypted backups of the cluster datastore, and verified object writes and reads with SSE-S3 server-side encryption in RustFS.",
        ],
        technologies: [
          "Kubernetes",
          "Helm",
          "GitHub Actions",
          "PostgreSQL",
          "RabbitMQ",
          "Keycloak",
          "Prometheus",
          "Grafana",
        ],
        links: [
          {
            label: "View SIRD project",
            path: "projects/sird",
          },
        ],
      },
      {
        title: "City Farm",
        context: "Engineer, later Project Lead · Moscow Polytechnic University",
        period: periods.cityFarm,
        bullets: [
          "Hardened a Raspberry Pi Linux server by reinstalling the operating system and configuring Nginx, SSH key-based authentication, UFW and fail2ban.",
          "Established UART communication between an ATmega328P microcontroller and Raspberry Pi. Implemented local equipment control through an ESP32-hosted web interface.",
          "Automated experimental log processing, statistical calculations and graph generation using Python.",
          "Led a multidisciplinary student team that grew to 12 members, assigned tasks, reviewed results and coordinated component integration.",
          "Worked with the team to prepare equipment maintenance and troubleshooting instructions for future project participants.",
        ],
        technologies: [
          "Linux",
          "Raspberry Pi",
          "Nginx",
          "Python",
          "C/C++",
          "ESP32",
          "ATmega328P",
        ],
        links: [
          {
            label: "View City Farm project",
            path: "projects/city-farm",
          },
        ],
      },
      {
        title: "Computer Vision for Aeroponic Irrigation Monitoring",
        context: "Developer & Researcher · Moscow Polytechnic University",
        period: periods.vision,
        bullets: [
          "Designed a three-level architecture separating equipment control, image processing and the presentation of diagnostic information to the operator.",
          "Implemented an image analysis pipeline using C++ and OpenCV.",
          "Evaluated six diagnostic indicators on a dataset of 26,319 frames collected across 44 irrigation cycles. All six indicators revealed statistically significant differences between operating conditions with three and five active nozzles.",
          "Experimentally demonstrated that each evaluated processing branch, when tested individually on Raspberry Pi 4, met the target processing rate of 30 FPS using recorded Full HD frames.",
        ],
        technologies: [
          "C++",
          "OpenCV",
          "Python",
          "Raspberry Pi",
          "Embedded systems",
          "Statistical analysis",
        ],
        links: [
          {
            label: "View Computer Vision project",
            path: "projects/vision",
          },
          {
            label: "Research paper — IEEE Xplore",
            url: "https://doi.org/10.1109/UralCon71028.2026.11734852",
          },
        ],
        result:
          "The research resulted in a paper published in the proceedings of IEEE UralCon 2026.",
      },
    ],
    experienceHeading: "Professional Experience",
    experience: [
      {
        organization: "PIXEL Programming & Robotics School",
        role: "Programming Teacher",
        period: periods.pixel,
        bullets: [
          "Taught programming and robotics to children and teenagers in small groups. Set up development environments and resolved software, dependency and network connectivity issues during classes.",
        ],
      },
      {
        organization: "Moscow Polytechnic University",
        role: "Engineering & Technical Staff · R&D Project",
        period: periods.universityResearch,
        bullets: [
          "Collected and organised data on approximately 1,000 universities across CIS countries in Excel.",
          "Worked with relational databases and used Python and SQL for data retrieval and statistical calculations.",
        ],
      },
    ],
    educationHeading: "Education",
    education: [
      {
        institution: "HSE University",
        faculty: "Faculty of Computer Science",
        degree: "MSc, System and Software Engineering",
        period: periods.hse,
        programmeUrl: "https://www.hse.ru/en/ma/se/",
        details:
          "My current coursework project focuses on collecting and integrating telemetry on agent actions and interactions in multi-agent AI systems.",
      },
      {
        institution: "Moscow Polytechnic University",
        degree: "BSc, Control in Technical Systems",
        period: periods.polytech,
        programmeUrl:
          "https://mospolytech.ru/postupayushchim/programmy-obucheniya/elektronnye-sistemy-upravleniya/",
        details: "Specialisation: Electronic Control Systems",
        distinction: "Graduated with honours",
      },
      {
        heading: "Continuing Professional Education",
        institution: "Moscow Polytechnic University",
        degree: "Professional retraining in Python programming",
        period: periods.retraining,
      },
    ],
    recognitionHeading: "Selected Recognition",
    recognition: [
      "Alfa-Future Scholarship Programme — Winner, 2025.",
      "PIK Award — Person of the Year in Research, 2025.",
    ],
  },
  ru: {
    metaTitle:
      "Сергей Галиченко — DevOps-инженер и инженер по системной интеграции",
    metaDescription:
      "Сергей Галиченко — DevOps-инженер и инженер по системной интеграции, магистрант НИУ ВШЭ. Практический опыт администрирования Linux, интеграции сервисов в Kubernetes, автоматизации CI и мониторинга инфраструктуры.",
    professionalTitle: "DevOps-инженер и инженер по системной интеграции",
    location: "Москва",
    pdfLabels: {
      ru: "Скачать резюме (RU)",
      en: "Скачать резюме (EN)",
    },
    summaryHeading: "Профессиональный профиль",
    summary: [
      "Имею практический опыт администрирования Linux, развёртывания и интеграции сервисов в Kubernetes, автоматизации CI, мониторинга и диагностики инфраструктуры.",
      "Обучаюсь в магистратуре НИУ ВШЭ по программе «Системная и программная инженерия». Предыдущий опыт включает разработку систем управления, автоматизацию обработки данных, прикладные исследования и руководство междисциплинарной командой.",
    ],
    skillsHeading: "Технические навыки",
    skills: [
      {
        label: "Linux, сети и безопасность",
        items: [
          "Linux (Debian)",
          "SSH",
          "Nginx",
          "UFW",
          "fail2ban",
          "TCP/IP",
          "DNS",
          "HTTP",
        ],
      },
      {
        label: "Контейнеризация и оркестрация",
        items: ["Docker", "Docker Compose", "Kubernetes (k3s)", "Helm"],
      },
      {
        label: "CI и автоматизация",
        items: ["Git", "GitHub Actions", "GHCR", "Bash", "Python"],
      },
      {
        label: "Наблюдаемость",
        items: ["Prometheus", "Grafana", "Loki", "Alloy"],
      },
      {
        label: "Данные и интеграция",
        items: [
          "SQL",
          "PostgreSQL",
          "RabbitMQ",
          "S3 (RustFS)",
          "Keycloak",
          "OIDC",
        ],
      },
    ],
    additionalSkillsHeading: "Дополнительный технический опыт",
    additionalSkills: [
      {
        label: "Интерфейсы и обмен данными",
        items: ["REST", "gRPC", "AMQP", "WebSocket"],
      },
      {
        label: "Программирование и компьютерное зрение",
        items: ["C/C++", "OpenCV"],
      },
      {
        label: "Встраиваемые системы",
        items: ["Raspberry Pi", "ESP32", "ATmega328P", "UART"],
      },
    ],
    projectsHeading: "Инженерные проекты",
    projects: [
      {
        title: "SIRD — распределённая система распознавания документов",
        context:
          "DevOps-инженер и инженер по системной интеграции · Командный учебный проект НИУ ВШЭ",
        period: periods.sird,
        bullets: [
          "Развернул кластер Kubernetes (k3s) на двух виртуальных машинах Debian, настроил постоянные тома, базы данных и права доступа в PostgreSQL. Интегрировал приложения с RabbitMQ, S3-совместимым хранилищем RustFS и Keycloak через Helm.",
          "Автоматизировал проверки Gradle и публикацию контейнерных образов трёх сервисов в GHCR через GitHub Actions. Четыре моих pull request вошли в код проекта.",
          "Развернул Prometheus и Grafana, настроил ServiceMonitor и проверил сбор метрик приложений и RabbitMQ. Участвовал в настройке Loki и Alloy для сбора инфраструктурных журналов.",
          "При диагностике связи между Process и OCR выявил несоответствие селектора NetworkPolicy меткам подов Process и исправил конфигурацию.",
          "Координировал восстановление конфигурации приложений и RabbitMQ после сбоя при переустановке Helm-релизов. Сквозной API-тест подтвердил корректность распознавания синтетического тестового документа.",
          "Включил шифрование Secrets в k3s, создал зашифрованные резервные копии хранилища данных кластера и проверил запись и чтение объекта с серверным шифрованием SSE-S3 в RustFS.",
        ],
        technologies: [
          "Kubernetes",
          "Helm",
          "GitHub Actions",
          "PostgreSQL",
          "RabbitMQ",
          "Keycloak",
          "Prometheus",
          "Grafana",
        ],
        links: [
          {
            label: "Подробнее о проекте SIRD",
            path: "projects/sird",
          },
        ],
      },
      {
        title: "Сити-ферма",
        context: "Инженер, затем руководитель проекта · Московский Политех",
        period: periods.cityFarm,
        bullets: [
          "Повысил защищённость Linux-сервера на Raspberry Pi: переустановил ОС, настроил Nginx, SSH-доступ по ключам, UFW и fail2ban.",
          "Настроил взаимодействие ATmega328P с Raspberry Pi по UART. Реализовал локальное управление оборудованием через веб-интерфейс на ESP32.",
          "Автоматизировал обработку экспериментальных журналов, расчёт статистических показателей и построение графиков с помощью Python.",
          "Руководил междисциплинарной студенческой командой, численность которой достигла 12 человек. Распределял задачи, проверял результаты и координировал интеграцию компонентов.",
          "Совместно с командой подготовил инструкции по обслуживанию и диагностике оборудования для следующих участников проекта.",
        ],
        technologies: [
          "Linux",
          "Raspberry Pi",
          "Nginx",
          "Python",
          "C/C++",
          "ESP32",
          "ATmega328P",
        ],
        links: [
          {
            label: "Подробнее о проекте «Сити-ферма»",
            path: "projects/city-farm",
          },
        ],
      },
      {
        title: "Компьютерное зрение для мониторинга аэропонного орошения",
        context: "Разработчик и исследователь · Московский Политех",
        period: periods.vision,
        bullets: [
          "Разработал трёхуровневую архитектуру, разделяющую управление оборудованием, обработку изображений и представление диагностической информации оператору.",
          "Реализовал конвейер анализа изображений на C++ и OpenCV.",
          "Оценил шесть диагностических показателей на выборке из 26 319 кадров, полученных за 44 цикла орошения. Все шесть показателей выявили статистически значимые различия между режимами с тремя и пятью работающими форсунками.",
          "Экспериментально подтвердил, что производительность каждой исследованной ветви обработки на Raspberry Pi 4 в отдельности соответствует целевой частоте 30 кадров/с при работе с записанными кадрами Full HD.",
        ],
        technologies: [
          "C++",
          "OpenCV",
          "Python",
          "Raspberry Pi",
          "Встраиваемые системы",
          "Статистический анализ",
        ],
        links: [
          {
            label: "Подробнее о проекте",
            path: "projects/vision",
          },
          {
            label: "Научная публикация — IEEE Xplore",
            url: "https://doi.org/10.1109/UralCon71028.2026.11734852",
          },
        ],
        result:
          "По результатам исследования опубликована статья в трудах конференции IEEE UralCon 2026.",
      },
    ],
    experienceHeading: "Опыт работы",
    experience: [
      {
        organization: "Школа программирования и робототехники PIXEL",
        role: "Преподаватель программирования",
        period: periods.pixel,
        bullets: [
          "Преподавал программирование и робототехнику детям и подросткам в небольших группах. Настраивал среды разработки, устранял проблемы с программным обеспечением, зависимостями и сетевым подключением во время занятий.",
        ],
      },
      {
        organization: "Московский Политех",
        role: "Инженерно-технический персонал · Проект НИОКР",
        period: periods.universityResearch,
        bullets: [
          "Собрал и систематизировал в Excel данные примерно о 1 000 вузах СНГ.",
          "Работал с реляционными базами данных, использовал Python и SQL для выборки данных и статистических расчётов.",
        ],
      },
    ],
    educationHeading: "Образование",
    education: [
      {
        institution: "НИУ ВШЭ",
        faculty: "Факультет компьютерных наук",
        degree: "Магистратура, «Системная и программная инженерия»",
        period: periods.hse,
        programmeUrl: "https://www.hse.ru/ma/se/",
        details:
          "Курсовой проект посвящён сбору и объединению телеметрии о действиях и взаимодействиях агентов в многоагентных ИИ-системах.",
      },
      {
        institution: "Московский Политех",
        degree: "Бакалавриат, «Управление в технических системах»",
        period: periods.polytech,
        programmeUrl:
          "https://mospolytech.ru/postupayushchim/programmy-obucheniya/elektronnye-sistemy-upravleniya/",
        details: "Профиль: «Электронные системы управления»",
        distinction: "Диплом с отличием",
      },
      {
        heading: "Дополнительное профессиональное образование",
        institution: "Московский Политех",
        degree: "Профессиональная переподготовка по Python",
        period: periods.retraining,
      },
    ],
    recognitionHeading: "Избранные достижения",
    recognition: [
      "Победитель стипендиальной программы «Альфа-Будущее», 2025.",
      "Премия «ПИК» — «Персона года в научно-исследовательской деятельности», 2025.",
    ],
  },
};
