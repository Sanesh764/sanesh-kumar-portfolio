export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  inquiryLabel: string;
  audience: string;
  summary: string;
  problemSolved: string;
  deliverables: string[];
  proofTitle: string;
  proofSlug: string;
}

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "school-educational-websites",
    index: "01",
    title: "School Websites & Educational CMS",
    inquiryLabel: "School / Educational Website",
    audience: "For CBSE/ICSE schools, colleges, institutes, and academies across India",
    summary:
      "As an experienced school website developer in India, I engineer fast, responsive educational portals paired with a dedicated staff administrative dashboard. Non-technical teachers and office staff can publish notices, event galleries, and syllabus updates without touching code.",
    problemSolved:
      "Eliminates outdated static pages and chaotic paper noticeboards. Provides parents, students, and prospective families with immediate official announcements and digital admission inquiries.",
    deliverables: [
      "Custom educational portal compliant with school board guidelines",
      "Staff administrative dashboard & content management system",
      "Dynamic noticeboard, events calendar, and media photo gallery",
      "On-page local and institutional SEO for parent searches",
    ],
    proofTitle: "S.S. Global Public School",
    proofSlug: "ss-global-public-school",
  },
  {
    id: "custom-admin-dashboards",
    index: "02",
    title: "Custom Admin Dashboards & Systems",
    inquiryLabel: "Custom Admin Dashboard",
    audience: "For startups, operations teams, and growing businesses",
    summary:
      "As a custom admin dashboard developer, I build bespoke back-office management interfaces with secure role-based access control (RBAC), multi-role permissions, analytics charts, and real-time activity tracking.",
    problemSolved:
      "Replaces fragile spreadsheets and disjointed SaaS tools with one unified, secure internal portal designed specifically around your operational workflow.",
    deliverables: [
      "Role-Based Access Control (RBAC) with granular staff permissions",
      "Metrics visualization, audit logs, and status state machines",
      "Staff-friendly database CRUD interfaces with input validation",
      "Exportable reporting (CSV/PDF) and automated email notifications",
    ],
    proofTitle: "S.S. Global Admin & ApplyHub",
    proofSlug: "applyhub",
  },
  {
    id: "full-stack-web-development",
    index: "03",
    title: "Full-Stack Web Development",
    inquiryLabel: "Full-Stack Web Application",
    audience: "For founders, growing enterprises, and clients in India & worldwide",
    summary:
      "End-to-end full-stack web engineering from user interface design to production cloud deployment. Built with Next.js, React, Node.js, Express, MongoDB Atlas, and PostgreSQL for maximum speed, security, and uptime.",
    problemSolved:
      "Bridges the gap between frontend aesthetics and robust backend architecture, ensuring applications scale smoothly from initial prototype to thousands of daily active users.",
    deliverables: [
      "Modern Next.js & React frontend with responsive styling",
      "High-throughput Node.js & Express REST APIs",
      "Database schema modeling, indexing, and transactional integrity",
      "Containerized deployment with Docker, AWS Amplify, or Vercel",
    ],
    proofTitle: "AmbuRoute & E-Waste Passport",
    proofSlug: "amburoute",
  },
  {
    id: "ai-application-development",
    index: "04",
    title: "AI Application Development & Automation",
    inquiryLabel: "AI Application Development",
    audience: "For SaaS founders, EdTech, HRTech, and modern service platforms",
    summary:
      "Practical AI application development for Indian and international founders. I integrate Google Gemini, OpenAI, and Amazon Bedrock into web applications with structured JSON output, real-time evaluation rubrics, and automated document analysis.",
    problemSolved:
      "Transforms raw generative AI into dependable business workflows by eliminating hallucinations with strict schema validation, streaming responses, and multi-model fallback chains.",
    deliverables: [
      "LLM API integration (Google Gemini, OpenAI, Amazon Bedrock)",
      "Structured output validation with Zod schemas",
      "Automated PDF/DOCX document parsing & semantic matching",
      "Conversational interfaces and speech-to-text audio processing",
    ],
    proofTitle: "ApplyHub & InterviewCoach AI",
    proofSlug: "applyhub",
  },
];
