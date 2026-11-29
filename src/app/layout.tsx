import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display, IBM_Plex_Mono } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import { getPersonSchema, getWebsiteSchema } from "@/lib/json-ld";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "Sanesh Kumar — Full Stack Developer in Bihar | Freelance Web Developer India",
    template: "%s | Sanesh Kumar",
  },
  description:
    "Official portfolio of Sanesh Kumar, Full Stack Developer in Bihar and Freelance Web Developer in India. Engineering school websites, custom admin dashboards, and AI application development.",
  keywords: [
    "Full Stack Developer in Bihar",
    "Freelance Web Developer India",
    "School Website Developer India",
    "Custom Admin Dashboard Developer",
    "AI Application Developer India",
    "Sanesh Kumar",
    "Sanesh Kumar Portfolio",
    "Sanesh Kumar Full Stack Developer",
    "Sanesh Kumar Web Developer",
    "Sanesh Kumar AI Developer",
    "Sanesh Kumar Bihar",
    "Next.js Developer India",
    "MERN Stack Developer",
    "Business Web Systems",
  ],
  authors: [{ name: "Sanesh Kumar", url: "https://github.com/Sanesh764" }],
  creator: "Sanesh Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sanesh Kumar",
    title:
      "Sanesh Kumar — Full Stack Developer, AI-Enabled Applications & Business Web Systems",
    description:
      "Engineering ideas into meaningful digital experiences. Explore client services, featured projects, and get in touch with Sanesh Kumar.",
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
    creator: "@Sanesh847",
    title: "Sanesh Kumar — Full Stack Developer & AI Systems Engineer",
    description:
      "Full Stack Developer building websites, administrative portals, and AI-powered systems.",
    images: ["/sanesh-editorial.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#F7E6CA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personSchema = getPersonSchema(siteUrl);
  const websiteSchema = getWebsiteSchema(siteUrl);

  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${dmSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-espresso font-sans flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-espresso focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
