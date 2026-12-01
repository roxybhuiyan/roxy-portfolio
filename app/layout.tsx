import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, CodeXml, Mail } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { profile } from "./content";
import { GravityDrops } from "./gravity-drops";
import { DhakaClock } from "./dhaka-clock";
import { ThemeToggle } from "./theme-toggle";
import "./globals.css";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Roxy Bhuiyan | Full-Stack Developer", template: "%s | Roxy Bhuiyan" },
  description: "Portfolio of Md Majadul Islam (Roxy Bhuiyan), a full-stack developer building web applications and SaaS products with Next.js, TypeScript, and Node.js.",
  openGraph: {
    type: "website",
    title: "Roxy Bhuiyan | Full-Stack Developer",
    description: "Selected full-stack projects by Roxy Bhuiyan.",
  },
};

function Brand({ rotate = false }: { rotate?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="Roxy Bhuiyan homepage">
      <span className="brand-halo neon-ring">
        <Image className="brand-avatar" src="/images/roxy-bhuiyan.webp" alt="" width={34} height={34} />
      </span>
      {rotate ? (
        <span className="brand-roller" aria-hidden="true">
          <span className="brand-track">
            <span>{profile.name}</span>
            <span>Full-Stack Developer</span>
            <span>
              <span><span className="font-light">Building Scalable</span> Web Apps &amp; SaaS</span>
            </span>
            <span>{profile.name}</span>
          </span>
        </span>
      ) : <span>{profile.name}</span>}
    </Link>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header id="home" className="site-header">
          <div className="shell header-inner">
            <Brand rotate />
            <div className="header-actions">
              <DhakaClock />
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <nav className="section-dock neon-ring" aria-label="Portfolio sections">
          <Link href="/#home">Home</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <Brand />
            <div className="social-links">
              <a href={profile.github} aria-label="GitHub"><CodeXml size={19} /></a>
              <a href={profile.linkedin} aria-label="LinkedIn"><BriefcaseBusiness size={19} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>
            </div>
          </div>
          <div className="shell footer-signature" aria-hidden="true">
            <span>{profile.name.toUpperCase()}</span>
          </div>
        </footer>
        <GravityDrops />
      </body>
    </html>
  );
}
