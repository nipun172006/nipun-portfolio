import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "../../components/ArchitectureDiagram";
import { featuredProjects, getProject } from "../../data/projects";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} Case Study — Nipun Patel Thumu`,
    description: project.overview,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = featuredProjects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? featuredProjects[index - 1] : null;
  const next = index < featuredProjects.length - 1 ? featuredProjects[index + 1] : null;

  return (
    <main className={`case-study case-${project.accent}`}>
      <section className="case-hero shell">
        <Link className="back-link" href="/projects">← Back to projects</Link>
        <div className="case-title-grid">
          <div>
            <p className="project-eyebrow">{project.index} / {project.eyebrow}</p>
            <h1>{project.name}</h1>
          </div>
          <p className="case-overview">{project.overview}</p>
        </div>
        <div className="case-meta">
          <div><span>Role</span><p>{project.role}</p></div>
          <div><span>Status</span><p>{project.status}</p></div>
          <div><span>Main technologies</span><ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="case-actions">
          <a className="button button-primary" href={project.source} target="_blank" rel="noreferrer">View repository <span aria-hidden="true">↗</span></a>
          {project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">Open live demo ↗</a>}
        </div>
      </section>

      <section className="case-architecture shell">
        <ArchitectureDiagram project={project.name} nodes={project.architecture} accent={project.accent} caption={project.architectureCaption} />
      </section>

      <section className="case-section shell">
        <div className="case-section-label"><span>01</span><p>Problem & solution</p></div>
        <div className="case-two-column">
          <article><h2>The problem</h2>{project.problem.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>
          <article><h2>The solution</h2>{project.solution.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>
        </div>
      </section>

      <section className="case-section case-decisions-section">
        <div className="shell">
          <div className="case-section-label"><span>02</span><p>Engineering decisions</p></div>
          <div className="decision-grid">
            {project.decisions.map((decision, decisionIndex) => (
              <article key={decision.title}>
                <span>0{decisionIndex + 1}</span>
                <h2>{decision.title}</h2>
                <p>{decision.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section shell">
        <div className="case-section-label"><span>03</span><p>Challenges & reliability</p></div>
        <div className="case-list-columns">
          <article>
            <h2>Technical challenges</h2>
            <ol>{project.challenges.map((item) => <li key={item}>{item}</li>)}</ol>
          </article>
          <article>
            <h2>Testing and reliability</h2>
            <ol>{project.reliability.map((item) => <li key={item}>{item}</li>)}</ol>
          </article>
        </div>
      </section>

      <section className="case-section case-honesty-section">
        <div className="shell case-honesty-grid">
          <article>
            <p className="section-index inverse">04 / Current limitations</p>
            <h2>What the project does not claim.</h2>
            <ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article>
            <p className="section-index inverse">05 / Next improvements</p>
            <h2>What I would build next.</h2>
            <ul>{project.improvements.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>
      </section>

      <nav className="case-navigation shell" aria-label="Case study navigation">
        {previous ? <Link href={`/projects/${previous.slug}`}><span>Previous case study</span>← {previous.name}</Link> : <Link href="/projects"><span>Project index</span>← All projects</Link>}
        {next ? <Link href={`/projects/${next.slug}`}><span>Next case study</span>{next.name} →</Link> : <Link href="/projects"><span>Project index</span>All projects →</Link>}
      </nav>
    </main>
  );
}

