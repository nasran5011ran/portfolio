import {
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiPython,
  SiDart,
  SiMysql,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiDocker,
  SiFacebook,
  SiInstagram,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { FaDatabase, FaServer } from "react-icons/fa";
import { Mail } from "lucide-react";
import { ComponentType } from "react";

type IconComponent = ComponentType<{ size?: number | string; className?: string }>;

export const skillIconMap: Record<string, IconComponent> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  php: SiPhp,
  python: SiPython,
  dart: SiDart,
  database: FaDatabase,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwindcss: SiTailwindcss,
  html5: SiHtml5,
  css3: SiCss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  laravel: SiLaravel,
  mysql: SiMysql,
  mongodb: SiMongodb,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  figma: SiFigma,
  xampp: FaServer,
  docker: SiDocker,
};

export const socialIconMap: Record<string, IconComponent> = {
  github: SiGithub,
  facebook: SiFacebook,
  linkedin: FaLinkedin,
  instagram: SiInstagram,
  mail: Mail,
};
