import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/components/layout/Background";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Preloader, ScrollProgress, SmoothScroll } from "@/components/layout/Effects";
import CommandPalette from "@/components/ai/CommandPalette";
import AIChat from "@/components/ai/AIChat";
import { profile } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  keywords: [
    "Kalirajan", "Full Stack Developer", "Tech Lead", "Angular Micro-Frontend", "FastAPI",
    "Django REST", "ASP.NET", "GRC", "Risk Management", "Payroll", "SaaS", "Microservices", "LangChain", "AI", "Tamil Nadu",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.tagline },
};

export const viewport: Viewport = { themeColor: "#0a0806", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Sivakasi", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Aparajitha Corporate Services Pvt. Ltd." },
  alumniOf: "Maamallan Institute of Technology",
  knowsAbout: ["Angular", "TypeScript", "Python", "FastAPI", "Django", "LangChain", "LangGraph", "ASP.NET", "Microservices", "GRC", "Risk Management", "Payroll", "Generative AI"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-amber-600 focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <ScrollProgress />
        <Background />
        <Navbar />
        <main id="main" className="relative">{children}</main>
        <Footer />
        <CommandPalette />
        <AIChat />
      </body>
    </html>
  );
}
