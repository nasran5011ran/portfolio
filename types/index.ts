export interface Skill {
  name: string;
  icon: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  tech: string[];
  category: "web" | "ai" | "ecommerce" | "system";
  github?: string;
  demo?: string;
  gradient: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  period: string;
  description: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  detail: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
