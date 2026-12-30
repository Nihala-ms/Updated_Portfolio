import {
  Award, BookOpen, Bot, BriefcaseBusiness, Check, ChartNoAxesCombined, Code2, Compass,
  FileText, GraduationCap, Globe, Layers3, Sparkles, Terminal,
} from "lucide-react";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiJavascript, SiExpress, SiTailwindcss } from "react-icons/si";

export const rawProjects = [
  { title: "Insurance Management System", type: "Full-stack application", icon: Layers3,
    description: "A full-stack insurance system with authentication, policy management and claim submission, plus admin approval of claims.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://insurance-management-systems-kqop-f3mhvgceb-nihala-ms-projects.vercel.app/",
    github: "https://github.com/Nihala-ms/insurance-management-systems" },
  { title: "SmartMoney", type: "Personal finance", icon: BriefcaseBusiness,
    description: "A personal finance app with user authentication, transaction tracking and budget management.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://smart-money-client-iyc2b7gu9-nihala-ms-projects.vercel.app/",
    github: "https://github.com/Nihala-ms/smart-money" },
  { title: "TripMate", type: "AI travel planner", icon: Compass,
    description: "An AI travel planner that uses Google Gemini to generate personalised itineraries and destination recommendations from the user's preferences.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Google Gemini AI"],
    live: "https://tripmate-apps-gabtqr3wl-nihala-ms-projects.vercel.app/",
    github: "https://github.com/Nihala-ms/tripmate" },
  { title: "PDF Lite", type: "PDF compression tool", icon: FileText,
    description: "A browser-based PDF compression tool with multiple optimization options. Files stay on the user's device. Practiced SEO, GA4 event tracking, and privacy-conscious analytics implementation.",
    tech: ["React", "JavaScript", "Google Analytics 4", "Event Tracking", "SEO"],
    live: "https://pdf-lite-two.vercel.app/?utm_source=portfolio&utm_medium=project&utm_campaign=pdflite_launch",
    github: "" },
  { title: "Everyday Kitchens", type: "Recipe website", icon: BookOpen,
    description: "A full-stack recipe platform with category filtering, wishlists, meal planning, shopping lists and admin tools for recipes and reviews.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Google Analytics 4", "Recipe Schema"],
    live: "https://everyday-kitchens.vercel.app/?utm_source=portfolio&utm_medium=project&utm_campaign=everyday_kitchens_launch",
    github: "https://github.com/Nihala-ms/Everyday-kitchen" },
  { title: "CineSpot", type: "Movie discovery", icon: Code2,
    description: "A movie discovery interface designed to make browsing film information simple and engaging.",
    tech: ["React", "JavaScript", "CSS"],
    live: "https://cine-spot-17ct2d75v-nihala-ms-projects.vercel.app/",
    github: "https://github.com/Nihala-ms/CineSpot" },
  { title: "Weather App", type: "API integration", icon: Sparkles,
    description: "A responsive weather application that retrieves weather information from an external API.",
    tech: ["React", "JavaScript", "Weather API"],
    live: "https://whether-gpriuc7kw-nihala-ms-projects.vercel.app/",
    github: "https://github.com/Nihala-ms/whether-app" },
  { title: "Novena Care+", type: "Healthcare platform", icon: Check,
    description: "A healthcare platform with appointment workflows, doctor approval, e-prescriptions, and pharmacy features.",
    tech: ["Python", "Django", "SQLite"], live: "",
    github: "https://github.com/Nihala-ms/telemedicine" },
  { title: "CareerPrep AI", type: "AI interview preparation", icon: Bot,
    description: "An AI-powered interview practice application that generates developer interview questions, evaluates answers, and provides a final performance score.",
    tech: ["React", "Node.js", "Express", "Google GenAI"],
    live: "https://careerprep-ai-app.vercel.app/",
    github: "https://github.com/Nihala-ms/careerprep-ai" },
  { title: "Cake Gallery", type: "Cake showcase", icon: Sparkles,
    description: "A responsive cake gallery for browsing cake designs through an attractive interface with JavaScript and API-based functionality.",
    tech: ["React", "JavaScript", "Fetch API"], live: "", github: "" },
  { title: "Task Manager", type: "Productivity app", icon: Check,
    description: "A task management application for creating tasks, organizing priorities, tracking due dates, and managing active and completed work.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://neon-task-manager-app.vercel.app/",
    github: "https://github.com/Nihala-ms/neon-task-manager" },
  { title: "Aspire Hub", type: "Job portal", icon: GraduationCap,
    description: "A job portal that helps users explore job opportunities through job listings, search, and filtering features.",
    tech: ["Python", "Django", "MySQL", "HTML", "CSS"], live: "", github: "" },
  { title: "E-commerce Website", type: "Online shopping", icon: BriefcaseBusiness,
    description: "A full-stack store with user authentication, product management and search, shopping cart and order management.",
    tech: ["React", "Node.js", "Express", "MongoDB"], live: "", github: "" },
  { title: "Recipe App", type: "Recipe discovery", icon: Compass,
    description: "A recipe application for exploring food ideas and displaying recipe information through an interactive interface.",
    tech: ["React", "JavaScript", "REST API"], live: "", github: "" },
];

