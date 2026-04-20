export interface NavItem {
  name: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface TechItem {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'other' | 'Skills';
  proficiency?: number; // 0-100
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
  skills: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  duration: string;
  description: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
  credential: string;
  link: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  features?: string[];
  keyDeliverables?: string[];
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

export interface AboutMe {
  name: string;
  title: string;
  location: string;
  description: string;
  resumeUrl: string;
}
