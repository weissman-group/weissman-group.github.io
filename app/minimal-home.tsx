import { Fragment } from "react";
import { I3Mark } from "./i3-mark";
import { citationDetails, formatAuthors } from "./publications/publication-data";
import { publicationSortDate } from "./publications/publication-order.mjs";
import { selectedWork } from "./selected-work";

export default function MinimalHome() {
  return (
    <main id="main-content" className="group-home">
      <section className="group-home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <h1 id="home-title" className="group-home-title">
            <span>Information,</span>
            <span>Intelligence</span>
            <span>&amp; Inference</span>
          </h1>
        </div>
        <div className="home-diagram">
          <I3Mark />
        </div>
        <div className="home-statement">
          <p className="home-motto">
            The science of information: from first principles to useful systems.
          </p>
          <p className="group-home-intro">
            We study how information is represented, learned, compressed, and
            recovered, and how those principles can make intelligent and
            scientific systems more capable.
          </p>
        </div>
      </section>

      <details className="home-work">
        <summary className="home-work-toggle">
          <h2>Some selected work</h2>
          <span className="home-work-toggle-icon" aria-hidden="true" />
        </summary>
        <ol className="home-work-list">
          {selectedWork.map((work) => (
            <li className="home-work-item" key={work.publication.id}>
              <article data-publication-id={work.publication.id} data-publication-date={publicationSortDate(work.publication)}>
                <h3><a href={work.publication.href}>{work.publication.title}</a></h3>
                <p className="home-work-finding">{work.finding}</p>
                {work.collaboration ? <p className="home-work-meta">{work.collaboration}.</p> : null}
                <p className="home-work-authors">{formatAuthors(work.publication)}.</p>
                <p className="home-work-meta">
                  <cite>{work.publication.venue}</cite>
                  {work.publication.type === "preprint" && work.publication.arxiv ? `, arXiv:${work.publication.arxiv}` : null}
                  , {citationDetails(work.publication)}.
                </p>
                {work.links?.length ? (
                  <p className="home-work-meta">
                    {work.links.map((link, index) => (
                      <Fragment key={link.href}>
                        {index > 0 ? " · " : null}
                        <a href={link.href}>{link.label}</a>
                      </Fragment>
                    ))}
                  </p>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
        <p className="home-work-meta">* Equal contribution.</p>
      </details>
    </main>
  );
}
