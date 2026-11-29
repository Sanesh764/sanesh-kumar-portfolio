import type { ProjectItem } from "@/data/projects";
import { personalInfo, socialLinks } from "@/data/profile";

export function getPersonSchema(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: personalInfo.name,
    givenName: "Sanesh",
    familyName: "Kumar",
    url: baseUrl,
    image: `${baseUrl}${personalInfo.photo}`,
    jobTitle: "Full Stack Developer",
    description:
      "Full Stack Developer and AI Systems Engineer from Bihar, India, specializing in Next.js, Node.js, Express, MongoDB, custom administrative dashboards, and AI-enabled web systems.",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: personalInfo.college,
      location: {
        "@type": "PostalAddress",
        addressRegion: "Bihar",
        addressCountry: "IN",
      },
    },
    knowsAbout: [
      "Full Stack Web Development in Bihar",
      "Freelance Web Development in India",
      "School Website Development",
      "Custom Admin Dashboard Development",
      "AI Application Development",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Docker",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelance Web Engineering Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "School Websites & Educational CMS",
            description:
              "Custom educational portals and administrative dashboards for CBSE and ICSE schools in India.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Admin Dashboards & Systems",
            description:
              "Bespoke operational dashboards with role-based access control, analytics, and workflow automation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full-Stack Web Development",
            description:
              "End-to-end web engineering with Next.js, React, Node.js, Express, and cloud deployments.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Application Development & Automation",
            description:
              "Practical generative AI applications integrating Google Gemini, OpenAI, and AWS Bedrock.",
          },
        },
      ],
    },
    sameAs: socialLinks.map((s) => s.url),
  };
}

export function getWebsiteSchema(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Sanesh Kumar — Full Stack Developer & AI Systems Engineer",
    alternateName: "Sanesh Kumar Portfolio",
    description:
      "Official portfolio of Sanesh Kumar — Full Stack Developer building robust web systems, administrative dashboards, and AI-enabled applications.",
    publisher: {
      "@id": `${baseUrl}/#person`,
    },
    inLanguage: "en-US",
  };
}

export function getProfilePageSchema(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${baseUrl}/about#webpage`,
    url: `${baseUrl}/about`,
    name: "About Sanesh Kumar — Full Stack Developer & AI Systems Engineer",
    description:
      "Biography, academic background at Government Engineering College Lakhisarai, technical skills, Maincrafts Technology internship, and project portfolio of Sanesh Kumar.",
    isPartOf: {
      "@id": `${baseUrl}/#website`,
    },
    mainEntity: {
      "@id": `${baseUrl}/#person`,
    },
  };
}

export function getProjectSchema(baseUrl: string, project: ProjectItem) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${baseUrl}/projects/${project.slug}#software`,
    name: project.title,
    headline: project.subtitle,
    description: project.problem + " " + project.solution,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    url: `${baseUrl}/projects/${project.slug}`,
    image: project.image ? `${baseUrl}${project.image}` : `${baseUrl}/sanesh-editorial.png`,
    author: {
      "@type": "Person",
      name: personalInfo.name,
      url: baseUrl,
    },
    creator: {
      "@id": `${baseUrl}/#person`,
    },
    codeRepository: project.repoUrl,
    programmingLanguage: project.stack,
  };
}
