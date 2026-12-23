import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { InternalAuditVisual, TemanKlinikVisual } from "@/components/project-visuals";
import { projects, type Project } from "@/content/portfolio";

function ProjectPreview({ project }: { project: Project }) {
  if (project.previewVisual === "internal-audit") return <InternalAuditVisual />;
  if (project.previewVisual === "teman-klinik") return <TemanKlinikVisual />;

  if (project.previewImage) {
    return <Image src={project.previewImage} alt={project.title + " preview"} fill sizes="(max-width: 680px) 100vw, 50vw" className="project-preview-image" />;
  }

  return <div className="preview-content"><span>{project.number}</span><strong>{project.title.split(" ").slice(0, 2).join(" ")}</strong></div>;
}

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section projects-section" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="sr-only">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.number}>
            <div className={"project-preview preview-" + (index + 1) + (project.previewStyle === "logo" ? " preview-logo" : "")}>
              <div className="project-preview-dots"><i /><i /><i /></div>
              <ProjectPreview project={project} />
            </div>
            <div className="project-card-body">
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tools">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
              {project.details.length > 0 && (
                <details className="project-highlights">
                  <summary><Icon name="arrow" size={16} /> Key highlights</summary>
                  <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </details>
              )}
              {project.caseStudyUrl && (
                <Link className="project-link project-link-primary" href={project.caseStudyUrl} aria-label={"Read case study: " + project.title}>Read case study <Icon name="arrow" size={15} /></Link>
              )}
              {project.repoUrl && (
                <a className="project-link" href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={"View repository: " + project.title}>View repository <Icon name="arrow" size={15} /></a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
