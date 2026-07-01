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
  "ERP Developer",
  "Automation Engineer",
  "Full Stack Web Developer"
];

export const highlights = [
  { label: "Core specialties", value: 7, suffix: "+" },
  { label: "Service offerings", value: 11, suffix: "+" },
  { label: "Showcase projects", value: 6, suffix: "+" }
];

export const aboutBullets = [
  "ERP Development",
  "Frappe Framework",
  "ERPNext",
  "Full Stack Web Development",
  "Workflow Automation",
  "n8n",
  "REST API Integration",
  "Database Design",
  "Business Process Automation",
  "UI/UX Design",
  "Graphic Design"
];

export const experienceEntries = [
  {
    role: "Computer Programmer",
    company: "Current Company",
    period: "Present",
    type: "Current Position",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Develop and maintain ERP systems using Frappe Framework.",
      "Customize ERPNext modules and extend business workflows.",
      "Build custom web applications and REST APIs.",
      "Automate workflows using n8n and integrate third-party services.",
      "Design reports, dashboards, and production-ready database structures.",
      "Collaborate with cross-functional teams to support business operations."
    ]
  },
  {
    role: "Intern",
    company: "Cavite State University - Indang, Cavite",
    period: "Mar 2024 - Jun 2024",
    type: "Internship",
    icon: NotebookText,
    responsibilities: [
      "Focused on front-end development, designing and implementing web applications.",
      "Contributed to the development of a management information system for the university's health services, transforming physical forms into digital formats to enhance data accessibility and efficiency.",
      "Resolved technical issues through basic computer troubleshooting to ensure optimal system performance."
    ]
  },
  {
    role: "Enhanced Management Information System for Infirmary",
    company: "Cavite State University - Indang, Cavite",
    period: "Sep 2023 - Feb 2024",
    type: "Project",
    icon: LayoutDashboard,
    responsibilities: [
      "Served as the front-end developer, utilizing HTML, JavaScript, and Tailwind CSS to design the user interface, medical reports, and forms.",
      "Digitalized patient record management to facilitate easy retrieval, appointment scheduling, and generation of medical reports."
    ]
  },
  {
    role: "RFID Book Borrowing and Returning System",
    company: "Cavite State University",
    period: "Academic Project",
    type: "Project",
    icon: Globe2,
    responsibilities: [
      "Completed coursework on RFID book borrowing and returning for Cavite State University.",
      "Designed the user interface and experience for a web-based system, utilizing REST API to streamline the borrowing and returning process at the university library.",
      "Improved efficiency, enhanced record-keeping, and enabled better tracking of borrowing transactions."
    ]
  },
  {
    role: "Inventory Management System for Science Laboratory",
    company: "Amadeo National High School",
    period: "Research Project",
    type: "Project",
    icon: Package,
    responsibilities: [
      "Developed an inventory management system for the science laboratory.",
      "Supported structured tracking for laboratory resources and records."
    ]
  }
];

export const skills = [
  {
    category: "Programming",
    icon: Code2,
    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"]
  },
  {
    category: "Frameworks",
    icon: Blocks,
    items: ["Frappe Framework", "ERPNext", "Laravel", "Vue.js", "Tailwind CSS"]
  },
  {
    category: "Automation",
    icon: Workflow,
    items: ["n8n", "REST API", "Webhooks", "JSON"]
  },
  {
    category: "Database",
    icon: FileSpreadsheet,
    items: ["MariaDB", "MySQL"]
  },
  {
    category: "Tools",
    icon: BadgeInfo,
    items: ["Git", "VS Code", "Postman", "Linux"]
  },
  {
    category: "Design",
    icon: Palette,
    items: ["Photoshop", "Canva", "Figma", "Premiere Pro"]
  }
];

export const projects = [
  {
    title: "ERP Customization",
    description:
      "Business management modules built with Frappe Framework for streamlined operations and tailored workflows.",
    technologies: ["Frappe", "ERPNext", "Python", "MariaDB"],
    accent: "from-sky-500/30 via-indigo-500/20 to-slate-900",
    icon: LayoutDashboard
  },
  {
    title: "Workflow Automation",
    description: "Automated approval workflows using n8n to reduce manual steps and keep teams moving faster.",
    technologies: ["n8n", "Webhooks", "REST API", "JSON"],
    accent: "from-cyan-500/30 via-blue-500/20 to-slate-900",
    icon: Workflow
  },
  {
    title: "Inventory Management System",
    description: "A responsive inventory platform for tracking stock movement, approvals, and reporting.",
    technologies: ["TypeScript", "Next.js", "Database Design"],
    accent: "from-blue-500/30 via-slate-800/20 to-slate-900",
    icon: Package
  },
  {
    title: "Management Information System",
    description: "Digital transformation of manual processes into an organized information system with clean interfaces.",
    technologies: ["Laravel", "Vue.js", "MySQL"],
    accent: "from-indigo-500/30 via-sky-500/20 to-slate-900",
    icon: MessageSquareCode
  },
  {
    title: "RFID Library System",
    description: "Library workflow support for borrow, return, and tracking experiences powered by structured records.",
    technologies: ["RFID", "Web App", "API Integration"],
    accent: "from-sky-400/30 via-indigo-500/20 to-slate-900",
    icon: Globe2
  },
  {
    title: "Health Information System",
    description: "Information system concepts designed to support structured, secure, and efficient clinic operations.",
    technologies: ["System Design", "Security", "Database Design"],
    accent: "from-blue-500/30 via-cyan-500/20 to-slate-900",
    icon: ShieldCheck
  },
  {
    title: "Business Dashboard",
    description: "Executive-style dashboards with visual KPIs, summaries, and decision-friendly layouts.",
    technologies: ["Charts", "Analytics", "UI/UX"],
    accent: "from-indigo-500/30 via-blue-500/20 to-slate-900",
    icon: BarChart3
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
  { title: "Frappe Development", icon: Blocks },
  { title: "ERPNext Customization", icon: LayoutDashboard },
  { title: "Full Stack Web Development", icon: Globe2 },
  { title: "Workflow Automation using n8n", icon: Bot },
  { title: "API Integration", icon: MessageSquareCode },
  { title: "Business System Development", icon: BriefcaseBusiness },
  { title: "Dashboard Development", icon: BarChart3 },
  { title: "Database Design", icon: FileSpreadsheet },
  { title: "Graphic Design", icon: Palette },
  { title: "Technical Consultation", icon: Users2 }
];

export const certifications = [
  {
    issuer: "Cisco Networking Academy",
    title: "Introduction to Cybersecurity",
    icon: ShieldCheck
  }
];

export const contactLinks = [
  {
    label: "Email",
    href: "mailto:johnervinjavier@example.com",
    value: "johnervinjavier@example.com",
    icon: Mail
  },
  {
    label: "Phone",
    href: "tel:+639171234567",
    value: "+63 917 123 4567",
    icon: Smartphone
  },
  {
    label: "Location",
    href: "https://maps.google.com/?q=Cavite%20Philippines",
    value: "Cavite, Philippines",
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
