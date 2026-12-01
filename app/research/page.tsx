import { pageMetadata } from "../page-metadata";
import {
  researchDirections,
  researchIntroduction,
  researchReferences,
  type ResearchProject,
} from "./research-content";

export const metadata = pageMetadata(
  "Research",
  "Universal information processing, information and computation, generative and multimodal models, and scientific data and sensing.",
  "/research/",
);

export const dynamic = "force-static";

function Project({ project }: { project: ResearchProject }) {
  const primary = project.primary ? researchReferences[project.primary] : undefined;

  return (
    <article className="research-project" id={project.id}>
      <h3>
        {primary ? (
          <a href={primary.href} title={primary.publication?.title}>
            {project.title}
          </a>
        ) : project.title}
      </h3>
      <p>{project.description}</p>
      {project.links?.length ? (
        <div className="research-project-links" aria-label={`${project.title} links`}>
          {project.links.map((id, index) => {
            const paper = researchReferences[id];
            return (
              <span key={id}>
                {index > 0 ? <span className="research-link-separator" aria-hidden="true"> · </span> : null}
                <a href={paper.href} title={paper.publication?.title}>{paper.label}</a>
              </span>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}

export default function ResearchPage() {
  return (
    <main id="main-content" className="research-page">
      <header className="research-intro">
        <h1>Research</h1>
        <p className="research-guiding-label">Guiding problem</p>
        <p>{researchIntroduction}</p>
      </header>

      {researchDirections.map((area) => (
        <section
          className="research-area"
          id={area.slug}
          aria-labelledby={`${area.slug}-title`}
          key={area.slug}
        >
          <div className="research-area-intro">
            <h2 id={`${area.slug}-title`}>{area.title}</h2>
            {area.question ? <p className="research-area-question">{area.question}</p> : null}
            <p>{area.introduction}</p>
          </div>
          <div className="research-projects">
            {area.projects.map((project) => <Project key={project.id} project={project} />)}
          </div>
          {area.related?.length ? (
            <aside className="research-related" aria-label="Related work on estimation">
              <p className="research-related-label">Related work on estimation</p>
              <div className="research-projects">
                {area.related.map((project) => <Project key={project.id} project={project} />)}
              </div>
            </aside>
          ) : null}
        </section>
      ))}
      <p className="research-all-publications"><a href="/publications/">All publications</a></p>
    </main>
  );
}
