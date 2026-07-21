import { SkillCategory, Project, ExperienceItem, EducationItem, SocialLink } from "@/types";

export const personalInfo = {
  name: "Nasran",
  lastName: "Chedaoh",
  role: "Full Stack Developer",
  age: 22,
  tagline: "I build fast, clean, and thoughtful web experiences.",
  typingWords: [
    "Full Stack Developer",
    "React & Next.js Engineer",
    "UI/UX Enthusiast",
    "Problem Solver",
  ],
  about:
    "นักศึกษาชั้นปีที่ 4 สาขาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์เทคโนโลยีและการเกษตร มหาวิทยาลัยราชภัฏยะลา มีความสามารถในการทำงานเป็นทีมพัฒนาเว็บและแอปพลิเคชันสมัยใหม่ มีทัศนคติที่ดีในการเรียนรู้สิ่งใหม่ พร้อมเรียนรู้และพัฒนาตนเองอย่างต่อเนื่อง",
  location: "อ.แว้ง จ.นราธิวาส",
  education: "มหาวิทยาลัยราชภัฏยะลา — วิทยาการคอมพิวเตอร์",
  careerGoal:
    "มุ่งมั่นเป็น Full Stack Developer มืออาชีพ พัฒนาผลิตภัณฑ์ดิจิทัลที่มีคุณภาพ ใช้งานได้จริง และสร้างผลกระทบเชิงบวกต่อผู้ใช้งาน",
  email: "406659022@yru.ac.th",
  phone: "092-627-4393",
};

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/nasran5011ran", icon: "github" },
  { name: "Facebook", url: "https://www.facebook.com/ran.nnn.295071/", icon: "facebook" },
  { name: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin" },
  { name: "Instagram", url: "https://instagram.com/", icon: "instagram" },
  { name: "Email", url: "mailto:406659022@yru.ac.th", icon: "mail" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: "javascript", level: 90 },
      { name: "TypeScript", icon: "typescript", level: 85 },
      { name: "PHP", icon: "php", level: 80 },
      { name: "Python", icon: "python", level: 75 },
      { name: "Dart", icon: "dart", level: 65 },
      { name: "SQL", icon: "database", level: 80 },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React", icon: "react", level: 90 },
      { name: "Next.js", icon: "nextjs", level: 88 },
      { name: "Tailwind CSS", icon: "tailwindcss", level: 92 },
      { name: "HTML5", icon: "html5", level: 95 },
      { name: "CSS3", icon: "css3", level: 90 },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: "nodejs", level: 82 },
      { name: "Express", icon: "express", level: 78 },
      { name: "Laravel", icon: "laravel", level: 85 },
      { name: "MySQL", icon: "mysql", level: 85 },
      { name: "MongoDB", icon: "mongodb", level: 75 },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: "git", level: 88 },
      { name: "GitHub", icon: "github", level: 88 },
      { name: "VS Code", icon: "vscode", level: 95 },
      { name: "Figma", icon: "figma", level: 70 },
      { name: "XAMPP", icon: "xampp", level: 80 },
      { name: "Docker", icon: "docker", level: 60 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "mobile-shop",
    title: "เว็บไซต์ขายอุปกรณ์มือถือ",
    year: "2567",
    description:
      "พัฒนาเว็บอีคอมเมิร์ซขายอุปกรณ์มือถือด้วยสถาปัตยกรรม Laravel (MVC) รองรับตะกร้าสินค้า ระบบสั่งซื้อ และระบบสมาชิกแบบครบวงจร",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap", "Blade"],
    category: "ecommerce",
    gradient: "from-primary to-secondary",
  },
  {
    id: "fall-detection",
    title: "ระบบตรวจจับการล้มด้วย AI",
    year: "2568",
    description:
      "พัฒนาระบบตรวจจับการล้มแบบ Real-time ด้วย Computer Vision พร้อมบันทึกภาพและวิดีโออัตโนมัติ และแสดงผลผ่าน Web Dashboard",
    tech: ["Python", "Computer Vision", "OpenCV", "Dashboard"],
    category: "ai",
    gradient: "from-accent to-primary",
  },
  {
    id: "shopee-clone",
    title: "ShopeeClone — เว็บอีคอมเมิร์ซ",
    year: "2568",
    description:
      "พัฒนาเว็บอีคอมเมิร์ซที่มีระบบตะกร้าสินค้า สั่งซื้อ และแสดงผลข้อมูลสินค้าด้วยสถาปัตยกรรม Role-based Access Control",
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL", "NextAuth.js"],
    category: "ecommerce",
    gradient: "from-secondary to-accent",
  },
  {
    id: "e-leave",
    title: "E-Leave Plus Budee",
    year: "2569",
    description:
      "ระบบยื่นคำขอลาออนไลน์พร้อม AI Chatbot สำหรับพนักงาน จัดการการอนุมัติและติดตามสถานะ ออกแบบฐานข้อมูลและ Workflow การอนุมัติ พร้อม AI Chatbot ผ่าน LINE Official Account",
    tech: ["Next.js", "AI Chatbot", "LINE API", "Workflow"],
    category: "system",
    gradient: "from-primary via-secondary to-accent",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "student-org",
    title: "ทีมงานองค์การบริหารนักศึกษา",
    period: "พ.ศ. 2567 - 2568",
    description:
      "ร่วมบริหารกิจกรรมนักศึกษา วางแผนและประสานงานโครงการต่าง ๆ ภายในมหาวิทยาลัย",
  },
  {
    id: "team4innovator",
    title: "Deep South TEAM4INNOVATOR 2025",
    period: "2568",
    description:
      "ออกแบบและนำเสนอนวัตกรรมไอทีเพื่อการพัฒนาอย่างยั่งยืน ร่วมกับทีมงานในพื้นที่ภาคใต้ชายแดน",
  },
];

export const education: EducationItem[] = [
  {
    id: "university",
    school: "มหาวิทยาลัยราชภัฏยะลา",
    degree: "ปริญญาตรี สาขาวิชาวิทยาการคอมพิวเตอร์",
    period: "พ.ศ. 2566 - ปัจจุบัน",
    detail: "GPAX 3.18",
  },
  {
    id: "highschool",
    school: "โรงเรียนธรรมวิทยามูลนิธิ",
    degree: "สายการเรียน ศิลป์-คำนวณ",
    period: "พ.ศ. 2560 - 2566",
    detail: "GPAX 3.57",
  },
];
