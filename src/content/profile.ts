import type { Locale } from "../i18n";
export interface Experience {
  id: string;
  locale: Locale;
  role: string;
  organization: string;
  startDate?: string;
  endDate?: string;
}
export interface Education {
  id: string;
  locale: Locale;
  institution: string;
  programme: string;
  startDate?: string;
  endDate?: string;
}
export interface Achievement {
  id: string;
  locale: Locale;
  title: string;
  date?: string;
  evidenceUrl?: string;
}
export const experiences: Experience[] = [
  {
    id: "pixel",
    locale: "en",
    role: "Programming Teacher",
    organization: "PIXEL Programming & Robotics School",
    startDate: "2025-12",
    endDate: "2026-08",
  },
  {
    id: "automation",
    locale: "en",
    role: "Engineering & Technical Staff · Core R&D Project Team",
    organization: "Moscow Polytechnic University",
  },
  {
    id: "pixel",
    locale: "ru",
    role: "Преподаватель программирования",
    organization: "Школа программирования и робототехники PIXEL",
    startDate: "2025-12",
    endDate: "2026-08",
  },
  {
    id: "automation",
    locale: "ru",
    role: "Инженерно-технический персонал · Основная команда проекта НИОКР",
    organization: "Московский Политех",
  },
];
export const education: Education[] = [
  {
    id: "hse",
    locale: "en",
    institution: "HSE University",
    programme: "System and Software Engineering MSc",
  },
];
export const achievements: Achievement[] = [];
