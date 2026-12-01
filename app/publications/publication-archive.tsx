"use client";

import { useState } from "react";
import { citationDetails, formatAuthors, type PublicationRecord } from "./publication-data";
import { publicationSortDate } from "./publication-order.mjs";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function PublicationArchive({ publications }: { publications: PublicationRecord[] }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("All years");
  const allYears = [...new Set(publications.map((paper) => paper.year))].sort((a, b) => b - a);
  const term = normalize(query.trim());
  const filtered = publications.filter((paper) => {
    const matchesYear = year === "All years" || String(paper.year) === year;
    const text = normalize([
      paper.title, ...paper.authors, paper.venue, paper.series, paper.year,
      paper.doi, paper.arxiv, paper.note, paper.type, paper.version,
      ...(paper.relatedVersions ?? []).flatMap((version) => [version.version, version.label, version.arxiv]),
    ].join(" "));
    return matchesYear && (!term || text.includes(term));
  });
  const visibleYears = allYears.filter((item) => filtered.some((paper) => paper.year === item));

  return (
    <>
      <div className="bibliography-search" role="search" aria-label="Search publications">
        <label>
          <span>Search publications</span>
          <input type="search" placeholder="Title, author, venue, or keyword"
            value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label className="bibliography-year-filter">
          <span>Year</span>
          <select value={year} onChange={(event) => setYear(event.target.value)}>
            <option>All years</option>
            {allYears.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <p className="bibliography-count" role="status">{filtered.length} publication{filtered.length === 1 ? "" : "s"}</p>
      </div>

      <div className="bibliography-tools">
        {visibleYears.length ? (
          <nav aria-label="Publication years">
            {visibleYears.map((item) => <a href={`#publications-${item}`} key={item}>{item}</a>)}
          </nav>
        ) : <span />}
        <a href="/papers/publications-2021-onward.bib" download>Download BibTeX</a>
      </div>
      <p id="equal-contribution" className="bibliography-equal">* Equal contribution.</p>

      <div className="bibliography-years">
        {visibleYears.length ? visibleYears.map((item) => (
          <section className="bibliography-year" key={item} aria-labelledby={`publications-${item}`}>
            <h2 id={`publications-${item}`}>{item}</h2>
            <ol className="bibliography-list">
              {filtered.filter((paper) => paper.year === item).map((paper) => (
                <li key={paper.id} id={paper.id} className="bibliography-entry" data-publication-id={paper.id} data-publication-date={publicationSortDate(paper)}>
                  <p>
                    <span className="citation-authors">{formatAuthors(paper)}</span>
                    {paper.type === "book" ? ". " : ", “"}
                    <a className="citation-title" href={paper.href}>{paper.title}</a>
                    {paper.type === "book" ? ". " : ",” "}
                    <cite>{paper.venue}{paper.type === "preprint" && paper.venue !== "Preprint" ? " (preprint)" : ""}</cite>, {citationDetails(paper)}.
                    {paper.arxiv || paper.code || paper.bib || paper.version || paper.note && paper.note !== "Early access" ? " " : null}
                    <span className={`citation-links${paper.version ? " citation-version-links" : ""}`}>
                      {paper.version ? <a href={paper.href}>[{paper.version} · Original PDF]</a> : null}
                      {paper.relatedVersions?.map((version) => (
                        <a key={version.version} href={version.href}
                          title="Group-site revision label; arXiv maintains its own submission numbering.">
                          [{version.version} · {version.label}]
                        </a>
                      ))}
                      {paper.arxiv ? <a href={`https://arxiv.org/abs/${paper.arxiv}`}>[arXiv:{paper.arxiv}]</a> : null}
                      {paper.bib ? <a href={paper.bib}>[BibTeX{paper.version ? ` · ${paper.version}` : ""}]</a> : null}
                      {paper.relatedVersions?.filter((version) => version.bib).map((version) => (
                        <a key={`${version.version}-bib`} href={version.bib}>[BibTeX · {version.version}]</a>
                      ))}
                      {paper.code ? <a href={paper.code}>[Code]</a> : null}
                      {paper.note && paper.note !== "Early access" ? <span className="citation-note">{paper.note}.</span> : null}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )) : <p className="empty-state">No publications match your search.</p>}
      </div>
    </>
  );
}
