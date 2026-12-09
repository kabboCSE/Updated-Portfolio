import {
  SiJira,
  SiTrello,
  SiPostman,
  SiSwagger,
  SiApachejmeter,
  SiBlazemeter,
  SiSelenium,
  SiGit,
  SiGitlab,
  SiGithub,
  SiNotion,
  SiMysql,
  SiLinux,
  SiLinkedin,
  SiInstagram,
  SiFacebook,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiSpringboot,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiAmazon,
  SiAngular,
  SiNestjs,
} from "react-icons/si";
import {
  Users,
  FileSpreadsheet,
  Terminal,
  Camera,
  BrainCircuit,
  Clapperboard,
  Layout,
  CheckSquare,
  RefreshCw,
  Activity,
  Search,
  FileText,
  ShieldCheck,
  Database,
  Cpu,
  Webhook,
  Sparkles,
  UserCheck,
  CheckCircle,
  Bug,
  ListChecks,
  Gauge,
} from "lucide-react";

export const PROFILE = {
  name: "Md. Shahriar Kabbo",
  role: "SQA Engineer",
  summary:
    "QA Engineer with nearly 2 years of experience testing web-based platforms, including Shopify-based e-commerce and drop shipping, OTA (Online Travel Agency), ERP, HR, and POS systems. Skilled in manual, API, regression, and end-to-end testing, test planning, and Agile/Scrum collaboration. Familiar with microservices and performance testing, with a growing focus on test automation.",
  location: "Zigatola, Dhaka, Bangladesh",
  email: "shahriarkabbo100@gmail.com",
  phone: "+8801627505754",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  resumeUrl: "/Md_Shahriar_Kabbo_SQA_Engineer_CV_ATS _Final.pdf",
  profileImage: "/profile.jpg",
  interests: [
    { label: "Tech Enthusiast", icon: "Zap" },
    { label: "Creative Explorer", icon: "Zap" },
    { label: "Automation", icon: "Terminal" },
    { label: "Learning", icon: "BookOpen" },
  ],
};

export const SKILLS = [
  // Testing Methodologies
  { name: "Manual Testing", icon: CheckSquare, color: "#4CAF50", category: "qa" as const },
  { name: "API Testing", icon: Webhook, color: "#FF6C37", category: "qa" as const },
  { name: "Regression Testing", icon: RefreshCw, color: "#2196F3", category: "qa" as const },
  { name: "End-to-End Testing", icon: UserCheck, color: "#E91E63", category: "qa" as const },
  { name: "Performance Testing", icon: Activity, color: "#F44336", category: "qa" as const },
  { name: "Functional Testing", icon: ListChecks, color: "#8BC34A", category: "qa" as const },
  { name: "Test Documentation", icon: FileText, color: "#34D399", category: "qa" as const },
  { name: "Bug Reporting", icon: Bug, color: "#F44336", category: "qa" as const },
  // Automation & QA Tools
  { name: "Playwright", icon: Clapperboard, color: "#2EAD33", category: "automation" as const },
  { name: "Selenium", icon: SiSelenium, color: "#43B02A", category: "automation" as const },
  { name: "Appium", icon: Cpu, color: "#81C784", category: "automation" as const },
  { name: "Postman", icon: SiPostman, color: "#FF6C37", category: "automation" as const },
  { name: "Newman", icon: SiPostman, color: "#3C873A", category: "automation" as const },
  { name: "JMeter", icon: SiApachejmeter, color: "#D22128", category: "automation" as const },
  { name: "Jira", icon: SiJira, color: "#0052CC", category: "automation" as const },
  { name: "Git", icon: SiGit, color: "#F05032", category: "automation" as const },
  // Programming, MERN & Databases
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: "engineering" as const },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "engineering" as const },
  { name: "React", icon: SiReact, color: "#61DAFB", category: "engineering" as const },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", category: "engineering" as const },
  { name: "Express", icon: SiExpress, color: "#E4E4E7", category: "engineering" as const },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "engineering" as const },
  { name: "MySQL", icon: SiMysql, color: "#4479A1", category: "engineering" as const },
  { name: "Python", icon: SiPython, color: "#3776AB", category: "engineering" as const },
  { name: "Java", icon: Cpu, color: "#007396", category: "engineering" as const },
];

export const EXPERIENCE = [
  {
    company: "Akij iBOS",
    role: "Junior SQA Engineer",
    period: "12 Sep 2024 – Present",
    icon: BrainCircuit,
    logo: "/logos/vitasoft.png", // Reusing logo placeholder or update if needed
    achievements: [
      "Executed end-to-end QA for Shopify products (AeroDrop, Aero Form Builder), covering storefront flows, app integrations, and form logic across browsers and devices.",
      "Performed testing on Travilo, an OTA (Online Travel Agency) platform, covering both B2B and B2C modules.",
      "Support quality assurance for Managerium, an ERP platform, verifying cross-module business workflows and data integrity.",
      "Performed functional, regression, and API testing using Postman, executed automation scripts, and reported defects to developers.",
    ],
  },
];

