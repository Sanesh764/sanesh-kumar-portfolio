import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { personalInfo, socialLinks, aboutContent } from "@/data/profile";
import { experienceEntries } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site-url";
import { getProfilePageSchema } from "@/lib/json-ld";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, XTwitterIcon } from "@/components/BrandIcons";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "About Sanesh Kumar — Full Stack Developer in Bihar | Freelance Web Developer",
  description:
    "Learn about Sanesh Kumar: Full Stack Developer in Bihar and Freelance Web Developer in India. B.Tech CSE at GEC Lakhisarai, Maincrafts Technology intern, and builder of school websites, custom admin dashboards, and AI applications.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Sanesh Kumar — Full Stack Developer & AI Systems Engineer",
    description:
      "Background, engineering philosophy, academic credentials at GEC Lakhisarai, and project portfolio of Sanesh Kumar, Full Stack Developer from Bihar, India.",
    url: `${siteUrl}/about`,
    type: "profile",
    images: [
      {
        url: "/sanesh-editorial.png",
        width: 1200,
        height: 630,
        alt: "Sanesh Kumar — Full Stack Developer & AI Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sanesh Kumar — Full Stack Developer & AI Systems Engineer",
    description:
      "B.Tech CSE at GEC Lakhisarai and Full Stack Developer building reliable web systems and AI applications.",
    images: ["/sanesh-editorial.png"],
  },
};

