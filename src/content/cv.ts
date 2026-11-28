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
        period: { start: "2026-09", end: "2026-10" },
        bullets: [
          "Integrated application services with PostgreSQL, RabbitMQ, S3-compatible storage and Keycloak in a two-node k3s environment using Helm.",
          "Contributed four merged pull requests establishing backend CI and container image publishing through GitHub Actions and GHCR.",
          "Diagnosed service-contract, networking and deployment-configuration issues; verified end-to-end document recognition before and after infrastructure recovery.",
          "Configured operational metrics with Prometheus and Grafana and contributed to a Loki/Alloy logging rollout.",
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
        context: "Engineer → Project Lead · Moscow Polytechnic University",
        period: { start: "2023-02", end: "2025-06" },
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
        period: { start: "2025-01", end: "2026-06" },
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
        period: { start: "2025-12", end: "2026-08" },
        bullets: [
          "Taught programming and robotics to children and teenagers in small groups, prepared development environments and troubleshot software, dependency and network issues during classes.",
        ],
      },
      {
        organization: "Moscow Polytechnic University",
        role: "Engineering & Technical Staff · Core R&D Project Team",
        period: { start: "2023-09", end: "2024-11" },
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
        period: { start: "2026", present: true },
        programmeUrl: "https://www.hse.ru/en/ma/se/",
      },
      {
        institution: "Moscow Polytechnic University",
        degree:
          "BSc, Control in Technical Systems — Electronic Control Systems",
        period: { start: "2022", end: "2026" },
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
};
