"use client";

import { useMemo, useState } from "react";
import { PublicationRow } from "../site-components";
import type { Publication } from "../site-data";

const topics = ["All", "Theory", "Learning", "Systems", "Science"] as const;

export function PublicationArchive({
  publications,
}: {
  publications: Publication[];
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<(typeof topics)[number]>("All");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return publications.filter((publication) => {
      const matchesTopic = topic === "All" || publication.topic === topic;
      const haystack = [
        publication.title,
        publication.authors,
        publication.venue,
        publication.note,
        publication.year,
      ]
        .join(" ")
        .toLowerCase();
      return matchesTopic && (!normalized || haystack.includes(normalized));
    });
  }, [publications, query, topic]);

  const years = [...new Set(filtered.map(publication => publication.year))]
    .sort((a, b) => b - a);

  return (
    <>
      <div className="filter-panel" role="search">
        <label className="filter-field">
          <span className="filter-label">Search the archive</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. LZ78, Weissman, genomics…"
            type="search"
            value={query}
          />
        </label>
        <label className="filter-field">
          <span className="filter-label">Research area</span>
          <select
            onChange={(event) =>
              setTopic(event.target.value as (typeof topics)[number])
            }
            value={topic}
          >
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <p className="result-count" aria-live="polite">
          {filtered.length} result{filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="publication-years">
        {filtered.length ? (
          years.map(year => (
            <section className="publication-year" key={year} aria-labelledby={`publications-${year}`}>
              <h2 id={`publications-${year}`}>{year}</h2>
              <div className="publication-list">
                {filtered.filter(publication => publication.year === year).map(publication => (
                  <PublicationRow
                    index={filtered.indexOf(publication) + 1}
                    key={publication.title}
                    publication={publication}
                  />
                ))}
              </div>
            </section>
          ))
        ) : (
          <p className="empty-state">No papers match those filters.</p>
        )}
      </div>
    </>
  );
}
