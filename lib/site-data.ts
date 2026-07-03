import {
  Award,
  BadgeInfo,
  BarChart3,
  Blocks,
  Bot,
  BriefcaseBusiness,
  Code2,
  Cpu,
  FileSpreadsheet,
  Flag,
  Globe2,
  Layers3,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageSquareCode,
  NotebookText,
  Package,
  Palette,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users2,
  Workflow
} from "lucide-react";

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Design", href: "#design" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" }
];

export const heroTitles = [
  "Computer Programmer",
  "ERPNext / Frappe Developer",
  "Freelance Web Developer",
  "IT Intern"
];

export const highlights = [
  { label: "Professional roles", value: 3, suffix: "" },
  { label: "Certifications", value: 4, suffix: "" },
  { label: "Core focus areas", value: 4, suffix: "" }
];

export const aboutBullets = [
  "Python",
  "PHP",
  "JavaScript",
  "ERPNext",
  "Frappe Framework",
  "Laravel",
  "Vue.js 3",
  "Tailwind CSS",
  "MySQL",
  "MariaDB",
  "REST APIs",
  "Workflow Automation",
  "RBAC",
  "Report & Print Formats",
  "UI/UX Design"
];

export const experienceEntries = [
  {
    role: "Computer Programmer",
    company: "Current employer not listed",
    period: "Feb 2025 - Present",
    type: "Professional Experience",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Built custom ERPNext/Frappe modules, workflow automation, REST APIs, reports, dashboards, and permission management to streamline business processes.",
      "Optimized application performance, resolved production issues, and collaborated with end users to continuously improve system functionality."
    ]
  },
  {
    role: "Freelance Web Developer",
    company: "Independent / Client work",
    period: "Oct 2024 - Jan 2025",
    type: "Professional Experience",
    icon: Globe2,
    responsibilities: [
      "Developed a web-based appointment system and queue management system using Laravel API and Vue.js.",
      "Implemented role-based authentication, QR code generation, and responsive user interfaces.",
      "Collaborated with clients to gather requirements and deliver customized software solutions."
    ]
  },
  {
    role: "IT Intern",
    company: "Cavite State University - Indang, Cavite",
    period: "Mar 2024 - Jun 2024",
    type: "Internship",
    icon: NotebookText,
    responsibilities: [
      "Developed and enhanced core university systems, including the Student Portal, Document Tracking System (DTS v2), and Payment System, supporting academic and administrative operations.",
      "Assisted in developing a Management Information System by digitalizing patient records.",
      "Developed responsive user interfaces and provided technical troubleshooting."
    ]
  }
];

