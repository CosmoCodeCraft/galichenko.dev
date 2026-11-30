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
  links: CvLink[];
}

export interface CvExperience {
  organization: string;
  role: string;
  period: CvPeriod;
  bullets: string[];
}

export interface CvEducation {
  institution: string;
  degree: string;
  period: CvPeriod;
  programmeUrl: string;
  distinction?: string;
}

export interface CvContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  professionalTitle: string;
  pdfPath?: string;
  pdfLabel: string;
  pdfUnavailableLabel: string;
  summaryHeading: string;
  summary: string;
  skillsHeading: string;
  skills: Array<{ label: string; items: string[] }>;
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
} satisfies Record<string, CvPeriod>;

export const cvContent: Partial<Record<Locale, CvContent>> = {
  en: {
    metaTitle: "Sergey Galichenko — DevOps & Systems Integration Engineer",
    metaDescription:
      "Sergey Galichenko is a System and Software Engineering MSc student at HSE University focused on DevOps and systems integration, with experience in Kubernetes, CI automation and observability.",
    title: "Resume",
    professionalTitle: "DevOps & Systems Integration Engineer",
    pdfPath: "/files/sergey-galichenko-resume.pdf",
    pdfLabel: "Download PDF",
    pdfUnavailableLabel: "PDF coming soon",
    summaryHeading: "Summary",
    summary:
      "System and Software Engineering MSc student at HSE University focused on DevOps and systems integration. Hands-on experience integrating distributed services in Kubernetes environments, configuring infrastructure dependencies, automating CI workflows and monitoring system behaviour. Background in embedded systems, applied research and multidisciplinary project leadership.",
    skillsHeading: "Technical Skills",
    skills: [
      {
        label: "Infrastructure & Orchestration",
        items: [
          "Linux",
          "Docker",
          "Docker Compose",
          "Kubernetes (k3s)",
          "Helm",
        ],
      },
      {
        label: "CI/CD & Automation",
        items: ["Git", "GitHub Actions", "GHCR", "Bash"],
      },
      {
        label: "Networking & Integration",
        items: [
          "TCP/IP",
          "HTTP",
          "REST",
          "gRPC",
          "AMQP",
          "WebSocket",
          "service discovery",
        ],
      },
      {
        label: "Data & Messaging",
        items: ["PostgreSQL", "RabbitMQ", "S3-compatible storage (RustFS)"],
      },
      {
        label: "Observability",
        items: ["Prometheus", "Grafana", "Loki", "Alloy"],
      },
      {
        label: "Identity & Security",
        items: ["Keycloak", "OIDC", "SSH", "Nginx", "UFW", "fail2ban"],
      },
      { label: "Programming", items: ["Python", "C/C++"] },
      {
        label: "Embedded Systems",
        items: ["Raspberry Pi", "ESP32", "ATmega328P", "UART"],
      },
    ],
    projectsHeading: "Projects",
    projects: [
      {
        title: "SIRD — Distributed Document Recognition System",
        context:
          "DevOps & Systems Integration Engineer · HSE University team project",
        period: periods.sird,
        bullets: [
          "Integrated application services with PostgreSQL, RabbitMQ, S3-compatible storage and Keycloak in a two-node k3s environment using Helm.",
          "Contributed four merged pull requests establishing backend CI and container image publishing through GitHub Actions and GHCR.",
          "Diagnosed service-contract, networking and deployment-configuration issues; verified end-to-end document recognition before and after infrastructure recovery.",
          "Configured metrics collection in Prometheus, deployed Grafana, and contributed to rolling out Loki and Alloy for infrastructure logging.",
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
        links: [{ label: "View SIRD project", path: "projects/sird" }],
      },
      {
        title: "City Farm",
        context: "Engineer, later Project Lead · Moscow Polytechnic University",
        period: periods.cityFarm,
        bullets: [
          "Rebuilt and hardened a Raspberry Pi Linux server after identifying security issues; configured SSH key authentication, UFW, fail2ban and Nginx.",
          "Integrated ATmega328P and ESP32 control components with Raspberry Pi systems and implemented local web-based equipment control.",
          "Led a multidisciplinary student team that grew to 12 people across control-system development, experiments, integration and project delivery.",
          "Automated experimental log processing, statistical analysis and graph generation with Python.",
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
          { label: "View City Farm project", path: "projects/city-farm" },
        ],
      },
      {
        title: "Computer Vision for Aeroponic Irrigation Monitoring",
        context: "Developer & Researcher · Moscow Polytechnic University",
        period: periods.vision,
        bullets: [
          "Developed a three-level monitoring architecture separating embedded equipment control, image processing and supervisory diagnostics.",
          "Implemented a C++/OpenCV analysis pipeline and experimentally evaluated six image descriptors across 44 irrigation cycles.",
          "Evaluated processing performance on Raspberry Pi 4, demonstrating compatibility of individual processing branches with a 30 FPS target.",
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
        ],
      },
    ],
    experienceHeading: "Experience",
    experience: [
      {
        organization: "PIXEL Programming & Robotics School",
        role: "Programming Teacher",
        period: periods.pixel,
        bullets: [
          "Taught programming and robotics to children and teenagers in small groups, prepared development environments and troubleshot software, dependency and network issues during classes.",
        ],
      },
      {
        organization: "Moscow Polytechnic University",
        role: "Engineering & Technical Staff · Core R&D Project Team",
        period: periods.universityResearch,
        bullets: [
          "Worked as a member of the core team delivering a university R&D project within the engineering and technical staff.",
          "Automated repetitive data-processing and document workflows with Python, reducing manual work in recurring university processes.",
        ],
      },
    ],
    educationHeading: "Education",
    education: [
      {
        institution: "HSE University — Faculty of Computer Science",
        degree: "MSc, System and Software Engineering",
        period: periods.hse,
        programmeUrl: "https://www.hse.ru/en/ma/se/",
      },
      {
        institution: "Moscow Polytechnic University",
        degree:
          "BSc, Control in Technical Systems — Electronic Control Systems",
        period: periods.polytech,
        programmeUrl:
          "https://mospolytech.ru/postupayushchim/programmy-obucheniya/elektronnye-sistemy-upravleniya/",
        distinction: "Graduated with honours",
      },
    ],
    recognitionHeading: "Selected Recognition",
    recognition: [
      "Alfa-Future Scholarships — Winner, 2025",
      "PIK Award — Person of the Year in Research, 2025",
    ],
  },
  ru: {
    metaTitle:
      "Сергей Галиченко — DevOps-инженер и инженер по системной интеграции",
    metaDescription:
      "Сергей Галиченко — магистрант программы «Системная и программная инженерия» НИУ ВШЭ, специализируется на DevOps и системной интеграции, имеет опыт работы с Kubernetes, автоматизацией CI и наблюдаемостью.",
    title: "Резюме",
    professionalTitle: "DevOps-инженер и инженер по системной интеграции",
    pdfPath: "/files/sergey-galichenko-resume.pdf",
    pdfLabel: "Скачать PDF (EN)",
    pdfUnavailableLabel: "PDF готовится",
    summaryHeading: "Профессиональный профиль",
    summary:
      "Магистрант программы «Системная и программная инженерия» НИУ ВШЭ. Основные направления работы — DevOps и системная интеграция. Имею практический опыт интеграции распределённых сервисов в среде Kubernetes, настройки инфраструктуры, автоматизации CI и мониторинга работы систем. Предыдущий опыт включает встраиваемые системы, прикладные исследования и руководство междисциплинарными проектами.",
    skillsHeading: "Технические навыки",
    skills: [
      {
        label: "Инфраструктура и оркестрация",
        items: [
          "Linux",
          "Docker",
          "Docker Compose",
          "Kubernetes (k3s)",
          "Helm",
        ],
      },
      {
        label: "CI/CD и автоматизация",
        items: ["Git", "GitHub Actions", "GHCR", "Bash"],
      },
      {
        label: "Сети и интеграция",
        items: [
          "TCP/IP",
          "HTTP",
          "REST",
          "gRPC",
          "AMQP",
          "WebSocket",
          "обнаружение сервисов",
        ],
      },
      {
        label: "Хранение данных и обмен сообщениями",
        items: ["PostgreSQL", "RabbitMQ", "S3-совместимое хранилище (RustFS)"],
      },
      {
        label: "Наблюдаемость",
        items: ["Prometheus", "Grafana", "Loki", "Alloy"],
      },
      {
        label: "Управление идентификацией и доступом, безопасность",
        items: ["Keycloak", "OIDC", "SSH", "Nginx", "UFW", "fail2ban"],
      },
      {
        label: "Программирование",
        items: ["Python", "C/C++"],
      },
      {
        label: "Встраиваемые системы",
        items: ["Raspberry Pi", "ESP32", "ATmega328P", "UART"],
      },
    ],
    projectsHeading: "Проекты",
    projects: [
      {
        title: "SIRD — распределённая система распознавания документов",
        context:
          "DevOps-инженер и инженер по системной интеграции · Командный проект НИУ ВШЭ",
        period: periods.sird,
        bullets: [
          "Интегрировал прикладные сервисы с PostgreSQL, RabbitMQ, S3-совместимым хранилищем и Keycloak в двухузловой среде k3s с использованием Helm.",
          "Настроил CI для серверных компонентов и публикацию контейнерных образов через GitHub Actions и GHCR. Четыре моих pull request были приняты в проект.",
          "Диагностировал проблемы контрактов сервисов, сетевого взаимодействия и конфигурации развёртывания; проверил сквозное распознавание документов до и после восстановления инфраструктуры.",
          "Настроил сбор метрик в Prometheus, развернул Grafana и участвовал во внедрении Loki и Alloy для сбора инфраструктурных журналов.",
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
        context:
          "Инженер, впоследствии руководитель проекта · Московский Политех",
        period: periods.cityFarm,
        bullets: [
          "Заново развернул Linux-сервер на Raspberry Pi после выявления проблем безопасности и повысил защищённость окружения; настроил аутентификацию по SSH-ключам, UFW, fail2ban и Nginx.",
          "Интегрировал компоненты управления на базе ATmega328P и ESP32 с системами Raspberry Pi, реализовал локальное управление оборудованием через веб-интерфейс.",
          "Руководил междисциплинарной студенческой командой, выросшей до 12 человек. Команда занималась разработкой систем управления, экспериментами, интеграцией и реализацией проекта.",
          "Автоматизировал обработку экспериментальных журналов, статистический анализ и построение графиков с помощью Python.",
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
          "Разработал трёхуровневую архитектуру мониторинга, разделяющую встраиваемое управление оборудованием, обработку изображений и диспетчерскую диагностику.",
          "Реализовал конвейер анализа изображений на C++ и OpenCV, экспериментально исследовал шесть показателей на данных 44 циклов орошения.",
          "Оценил производительность обработки на Raspberry Pi 4 и подтвердил соответствие отдельных ветвей обработки целевой частоте 30 кадров/с.",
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
            label: "Подробнее о проекте по компьютерному зрению",
            path: "projects/vision",
          },
        ],
      },
    ],
    experienceHeading: "Опыт работы",
    experience: [
      {
        organization: "Школа программирования и робототехники PIXEL",
        role: "Преподаватель программирования",
        period: periods.pixel,
        bullets: [
          "Преподавал программирование и робототехнику детям и подросткам в небольших группах, настраивал среды разработки и устранял проблемы с программным обеспечением, зависимостями и сетевым подключением во время занятий.",
        ],
      },
      {
        organization: "Московский Политех",
        role: "Инженерно-технический персонал · Основная команда проекта НИОКР",
        period: periods.universityResearch,
        bullets: [
          "Работал в составе инженерно-технического персонала, в основной команде университетского проекта НИОКР.",
          "Автоматизировал повторяющиеся задачи по обработке данных и работе с документами с помощью Python, сокращая объём ручной работы в регулярных процессах университета.",
        ],
      },
    ],
    educationHeading: "Образование",
    education: [
      {
        institution: "НИУ ВШЭ — Факультет компьютерных наук",
        degree: "Магистратура, «Системная и программная инженерия»",
        period: periods.hse,
        programmeUrl: "https://www.hse.ru/ma/se/",
      },
      {
        institution: "Московский Политех",
        degree:
          "Бакалавриат, «Управление в технических системах» — «Электронные системы управления»",
        period: periods.polytech,
        programmeUrl:
          "https://mospolytech.ru/postupayushchim/programmy-obucheniya/elektronnye-sistemy-upravleniya/",
        distinction: "Диплом с отличием",
      },
    ],
    recognitionHeading: "Награды и достижения",
    recognition: [
      "Стипендиальная программа «Альфа-Будущее» — победитель, 2025",
      "Премия «ПИК» — «Персона года в научно-исследовательской деятельности», 2025",
    ],
  },
};
