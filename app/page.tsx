import Link from "next/link";
import Image from "next/image";
import { ExperienceSection } from "./components/ExperienceSection";
import { featuredProjects } from "./data/projects";
import { profile } from "./data/profile";

export default function Home() {
  const profileFacts = [
    profile.institutionName && { label: "Institution", value: profile.institutionName },
    profile.degreeAwardingUniversity && { label: "Degree-awarding university", value: profile.degreeAwardingUniversity },
    profile.degreeTitle && { label: "Degree", value: profile.degreeTitle },
    profile.expectedGraduationYear && { label: "BITS degree graduation", value: profile.expectedGraduationYear },
    profile.institutionCompletionYear && { label: "Scaler programme completion", value: profile.institutionCompletionYear },
    profile.currentCity && { label: "Current city", value: profile.currentCity },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  return (
    <main>
      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="kicker"><span /> {profile.fullName} · Computer Science</p>
          <h1 aria-label="Reliable software, built with intent.">
            <span className="headline-line">Reliable software,</span>
            <span className="headline-line"><em>built with intent.</em></span>
          </h1>
          <p className="hero-intro">
            Backend systems, distributed software, and applied AI—designed, tested, and documented beyond the classroom.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/projects">Explore projects <span aria-hidden="true">→</span></Link>
            <a className="button button-secondary" href="#work">Selected work <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <aside className="hero-brief" aria-label="Current direction">
          <p className="hero-brief-label">Current direction · 2026</p>
          <p className="hero-brief-statement">Backend-first engineering with a systems mindset and practical AI integration.</p>
          {profile.internshipAvailability && (
            <p className="hero-availability"><span className="status-dot" /> {profile.internshipAvailability}</p>
          )}
        </aside>
      </section>

      <div className="proof-strip" aria-label="Engineering principles">
        <div className="shell proof-strip-inner">
          <span><i /> Backend systems</span>
          <span><i /> Distributed systems</span>
          <span><i /> Applied AI</span>
        </div>
      </div>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-heading">
            <div><p className="section-index">01 / Selected work</p><h2>Engineering, made concrete.</h2></div>
            <p>Three projects selected from public repositories for systems depth, product thinking, and recruiter relevance.</p>
          </div>

          <div className="project-list">
            {featuredProjects.map((project) => (
              <article className={`project-card accent-${project.accent}`} key={project.name}>
                <div className="project-number">{project.index}</div>
                <div className="project-main">
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3><a href={`/projects/${project.slug}`}>{project.name}</a></h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-focus"><span>Focus</span>{project.focus}</p>
                </div>
                <div className="project-detail">
                  <p><span>Engineering note</span>{project.engineering}</p>
                  <ul aria-label={`${project.name} technologies`}>
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="project-actions">
                    <a className="project-link project-case-link" href={`/projects/${project.slug}`}>
                      View case study <span aria-hidden="true">→</span>
                    </a>
                    <a className="project-link" href={project.source} target="_blank" rel="noreferrer">
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                    {project.demo && (
                      <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ExperienceSection />

      <section className="capabilities shell" id="capabilities">
        <div className="section-heading compact-heading">
          <div><p className="section-index">03 / Capabilities</p><h2>A practical toolkit.</h2></div>
        </div>
        <div className="capability-grid">
          <article><span>01</span><h3>Backend & APIs</h3><p>TypeScript, Node.js, Express, Java, Spring Boot, REST APIs, validation and service design.</p></article>
          <article><span>02</span><h3>Data & infrastructure</h3><p>PostgreSQL, Supabase, MongoDB, SQLite, Redis, Docker, GitHub Actions and CI workflows.</p></article>
          <article><span>03</span><h3>Applied AI</h3><p>LLM integrations, RAG pipelines, embeddings, vector search, machine learning and evaluation.</p></article>
          <article><span>04</span><h3>Product engineering</h3><p>React, TypeScript, accessible interfaces, typed contracts, error states and responsive systems.</p></article>
        </div>
      </section>

      <section className="coursework-section" id="coursework">
        <div className="shell">
          <div className="section-heading coursework-heading">
            <div>
              <p className="section-index">04 / Academic foundation</p>
              <h2>Coursework behind the craft.</h2>
            </div>
            <p>My undergraduate work spans algorithms, systems, software design, mathematics, data, and modern AI engineering.</p>
          </div>

          <div className="coursework-grid">
            <article>
              <span className="course-count">Foundations</span>
              <h3>Computer science</h3>
              <p>Programming · Data Structures & Algorithms I–IV · Discrete Mathematics</p>
              <span className="course-code">CS / 01</span>
            </article>
            <article>
              <span className="course-count">Systems</span>
              <h3>Architecture & design</h3>
              <p>Operating Systems · Computer Networks · Databases · Low-Level & High-Level Design</p>
              <span className="course-code">SYS / 02</span>
            </article>
            <article>
              <span className="course-count">Engineering</span>
              <h3>Web & application</h3>
              <p>Web Development I–II · Frontend Frameworks · MERN · Java & Spring Boot · Functional JavaScript</p>
              <span className="course-code">SWE / 03</span>
            </article>
            <article>
              <span className="course-count">Intelligence</span>
              <h3>AI, data & mathematics</h3>
              <p>Linear Algebra · Probability · Data Analytics · Machine Learning · Neural Networks · Computer Vision · Generative AI</p>
              <span className="course-code">AI / 04</span>
            </article>
          </div>

          <details className="coursework-details">
            <summary>
              <span>View the complete coursework list</span>
              <span className="summary-mark" aria-hidden="true">+</span>
            </summary>
            <div className="coursework-complete">
              <ul>
                <li>Introduction to Computer Programming</li>
                <li>Web Development I and II</li>
                <li>Frontend Frameworks</li>
                <li>Data Structures and Algorithms I–IV</li>
                <li>Discrete Mathematics</li>
              </ul>
              <ul>
                <li>Linear Algebra</li>
                <li>Probability and Statistics</li>
                <li>Database Management Systems</li>
                <li>Operating Systems and Concurrency</li>
                <li>Computer Networks</li>
              </ul>
              <ul>
                <li>Data Analytics</li>
                <li>MERN Full-stack Development</li>
                <li>Machine Learning Foundations</li>
                <li>Advanced Machine Learning</li>
                <li>Neural Networks and Computer Vision</li>
              </ul>
              <ul>
                <li>Java and Spring Boot</li>
                <li>Functional Programming with JavaScript</li>
                <li>Low-Level Design</li>
                <li>High-Level Design</li>
                <li>Generative AI Engineering</li>
              </ul>
            </div>
          </details>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="shell about-grid">
          <div className="about-heading">
            <p className="section-index inverse">05 / About</p>
            <h2>Student mindset.<br />Engineering standards.</h2>
            {profile.profilePhotoPath && (
              <figure className="profile-portrait">
                <Image
                  src={profile.profilePhotoPath}
                  alt={`Portrait of ${profile.fullName}`}
                  width={1365}
                  height={2048}
                  sizes="(max-width: 900px) 240px, 280px"
                  unoptimized
                />
              </figure>
            )}
          </div>
          <div className="about-copy">
            <p className="about-lead">I’m completing my undergraduate Computer Science studies while building software that behaves like a real system—not just a classroom demo.</p>
            <p>My strongest work combines backend design with careful product decisions: explicit failure modes, validated boundaries, useful documentation, and tests that explain what should remain true.</p>
            <p>I have also supported students as a paid, part-time Teaching Assistant across first-year Computer Science coursework and MERN full-stack development.</p>
            {profileFacts.length > 0 && (
              <dl className="profile-facts">
                {profileFacts.map((fact) => (
                  <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                ))}
              </dl>
            )}
            <div className="build-loop" aria-label="My engineering loop">
              <span>Understand</span><i>→</i><span>Design</span><i>→</i><span>Build</span><i>→</i><span>Test</span><i>→</i><span>Learn</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact shell" id="contact">
        <p className="section-index">06 / Next step</p>
        <div className="contact-row">
          <h2>Have an engineering problem worth solving?</h2>
          <div className="contact-actions">
            {profile.professionalEmail && (
              <a className="button button-secondary" href={`mailto:${profile.professionalEmail}`}>Send an email <span aria-hidden="true">→</span></a>
            )}
            {profile.linkedInUrl && (
              <a className="button button-secondary" href={profile.linkedInUrl} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            )}
            {profile.resumePath && (
              <a
                className="button button-secondary"
                href={profile.resumePath}
                download="Nipun_Patel_Thumu_Resume.pdf"
              >
                Download résumé <span aria-hidden="true">↓</span>
              </a>
            )}
            <a className="button button-primary" href={profile.githubUrl} target="_blank" rel="noreferrer">Start with GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

    </main>
  );
}
