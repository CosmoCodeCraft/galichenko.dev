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
        role: "Engineer → Project Lead",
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
      "I started in control systems, where software had to coordinate sensors, actuators, timing and physical processes. City Farm expanded that work into Linux administration, remote access, integration and project leadership.",
      "My bachelor research used computer vision as a diagnostic channel for an aeroponic system. The part most relevant to my current direction was the system architecture: separating deterministic control, edge processing and operator-level analysis, then validating the complete workflow experimentally.",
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
        distinction: "II-degree Laureate",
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
};
