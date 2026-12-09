import { LucideIcon } from "lucide-react";
import { IconType } from "react-icons";

export interface Skill {
  name: string;
  icon: LucideIcon | IconType | any;
  color: string;
  category?: "qa" | "automation" | "engineering";
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  icon: LucideIcon | IconType | any;
  logo: string;
  achievements: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  result: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  color: string;
  link: string;
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
}