// each project gets its own hue so the grid feels varied but stays in the teal family
export const projects = rawProjects.map((p, i) => ({ ...p, hue: 250 + ((i * 23) % 70) }));
export const certifications = [
  { title: "Fundamentals of Digital Marketing", organization: "Google Skillshop", year: "2026", icon: Award,
    description: "Completed foundational learning in digital marketing concepts and online marketing practices." },
  { title: "MERN Stack Development Course & Internship Program", organization: "Luminar Technolab", year: "2025–2026", icon: Code2,
    description: "Training in modern full-stack web development using React, Node.js, Express, and MongoDB." },
  { title: "Python Django Course", organization: "Vidya Academy of Science and Technology", year: "2024", icon: Terminal,
    description: "Completed Python Django course training through the institution's IT centre." },
  { title: "Office Automation", organization: "Little Flower College, Guruvayoor", year: "", icon: FileText,
    description: "Completed Office Automation training during college studies." },
  { title: "A Comprehensive Study on Prompt Engineering", organization: "Research Paper Publication", year: "", icon: BookOpen,
    description: "Published a research paper exploring prompt engineering and its applications." },
];

export const journey = [
  { year: "2025–2026", tag: "Training + Experience", title: "MERN Stack Course & Internship", place: "Luminar Technolab",
    description: "Full-stack training in React, Node.js, Express, MongoDB and REST APIs, with a six-month internship building real projects." },
  { year: "2025", tag: "Education", title: "Master of Computer Applications", place: "Vidya Academy of Science and Technology",
    description: "Completed postgraduate studies in computer applications and software development." },
  { year: "2023", tag: "Education", title: "BSc Computer Science", place: "Little Flower College, Guruvayoor",
    description: "Built a foundation in programming, computer science concepts, and software development." },
];

export const skillGroups = [
  { title: "Frontend", description: "Interfaces that feel clear and responsive.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Bootstrap"] },
  { title: "Backend", description: "APIs, server logic, and data handling.",
    skills: ["Node.js", "Express.js", "Python", "Django", "MongoDB", "MySQL", "REST APIs"] },
  { title: "Tools & workflow", description: "Tools used across the build process.",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Figma"] },
  { title: "SEO & analytics", description: "Website optimization, measurement, and search visibility.",
    skills: ["Google Analytics 4", "Google Search Console", "On-page SEO", "Technical SEO", "Keyword Research",
      "UTM Tracking", "Event Tracking", "XML Sitemap", "Structured Data"] },
];

export const techStack = [
  { name: "React", Icon: FaReact }, { name: "Node.js", Icon: FaNodeJs },
  { name: "MongoDB", Icon: SiMongodb }, { name: "JavaScript", Icon: SiJavascript },
  { name: "Express", Icon: SiExpress }, { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Analytics", Icon: ChartNoAxesCombined }, { name: "SEO", Icon: Globe },
];

export const roles = ["a MERN Stack Developer", "a React enthusiast", "an SEO & analytics explorer", "a problem solver"];