export const PROJECTS = [
  {
    title: "ERP Automation | Playwright MCP Server",
    description:
      "Engineered a sophisticated automation framework using a custom Playwright MCP server to perform end-to-end testing on a complex ERP software suite. Automated critical business modules including Inventory, Payroll, and HR management, significantly reducing manual testing effort and ensuring cross-module data consistency.",
    tags: ["Playwright", "MCP Server", "ERP", "Automation"],
    link: "#",
  },
  {
    title: "Rokomari",
    description:
      "Designed and executed test cases for Rokomari, a leading e-commerce and online bookstore platform. Developed and executed automated test scripts using Java and Selenium WebDriver.",
    tags: ["Manual Testing", "Java", "Selenium", "E-commerce"],
    link: "#",
  },
  {
    title: "RESTful Booker API",
    description:
      "Created and ran automated API tests for CRUD operations, booking management, and environment variable handling. Tools: Postman, Newman.",
    tags: ["Postman", "Newman", "API Testing"],
    link: "#",
  },
  {
    title: "Performance Testing – Booking API",
    description:
      "Validated API scalability and reliability under heavy loads using JMeter. Identified optimal stability at 950 concurrent requests and diagnosed bottlenecks at 1000+ requests.",
    tags: ["JMeter", "Performance Testing"],
    link: "#",
  },
  {
    title: "Mobile Automation Framework",
    description:
      "Developed and executed end-to-end automated mobile tests for Android applications using Java, Appium, and TestNG, covering complex user workflows, dynamic UI interactions, and robust validation.",
    tags: ["Appium", "Selenium", "TestNG", "Java"],
    link: "#",
  },
];

export const EDUCATION = [
  {
    degree: "M.Sc. in Computer Science & Engineering",
    institution: "Jahangirnagar University",
    year: "2024",
    result: "CGPA: 3.53/4.00",
  },
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Daffodil International University",
    year: "2022",
    result: "CGPA: 3.53/4.00",
  },
];

export const CERTIFICATIONS = [
  {
    name: "Introduction to Artificial Intelligence (AI)",
    issuer: "Coursera",
    year: "2024",
    color: "bg-blue-500",
    link: "https://www.coursera.org/account/accomplishments/verify/H2W4VWTNSJLH",
  },
  {
    name: "SQA & Cybersecurity",
    issuer: "IT Training BD",
    year: "2024",
    color: "bg-amber-500",
    link: "https://drive.google.com/file/d/1yEHWsXBm7lRr9OdUyXSmvvHpBdJZcvTC/view?usp=sharing",
  },
  {
    name: "Full Stack Web Development",
    issuer: "Programming Hero",
    year: "2024",
    color: "bg-purple-600",
    link: "https://drive.google.com/file/d/1aPBupMqrYdl78TBajbfr5puO2Ec0jZrr/view",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Core Philosophy",
    description:
      "I view every bug as a puzzle and every technical hurdle as an opportunity to refine my craft. My goal is to bridge the gap between development and quality, ensuring that every product is not just functional, but exceptional.",
    year: "Mindset",
  },
];

export const CONTACT = {
  handle: "@kabbo",
  email: "shahriarkabbo100@gmail.com",
  phone: "+880 1627505754",
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/kabbo512",
      icon: SiLinkedin,
      color: "#0A66C2",
    },
    {
      name: "GitHub",
      href: "https://github.com/kabboCSE",
      icon: SiGithub,
      color: "#ffffff",
    },
    // {
    //   name: "Instagram",
    //   href: "#",
    //   icon: SiInstagram,
    //   color: "#E4405F",
    // },
    // {
    //   name: "Facebook",
    //   href: "#,
    //   icon: SiFacebook,
    //   color: "#1877F2",
    // },
  ],
};

export const QA_JOKES = [
  "It works on my machine… but let’s see what QA has to say about it!",
  "Found a bug! Time to call the bug exterminator… oh wait, that’s me.",
  "QA: Breaking your code gracefully, one test at a time.",
  "If it compiles, it must be perfect… said no tester ever.",
  "Warning: Entering a bug-infested zone. Proceed with caution!",
  "I don’t always test software, but when I do, I break it spectacularly.",
  "Debugging is like being a detective in a crime movie where you are also the murderer.",
  "Another day, another bug… don’t worry, QA’s got this.",
  "Code works in theory… reality is overrated.",
  "QA: Making developers cry since the dawn of version control.",
  "Found a defect? Congratulations, you just unlocked the ‘QA Achievement’.",
  "Bugs are like gremlins… feed them and they multiply exponentially.",
  "Keep calm and let QA handle your nightmares disguised as code.",
  "Every bug you find today will become a heroic story tomorrow.",
  "QA doesn’t break things… we just reveal their true chaotic potential.",
  "If it ain’t tested, it ain’t trusted. QA’s motto forever.",
  "Debugging: The art of removing bugs that shouldn’t have existed in the first place.",
  "Code like a dev, break like a tester.",
  "QA: Saving users from the horrors that developers accidentally release.",
  "I write test cases for fun… and your panic for free.",
  "Bugs are like unicorns… rare, magical, and impossible to ignore.",
  "Your code just met QA… consider yourself inspected.",
  "Test, fail, repeat… the QA circle of life.",
  "Bug detected! QA is on it faster than a caffeine-powered squirrel.",
  "Errors, warnings, exceptions… QA sees them all, and laughs a little.",
  "QA doesn’t judge code… we just judge the people who wrote it.",
  "The build is stable… until QA touches it.",
  "Welcome to QA land, where every click might uncover chaos.",
  "If QA had a superpower, it would be finding bugs in less than a nanosecond.",
  "Congratulations! Your code survived the QA gauntlet… barely.",
];
