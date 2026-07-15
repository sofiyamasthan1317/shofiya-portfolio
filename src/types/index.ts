export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  role: string
  duration: string
  status: string
  category: string
  technologies: string[]
  features: string[]
  challenges: string[]
  solutions: string[]
  gallery: GalleryItem[]
  github?: string
  liveDemo?: string
  caseStudy?: string
  featured?: boolean
}

export interface GalleryItem {
  type: 'desktop' | 'mobile' | 'dashboard'
  alt: string
  src: string
}

export interface ProjectsHeaderData {
  badge: string
  heading: string
  description: string
}

export interface BlogPost {
  slug: string
  title: string
  summary: string
  publishedAt: string
  tags: string[]
  readingTime: number
}

export interface NavItem {
  label: string
  href: string
  /** Section id for single-page anchor scrolling (without #) */
  sectionId?: string
}

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'twitter' | 'mail'
}

export interface HighlightItem {
  icon: string
  value: string
  label: string
  description: string
}

export interface InfoItem {
  label: string
  value: string
  icon: string
}

export interface StrengthItem {
  icon: string
  title: string
  description: string
}

export interface AboutData {
  badge: string
  heading: string
  subheading: string
  paragraphs: string[]
  imageSrc: string
  imageAlt: string
  name: string
  role: string
  experience: string
  location: string
  availability: string
  highlights: HighlightItem[]
  info: InfoItem[]
  strengths: StrengthItem[]
  projectsHref: string
  contactHref: string
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'

export interface SkillItem {
  name: string
  icon: string        // lucide icon name OR svg key
  level: SkillLevel
  description: string
}

export interface SkillCategory {
  id: string
  icon: string
  title: string
  description: string
  skills: SkillItem[]
}

export interface LearningItem {
  name: string
  icon: string
  description: string
}

export interface SkillsData {
  badge: string
  heading: string
  description: string
  categories: SkillCategory[]
  learning: LearningItem[]
}

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Internship"
  | "Contract"
  | "Freelance";

export interface ExperienceProject {
  id: string;
  name: string;
  fullName: string;
  role: string;
  description: string;
  contribution: string;
  responsibilities: string[];
  technologies: string[];
  screenshots: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  logo?: string;

  role: string;
  type: EmploymentType;

  startDate: string;
  endDate: string;

  location: string;

  summary: string;

  responsibilities: string[];
  achievements: string[];
  tech: string[];

  current?: boolean;

  // NEW
  projects?: ExperienceProject[];
}

export interface ExperienceData {
  badge: string;
  heading: string;
  description: string;
  items: ExperienceItem[];
}
export interface HeroData {
  greeting: string
  name: string
  titles: string[]
  description: string
  availability: string
  location: string
  experience: string
  role: string
  resumeUrl: string
  projectsHref: string
  imageSrc: string
  imageAlt: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  duration: string
  description: string
  icon: string
  gpa: string | null
  location: string
  highlights: string[]
}

export interface EducationData {
  badge: string
  heading: string
  description: string
  items: EducationItem[]
}

export interface CertificationItem {
  id: string
  name: string
  organization: string
  date: string
  credentialUrl?: string
  icon: string
}

export interface CertificationData {
  badge: string
  heading: string
  description: string
  items: CertificationItem[]
}

export interface AchievementItem {
  id: string
  title: string
  value: string
  description: string
  icon: string
}

export interface AchievementData {
  badge: string
  heading: string
  description: string
  items: AchievementItem[]
}

export interface LanguageItem {
  id: string
  name: string
  level: string
  description: string
  icon: string
}

export interface LanguageData {
  badge: string
  heading: string
  description: string
  items: LanguageItem[]
}

export interface InterestItem {
  id: string
  title: string
  description: string
  icon: string
}

export interface InterestData {
  badge: string
  heading: string
  description: string
  items: InterestItem[]
}

export interface GitHubStatsData {
  badge: string
  heading: string
  description: string
  stats: {
    repositories: number
    contributions: number
    stars: number
  }
}

export interface ContactInfo {
  email: string
  phone: string
  location: string
  availability: string
}

export interface ContactData {
  badge: string
  heading: string
  description: string
  info: ContactInfo
  socials: SocialLink[]
}

export interface FooterData {
  logoText: string
  tagline: string
  copyright: string
  builtWith: string[]
}
