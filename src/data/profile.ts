export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "LeetCode" | "Twitter";
  url: string;
  handle: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "About", href: "/about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const personalInfo = {
  name: "Sanesh Kumar",
  positioning:
    "Full Stack Developer in Bihar | AI Applications | Business Web Systems",
  headline: "Engineering ideas into meaningful digital experiences.",
  subheadline:
    "I am a Full Stack Developer and Freelance Web Developer based in Bihar, India. I engineer school websites, custom admin dashboards, and AI-enabled web applications for businesses, founders, and educational institutions.",
  photo: "/sanesh-editorial.png",
  availability: "Available for freelance projects in India & remote worldwide",
  location: "Bihar, India · Working Remotely",
  email: "sanesh7644@gmail.com",
  education: "B.Tech in Computer Science & Engineering",
  college: "Government Engineering College, Lakhisarai",
  academicSession: "2023–2027",
  cgpa: "8.2 / 10",
  githubProfileUrl: "https://github.com/Sanesh764",
} as const;

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    summary:
      "Understand your business, everyday workflows, target users, and goals.",
  },
  {
    number: "02",
    title: "Planning",
    summary:
      "Define the project scope, core features, timeline, and technical direction.",
  },
  {
    number: "03",
    title: "Design & Development",
    summary:
      "Build the user interface, backend APIs, database, and required integrations.",
  },
  {
    number: "04",
    title: "Testing",
    summary:
      "Check functionality, mobile usability, security, and overall reliability.",
  },
  {
    number: "05",
    title: "Delivery",
    summary:
      "Deploy the completed application to production and walk your team through it.",
  },
];

export const aboutContent = {
  lead: "I am a Full Stack Developer based in Bihar, India, pursuing a B.Tech in Computer Science & Engineering (2023–2027) at Government Engineering College, Lakhisarai, while delivering freelance web systems for clients and institutions.",
  paragraphs: [
    "My engineering work spans the full lifecycle of modern web development—from responsive interfaces and custom admin dashboards to high-throughput REST APIs, secure database models, and cloud deployments.",
    "From engineering the official CBSE school website and administrative portal for S.S. Global Public School (serving 3,000+ students) to architecting AI-powered platforms like ApplyHub and InterviewCoach AI, I deliver dependable software with clear communication and full code ownership.",
  ],
  coreCapabilities: [
    "School Websites & Educational Portals",
    "Custom Admin Dashboards & RBAC",
    "Full-Stack Web Development",
    "AI Application Development & LLMs",
    "REST APIs & Database Architecture",
    "Cloud Deployment & Maintenance",
  ],
} as const;

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/Sanesh764",
    handle: "github.com/Sanesh764",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sanesh-kumar-1802b1293/",
    handle: "in/sanesh-kumar-1802b1293",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/sanesh7644/",
    handle: "leetcode.com/u/sanesh7644",
  },
  {
    name: "Twitter",
    url: "https://x.com/Sanesh847",
    handle: "x.com/Sanesh847",
  },
];
