import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: project.name,
      description: project.description,
      images: [{ url: project.image, width: 1200, height: 750, alt: project.imageAlt }],
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const related = projects.find((item) => item.slug !== slug);

  return (
    <article className="shell case-study">
      <Link className="back-link" href="/#work">All projects</Link>
      <header className="case-header">
        <p className="eyebrow"><span aria-hidden="true" /> {project.category}</p>
        <h1>{project.name}<span>.</span></h1>
        <p>{project.description}</p>
        <a className="button button-primary" href={project.url}>Visit live site</a>
      </header>
      <figure className={`project-visual case-visual ${project.slug}`}>
        <div className="project-window">
          <Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 1120px) 88vw, 970px" preload />
        </div>
      </figure>
      <div className="case-grid">
        <aside className="case-meta" aria-label="Project details">
          <dl>
            <dt>Role</dt><dd>{project.role}</dd>
            <dt>Stack</dt><dd>{project.tools.join(", ")}</dd>
          </dl>
        </aside>
        <div className="case-body">
          <section aria-labelledby="overview">
            <h2 id="overview">Overview</h2>
            <p>{project.overview}</p>
          </section>
          <section aria-labelledby="contributions">
            <h2 id="contributions">What I built</h2>
            {project.contributions.map(({ title, description }) => (
              <div className="contribution" key={title}>
                <h3>{title}</h3><p>{description}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
      {related && <div className="related-project"><p>Also in selected work</p><Link href={`/projects/${related.slug}`}>{related.name} case study</Link></div>}
    </article>
  );
}