export const skills = [
  {
    category: "Programming",
    icon: Code2,
    items: ["Python", "PHP", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"]
  },
  {
    category: "Frameworks",
    icon: Blocks,
    items: ["ERPNext", "Frappe Framework", "Laravel", "Laravel Livewire", "Vue.js 3", "Tailwind CSS", "Bootstrap"]
  },
  {
    category: "Automation",
    icon: Workflow,
    items: ["n8n", "REST APIs", "Webhooks", "Workflow Automation"]
  },
  {
    category: "Database",
    icon: FileSpreadsheet,
    items: ["MariaDB", "MySQL"]
  },
  {
    category: "Tools",
    icon: BadgeInfo,
    items: ["Git", "GitHub", "Docker", "Linux", "WSL2", "VS Code", "Figma"]
  },
  {
    category: "Design",
    icon: Palette,
    items: ["UI/UX Design", "Graphic Design", "Report Design", "Presentation Design"]
  }
];

export const projects = [
  {
    title: "ERPNext / Frappe Modules",
    description:
      "Custom ERP modules, dashboards, reports, permission rules, and workflow automations for business operations.",
    technologies: ["ERPNext", "Frappe", "Python", "MariaDB"],
    accent: "from-sky-500/30 via-indigo-500/20 to-slate-900",
    icon: LayoutDashboard
  },
  {
    title: "Workflow Automation",
    description: "Automation flows built with n8n, REST APIs, and webhooks to reduce repetitive manual work.",
    technologies: ["n8n", "REST APIs", "Webhooks", "Workflow Automation"],
    accent: "from-cyan-500/30 via-blue-500/20 to-slate-900",
    icon: Workflow
  },
  {
    title: "Student Portal and DTS v2",
    description: "University systems enhanced to support academic operations, document tracking, and payments.",
    technologies: ["System Enhancement", "UI Development", "Database Design"],
    accent: "from-blue-500/30 via-slate-800/20 to-slate-900",
    icon: Package
  },
  {
    title: "Appointment and Queue System",
    description: "A Laravel API and Vue.js application with role-based access, QR code generation, and responsive views.",
    technologies: ["Laravel API", "Vue.js", "RBAC"],
    accent: "from-indigo-500/30 via-sky-500/20 to-slate-900",
    icon: MessageSquareCode
  },
  {
    title: "Management Information System",
    description: "A digital patient-record workflow designed to improve retrieval, scheduling, and reporting.",
    technologies: ["HTML", "JavaScript", "Tailwind CSS"],
    accent: "from-sky-400/30 via-indigo-500/20 to-slate-900",
    icon: Globe2
  },
  {
    title: "REST API and RBAC Toolkit",
    description: "Reusable integration patterns for authentication, authorization, and data exchange across systems.",
    technologies: ["REST APIs", "Webhooks", "Authentication", "RBAC"],
    accent: "from-blue-500/30 via-cyan-500/20 to-slate-900",
    icon: ShieldCheck
  }
];

export const designCategories = [
  { title: "Presentation Slides", icon: Presentation },
  { title: "Publication Materials", icon: NotebookText },
  { title: "Certificates", icon: Award },
  { title: "Posters", icon: Sparkles },
  { title: "Event Tarpaulins", icon: Flag },
  { title: "Social Media Graphics", icon: Smartphone },
  { title: "Infographics", icon: Layers3 }
];

export const services = [
  { title: "ERP Development", icon: Cpu },
  { title: "Frappe / ERPNext Customization", icon: Blocks },
  { title: "Full Stack Web Development", icon: Globe2 },
  { title: "Workflow Automation using n8n", icon: Bot },
  { title: "API Integration", icon: MessageSquareCode },
  { title: "Business System Development", icon: BriefcaseBusiness },
  { title: "Dashboard Development", icon: BarChart3 },
  { title: "Report & Print Format Development", icon: Presentation },
  { title: "Database Design", icon: FileSpreadsheet },
  { title: "UI/UX Design", icon: Palette },
  { title: "Technical Troubleshooting", icon: BadgeInfo },
  { title: "Graphic Design", icon: Palette },
  { title: "Technical Consultation", icon: Users2 }
];

export const certifications = [
  {
    issuer: "IBM SkillsBuild",
    title: "Artificial Intelligence Fundamentals",
    icon: Award
  },
  {
    issuer: "Cisco Networking Academy",
    title: "Data Analytics Essentials",
    icon: ShieldCheck
  },
  {
    issuer: "DSA",
    title: "Querying Fundamentals with MySQL Essentials for Beginners",
    icon: FileSpreadsheet
  },
  {
    issuer: "Cisco Networking Academy",
    title: "Introduction to Cybersecurity",
    icon: ShieldCheck
  }
];

export const contactLinks = [
  {
    label: "Email",
    href: "mailto:johnervin15javier@gmail.com",
    value: "johnervin15javier@gmail.com",
    icon: Mail
  },
  {
    label: "Phone",
    href: "tel:+639087859985",
    value: "+63 908 785 9985",
    icon: Smartphone
  },
  {
    label: "Location",
    href: "https://maps.google.com/?q=Amadeo%2C%20Cavite%2C%20Philippines",
    value: "Amadeo, Cavite, Philippines",
    icon: MapPin
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    value: "linkedin.com/in/johnervinjavier",
    icon: Globe2
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    value: "github.com/johnervinjavier",
    icon: Code2
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    value: "facebook.com/johnervinjavier",
    icon: Users2
  }
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Globe2 },
  { label: "GitHub", href: "https://github.com/", icon: Code2 },
  { label: "Facebook", href: "https://www.facebook.com/", icon: Users2 }
];