export default function AboutPage() {
  const profileSchema = getProfilePageSchema(siteUrl);
  const internship = experienceEntries.find((e) => e.kind === "Internship");
  const education = experienceEntries.find((e) => e.kind === "Education");

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-cream py-12 sm:py-16 lg:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileSchema),
          }}
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe/70 bg-ivory px-4 py-2 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Overview</span>
            </Link>
          </nav>

          {/* Hero Profile Introduction Header */}
          <header className="editorial-card mt-8 rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-4">
                <div className="relative aspect-[4/4.8] w-full max-w-[280px] overflow-hidden rounded-xl border border-taupe/60 bg-cream">
                  <Image
                    src="/sanesh-editorial.png"
                    alt="Sanesh Kumar — Professional Portrait"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-muted-brown">
                  <span>Profile &amp; Biography</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5 text-espresso">
                    <MapPin className="h-3.5 w-3.5 text-muted-brown" aria-hidden="true" />
                    {personalInfo.location}
                  </span>
                </div>

                <h1 className="mt-3 font-serif text-3xl tracking-tight text-espresso sm:text-5xl">
                  {personalInfo.name}
                </h1>

                <p className="mt-2 text-base font-medium text-espresso sm:text-lg">
                  {personalInfo.positioning}
                </p>

                <p className="mt-4 text-base leading-relaxed text-muted-brown">
                  {aboutContent.lead}
                </p>

                {/* Social Profiles Grid */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-taupe/40 pt-5">
                  {socialLinks.map((s) => {
                    let IconComponent = GitHubIcon;
                    if (s.name === "LinkedIn") IconComponent = LinkedInIcon;
                    if (s.name === "LeetCode") IconComponent = LeetCodeIcon;
                    if (s.name === "Twitter") IconComponent = XTwitterIcon;

                    return (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-taupe/60 bg-ivory px-3.5 py-1.5 text-xs font-medium text-espresso transition-colors hover:bg-champagne/50"
                      >
                        <IconComponent className="h-3.5 w-3.5" />
                        <span>{s.name}</span>
                        <ArrowUpRight className="h-3 w-3 text-muted-brown" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </header>

          {/* Academic Background & Verified Credentials */}
          <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 text-espresso">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-espresso">Academic Education</h2>
                  <p className="text-xs text-muted-brown">Undergraduate Degree</p>
                </div>
              </div>

              <dl className="mt-5 space-y-4 divide-y divide-taupe/35 text-sm">
                <div className="pt-1">
                  <dt className="text-xs text-muted-brown">Degree</dt>
                  <dd className="mt-1 font-medium text-espresso">{personalInfo.education}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs text-muted-brown">Institution</dt>
                  <dd className="mt-1 font-medium text-espresso">{personalInfo.college}</dd>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-3">
                  <div>
                    <dt className="text-xs text-muted-brown">Academic Session</dt>
                    <dd className="mt-1 font-medium text-espresso">{personalInfo.academicSession}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-brown">Verified CGPA</dt>
                    <dd className="mt-1 font-medium text-espresso">{personalInfo.cgpa}</dd>
                  </div>
                </div>
                {education?.highlights ? (
                  <div className="pt-3">
                    <dt className="text-xs text-muted-brown">Foundational Coursework</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted-brown">
                      {education.highlights[0]}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            {/* Professional Internship Experience */}
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 text-espresso">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-espresso">Work Experience</h2>
                  <p className="text-xs text-muted-brown">Production Engineering</p>
                </div>
              </div>

              {internship ? (
                <div className="mt-5 space-y-3 text-sm">
                  <div>
                    <span className="inline-block rounded-full bg-champagne/60 px-2.5 py-0.5 text-xs font-medium text-espresso">
                      {internship.kind} · {internship.period}
                    </span>
                    <h3 className="mt-2 font-serif text-lg text-espresso">
                      {internship.title}
                    </h3>
                    <p className="text-xs text-muted-brown">{internship.organization} · {internship.location}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-brown">
                    {internship.summary}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-xs text-muted-brown">
                    {internship.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-espresso" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>

          {/* Freelance Services & Regional Engineering Presence */}
          <section className="editorial-card mt-10 rounded-2xl p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne">
                <Briefcase className="h-5 w-5 text-espresso" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-espresso">
                  Freelance Web Development in India &amp; Regional Engineering
                </h2>
                <p className="text-xs text-muted-brown">
                  Full Stack Developer in Bihar delivering dependable solutions for schools, businesses &amp; founders
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-brown sm:text-base">
              <p>
                Based in Bihar, India, I operate as an independent Full Stack Developer and Freelance Web Developer delivering end-to-end web applications, custom management dashboards, and practical AI integrations. I combine academic engineering rigor from Government Engineering College Lakhisarai with hands-on production experience.
              </p>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-taupe/45 bg-ivory/70 p-5">
                  <h3 className="font-serif text-lg text-espresso">School Website Development</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-brown">
                    Specialized educational portal development for CBSE and ICSE schools in India, empowering non-technical administrators with dynamic noticeboards, galleries, and admission inquiries.
                  </p>
                  <Link href="/projects/ss-global-public-school" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-espresso hover:underline">
                    <span>Explore S.S. Global Public School case study</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-xl border border-taupe/45 bg-ivory/70 p-5">
                  <h3 className="font-serif text-lg text-espresso">Custom Admin Dashboards</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-brown">
                    Bespoke back-office management interfaces with Role-Based Access Control (RBAC), database indexing, and activity tracking to replace fragile spreadsheets.
                  </p>
                  <Link href="/projects/applyhub" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-espresso hover:underline">
                    <span>Explore ApplyHub dashboard case study</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-xl border border-taupe/45 bg-ivory/70 p-5">
                  <h3 className="font-serif text-lg text-espresso">AI Application Development</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-brown">
                    Engineering reliable generative AI workflows with Google Gemini and OpenAI, backed by strict Zod schema validation and document parsing.
                  </p>
                  <Link href="/projects/interviewcoach-ai" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-espresso hover:underline">
                    <span>Explore InterviewCoach AI case study</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-xl border border-taupe/45 bg-ivory/70 p-5">
                  <h3 className="font-serif text-lg text-espresso">Direct Freelance Collaboration</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-brown">
                    Upfront scoping, milestone delivery, transparent communication, and 100% client ownership of the final codebase and database without agency markup.
                  </p>
                  <Link href="/#contact" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-espresso hover:underline">
                    <span>Inquire about a new project</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Technical Competencies & Specializations */}
          <section className="editorial-card mt-10 rounded-2xl p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne">
                <Terminal className="h-5 w-5 text-espresso" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-espresso">Technical Capabilities</h2>
                <p className="text-xs text-muted-brown">Engineering Stack &amp; Implementation Focus</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-taupe/50 bg-ivory/60 p-5"
                >
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-brown">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-brown">{group.role}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-taupe/40 bg-cream px-2.5 py-1 text-xs font-medium text-espresso"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Flagship Projects Directory */}
          <section className="editorial-card mt-10 rounded-2xl p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-champagne">
                  <Layers className="h-5 w-5 text-espresso" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-espresso">Flagship Projects</h2>
                  <p className="text-xs text-muted-brown">Detailed Case Studies</p>
                </div>
              </div>
              <Link
                href="/#projects"
                className="hidden text-xs font-medium text-espresso hover:underline sm:inline-flex"
              >
                View all projects →
              </Link>
            </div>

            <div className="mt-6 divide-y divide-taupe/40">
              {projects.map((p) => (
                <article key={p.slug} className="py-5 first:pt-2 last:pb-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <span className="font-mono text-xs text-muted-brown">{p.index} · {p.category}</span>
                      <h3 className="font-serif text-xl text-espresso">
                        <Link
                          href={`/projects/${p.slug}`}
                          className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                        >
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-brown">
                        {p.subtitle}
                      </p>
                    </div>

                    <Link
                      href={`/projects/${p.slug}`}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-espresso sm:mt-0"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Client Inquiries Call to Action */}
          <section className="mt-10 rounded-2xl border border-taupe/60 bg-ivory p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-champagne text-espresso">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl text-espresso sm:text-3xl">
              Have a Project in Mind?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-brown sm:text-base">
              I am open to freelance web development, administrative dashboard builds, and AI system integrations. Reach out directly with your requirements.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-6 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe bg-cream px-6 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
              >
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
