// src/types/content.ts

export interface LocalizedField {
  en: string;
  pt: string;
}

export interface SkillItem {
  name: string;
  url?: string;
}

export interface SkillCategory {
  name: LocalizedField;
  items: SkillItem[];
}

export interface Job {
  company: string;
  period: string;
  url?: string;
  logo?: string;
  location: LocalizedField;
  role: LocalizedField;
  description: LocalizedField;
  skills: string[];
}

export interface Metric {
  value: LocalizedField;
  label: LocalizedField;
}

export interface Project {
  slug: string;
  kind?: "case-study" | "project";
  org?: string;
  metrics?: Metric[];
  title: LocalizedField;
  description: LocalizedField;
  fullDescription: { en: string[]; pt: string[] };
  features: { en: string[]; pt: string[] };
  coverImage?: string;
  gallery?: string[];
  tech: string[];
  github?: string | null;
  link?: string | null;
}

export interface EducationItem {
  institution: string;
  url: string;
  logo: string;
  degree: LocalizedField;
  status: LocalizedField;
  graduation: LocalizedField;
  description: LocalizedField;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface Diagram {
  src: { en: string; pt: string };
  alt: LocalizedField;
  caption: LocalizedField;
}

export interface Track {
  title: string;
  artist: string;
  src: string;
  license: string;
  creditUrl?: string;
}

export type UiKey =
  | "themeToLight" | "themeToDark" | "language" | "menuOpen" | "menuClose"
  | "player" | "play" | "pause" | "next" | "volume" | "mute" | "unmute" | "dagSuccess" | "runGrid" | "music";

export interface RawContent {
  nav: {
    work: LocalizedField;
    howIBuild: LocalizedField;
    experience: LocalizedField;
    contact: LocalizedField;
  };
  hero: {
    role: LocalizedField;
    headline: LocalizedField;
    badge: LocalizedField;
    cta: LocalizedField;
    downloadCv: LocalizedField;
    photo: string;
    cvPath: { en: string; pt: string };
  };
  impact: {
    title: LocalizedField;
    items: Metric[];
  };
  about: {
    title: LocalizedField;
    summary: LocalizedField;
  };
  skills: {
    title: LocalizedField;
    categories: SkillCategory[];
  };
  experience: {
    title: LocalizedField;
    jobs: Job[];
  };
  projects: {
    title: LocalizedField;
    viewMore: LocalizedField;
    viewLess: LocalizedField;
    backToProjects: LocalizedField;
    overview: LocalizedField;
    keyFeatures: LocalizedField;
    gallery: LocalizedField;
    techStack: LocalizedField;
    liveDemo: LocalizedField;
    notFound: LocalizedField;
    items: Project[];
  };
  education: {
    title: LocalizedField;
    items: EducationItem[];
    certifications: Certification[];
  };
  contact: {
    title: LocalizedField;
    send: LocalizedField;
    availability: LocalizedField;
    cvEn: LocalizedField;
    cvPt: LocalizedField;
    email: string;
    linkedin: string;
    github: string;
  };
  howIBuild: {
    title: LocalizedField;
    intro: LocalizedField;
    diagrams: Diagram[];
  };
  audio: {
    tracks: Track[];
  };
  ui: Record<UiKey, LocalizedField>;
}
