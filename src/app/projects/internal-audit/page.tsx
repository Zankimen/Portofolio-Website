import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { InternalAuditVisual } from "@/components/project-visuals";
import { Footer } from "@/components/sections/footer";
import { caseStudy } from "@/content/internal-audit-case-study";
import { profile } from "@/content/portfolio";

const description = "Case study: moving a manufacturer's internal audits from Excel and paper to a NestJS and Next.js application, with the design decisions and what live use changed.";

export const metadata: Metadata = {
  title: "Internal Audit Case Study",
  description,
  alternates: { canonical: caseStudy.path },
  openGraph: {
    title: "Internal Audit Management System — Case Study",
    description,
    url: caseStudy.path,
    siteName: profile.name,
    type: "article",
  },
};

export default function InternalAuditCaseStudy() {
  return (
    <>
      <div className="ambient-scene" aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <main id="main-content" className="main-content case-study">
        <header id="home" className="case-header">
          <Link className="case-back" href="/#projects"><Icon name="arrow" size={16} /> All projects</Link>
          <p className="section-accent-label">{caseStudy.type}</p>
          <h1>{caseStudy.title}</h1>
          <p className="case-lead">{caseStudy.lead}</p>
          <dl className="case-facts">
            {caseStudy.facts.map((fact) => (
              <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
          <div className="project-tools case-tools">{caseStudy.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
        </header>

        <figure className="case-figure">
          <InternalAuditVisual />
          <figcaption>A finding on its way through approval. This is an illustration with sample data, because the real screens belong to a private system.</figcaption>
        </figure>

        <section className="case-section" aria-labelledby="problem">
          <h2 id="problem">The problem</h2>
          <div className="case-body">{caseStudy.problem.map((text) => <p key={text}>{text}</p>)}</div>
        </section>

        <section className="case-section" aria-labelledby="role">
          <h2 id="role">My role</h2>
          <div className="case-body">
            <ul className="case-list">{caseStudy.role.map((text) => <li key={text}>{text}</li>)}</ul>
            <p className="case-note">{caseStudy.roleNote}</p>
          </div>
        </section>

        <section className="case-section case-section-wide" aria-labelledby="workflow">
          <h2 id="workflow">From plan to closed finding</h2>
          <ol className="case-flow">
            {caseStudy.workflow.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p className="case-flow-who">{step.who}</p>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section" aria-labelledby="decisions">
          <h2 id="decisions">Decisions that shaped it</h2>
          <div className="case-body case-decisions">
            {caseStudy.decisions.map((decision) => (
              <article key={decision.title}>
                <h3>{decision.title}</h3>
                <dl>
                  <div><dt>Context</dt><dd>{decision.context}</dd></div>
                  <div><dt>Choice</dt><dd>{decision.choice}</dd></div>
                  <div><dt>Result</dt><dd>{decision.result}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section" aria-labelledby="live-use">
          <h2 id="live-use">What the first live audit changed</h2>
          <div className="case-body">
            <p>I was on site for all five days. These changes came out of the audit itself, and I built them while it was still running.</p>
            {caseStudy.liveUse.map((item) => (
              <div className="case-change" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section" aria-labelledby="outcome">
          <h2 id="outcome">Outcome</h2>
          <div className="case-body">
            <ul className="case-list">{caseStudy.outcome.map((text) => <li key={text}>{text}</li>)}</ul>
          </div>
        </section>

        <section className="case-section" aria-labelledby="lessons">
          <h2 id="lessons">What I took from it</h2>
          <div className="case-body">
            <ul className="case-list">{caseStudy.lessons.map((text) => <li key={text}>{text}</li>)}</ul>
          </div>
        </section>

        <nav className="case-end" aria-label="Next steps">
          <Link className="download-button" href="/#projects">See other projects</Link>
          <a className="download-button resume-button" href={"mailto:" + profile.email}>Ask me about this project <Icon name="mail" size={17} /></a>
        </nav>
      </main>

      <Footer />
    </>
  );
}
