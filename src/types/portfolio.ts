export type ProjectCategory =
  | 'NLP & AI'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Full-Stack'
  | 'Systems'
  | 'Algorithms';

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
  mediaType?: 'image' | 'video';
  poster?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  primaryLanguage: string;
  complexity: string;
  featured: boolean;
  coverImage: string;
  screenshots?: ProjectScreenshot[];
  summary: string;
  problem: string;
  architecture: string;
  tradeoffs: string[];
  stack: string[];
  metrics: ProjectMetric[];
  codeTitle: string;
  codeLanguage: string;
  codeSnippet: string;
  repoUrl: string;
  demoUrl: string;
  architectureNodes: {
    label: string;
    detail: string;
  }[];
}

export interface EngineeringNote {
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
  codeTitle?: string;
  codeSnippet?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  location: string;
  coursework: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProfileInfo {
  name: string;
  roleKicker: string;
  headline: string;
  lead: string;
  location: string;
  phone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  availability: string;
  resumeNote: string;
}

export interface CoverAssetOption {
  id: string;
  label: string;
  src: string;
}
