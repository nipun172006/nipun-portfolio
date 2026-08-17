import type { Metadata } from "next";
import Link from "next/link";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { additionalProjects, featuredProjects, foundationProjects } from "../data/projects";

export const metadata: Metadata = {
  title: "Projects — Nipun Patel Thumu",
  description:
    "Backend, distributed-systems, and applied AI projects with architecture, engineering decisions, testing, and limitations.",
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <section className="projects-hero shell">
        <p className="kicker"><span /> Project index · Verified repository work</p>
        <div className="projects-hero-grid">
          <h1>Systems, products, and the decisions behind them.</h1>
          <p>
            I build backend-heavy software and applied AI products with explicit boundaries, testable behavior, and honest tradeoffs. These case studies focus on how the systems work—not inflated outcomes.
          </p>
        </div>
        <div className="projects-index-meta">
          <span>03 detailed case studies</span>
          <span>05 additional projects</span>
          <span>Source-first documentation</span>
        </div>
      </section>

      <section className="featured-index-section">
        <div className="shell">
          <div className="section-heading projects-section-heading">
            <div><p className="section-index">01 / Featured projects</p><h2>Deep technical work.</h2></div>
            <p>Selected for architecture depth, reliability work, and relevance to backend and applied AI engineering roles.</p>
          </div>

          <div className="featured-index-list">
            {featuredProjects.map((project) => (
              <article className={`featured-index-card accent-${project.accent}`} key={project.slug}>
                <div className="featured-index-copy">
                  <div className="featured-index-topline">
                    <span>{project.index}</span>
                    <span>{project.focus}</span>
                  </div>
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
                  <p>{project.summary}</p>
                  <ul aria-label={`${project.name} technologies`}>
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="project-actions">
                    <Link className="button button-primary" href={`/projects/${project.slug}`}>View case study <span aria-hidden="true">→</span></Link>
                    <a className="button button-secondary" href={project.source} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                    {project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
                  </div>
                </div>
                <ArchitectureDiagram project={project.name} nodes={project.architecture} accent={project.accent} caption={project.architectureCaption} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="additional-projects shell">
        <div className="section-heading projects-section-heading">
          <div><p className="section-index">02 / Additional projects</p><h2>Range, without filler.</h2></div>
          <p>Selected systems that broaden the story across networking, guarded AI generation, multi-tenant products, authenticated workflows, and retrieval research.</p>
        </div>
        <div className="additional-grid">
          {additionalProjects.map((project, index) => (
            <article key={project.name}>
              <div className="additional-topline"><span>0{index + 1}</span><span>{project.focus}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul aria-label={`${project.name} technologies`}>
                {project.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="additional-actions">
                <a href={project.source} target="_blank" rel="noreferrer">Source code ↗</a>
                {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a> : <span>Source only</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="coursework-foundations">
        <div className="shell">
          <div className="foundation-heading">
            <div><p className="section-index">03 / Coursework foundations</p><h2>Earlier work, kept in context.</h2></div>
            <p>Smaller learning projects that show where the backend and object-design fundamentals were practised.</p>
          </div>
          <div className="foundation-grid">
            {foundationProjects.map((project, index) => (
              <article key={project.name}>
                <div className="foundation-number">0{index + 1}</div>
                <div>
                  <p className="project-eyebrow">{project.focus}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <a href={project.source} target="_blank" rel="noreferrer">View coursework source ↗</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-closing shell">
        <p className="section-index">04 / Review the evidence</p>
        <div>
          <h2>Architecture is only useful when the implementation supports it.</h2>
          <a className="button button-primary" href="https://github.com/nipun172006" target="_blank" rel="noreferrer">Explore all repositories <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}
