import { TechStack } from "./tech-stack";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, CodeXml, Download, Mail, Plus } from "lucide-react";
import { experience, profile, projects, skills } from "./content";

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="intro-title">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack developer</p>
          <h1 id="intro-title">Building Scalable Web Apps &amp; SaaS Products</h1>
          <p className="hero-description">Project-driven Full-Stack Developer with hands-on experience designing, building, testing, and deploying production-oriented web applications and SaaS products.</p>
          <div className="actions">
            <Link href="#work" className="button button-primary">Explore my work</Link>
            <a className="button button-outline" href={profile.resume} download><Download size={16} aria-hidden="true" /> Download résumé</a>
          </div>
          <div className="hero-socials social-links">
            <span>Connect</span>
            {[
              { name: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
              { name: "GitHub", href: profile.github, Icon: FaGithub },
              { name: "Email", href: `mailto:${profile.email}`, Icon: Mail },
              { name: "X", href: profile.x, Icon: FaXTwitter },
              { name: "Facebook", href: profile.facebook, Icon: FaFacebookF },
              { name: "Instagram", href: profile.instagram, Icon: FaInstagram },
            ].map(({ name, href, Icon }) => (
              <a key={name} href={href} aria-label={name} title={name}>
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <figure className="hero-portrait">
          <Image src="/images/roxy-hero.png" alt="Roxy Bhuiyan in profile, with his signature below" width={901} height={1600} sizes="(max-width: 720px) 68vw, 345px" preload />
        </figure>
        <p className="hero-profile-note">
          Strong across the full development lifecycle - from responsive React/Next.js interfaces to Node.js/Express APIs, database design, authentication, payments, cloud deployment, and AI/LLM integrations. Although I have not yet held a formal full-time software engineering role, I have built real projects independently and for local/freelance work, giving me practical experience solving end-to-end product and engineering problems.
        </p>
      </section>

      <div className="shell project-index" aria-label="Featured links">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <span>{project.category}</span><strong>{project.name}</strong>
          </Link>
        ))}
        <Link href="#experience"><span>Professional experience</span><strong>Devwhite &amp; freelance</strong></Link>
        <a href={profile.github}><span>Source code</span><strong>GitHub profile</strong></a>
      </div>

      <TechStack />

      <section className="shell section" id="work" aria-labelledby="work-title">
        <header className="section-heading">
          <p className="project-category">Case studies</p>
          <h2 id="work-title">Selected work</h2>
        </header>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <Link href={`/projects/${project.slug}`} className={`project-visual ${project.slug}`} aria-label={`Read the ${project.name} case study`}>
                <div className="project-window">
                  <Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 720px) 90vw, (max-width: 1200px) 46vw, 510px" />
                </div>
              </Link>
              <div className="project-info">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-actions">
                  <Link href={`/projects/${project.slug}`}>Case study<span className="sr-only"> for {project.name}</span></Link>
                  <a href={project.url}>Live site<span className="sr-only"> for {project.name}</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section about-grid" id="about" aria-labelledby="about-title">
        <header className="section-heading">
          <h2 id="about-title">About me</h2>
          <p>I work across responsive interfaces, APIs, authentication, and deployment. My work includes SaaS products, client projects, and AI integrations.</p>
        </header>
        <div className="skills">
          <h3>Technical skills</h3>
          <dl>
            {skills.map(({ area, items }) => (
              <div key={area}><dt>{area}</dt><dd>{items}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell section" id="experience" aria-labelledby="experience-title">
        <header className="section-heading">
          <h2 id="experience-title">Experience</h2>
        </header>
        <div className="experience-list">
          {experience.map(({ organization, role, description }) => (
            <details className="experience-item" key={organization}>
              <summary>
                <strong>{organization}</strong><span>{role}</span>
                <Plus className="experience-icon" size={21} aria-hidden="true" />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>Get in touch about developer roles or project collaborations.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
            <a className="button button-dark-outline" href={profile.github}><CodeXml size={17} aria-hidden="true" /> GitHub</a>
            <a className="button button-dark-outline" href={profile.linkedin}><BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}
