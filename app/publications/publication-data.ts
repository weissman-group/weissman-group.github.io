import catalog from "./publications.json";
import { publicationMonth, sortPublications } from "./publication-order.mjs";

export type RelatedPublicationVersion = {
  version: string;
  label: string;
  href: string;
  arxiv?: string;
  bib?: string;
  date?: string;
};

export type PublicationAppearance = {
  label: string;
  title?: string;
  authors?: string[];
  equalContribution?: string[];
  venue: string;
  year: number;
  href: string;
  note?: string;
  sources: string[];
};

export type PublicationRecord = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  date: string;
  dateBasis: "journal" | "conference" | "preprint" | "publication";
  dateSource: string;
  type: "journal" | "conference" | "preprint" | "blog" | "book" | "chapter" | "editorial" | "magazine" | "abstract";
  href: string;
  doi?: string;
  arxiv?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  articleNumber?: string;
  series?: string;
  publisher?: string;
  authorRole?: "editors";
  editors?: string[];
  corporateAuthors?: string[];
  month?: string;
  code?: string;
  bib?: string;
  version?: string;
  relatedVersions?: RelatedPublicationVersion[];
  relatedLinks?: { label: string; href: string }[];
  appearances?: PublicationAppearance[];
  note?: string;
  equalContribution?: string[];
  sources: string[];
};

// The JSON catalog is the sole source for citations, research references and
// the downloadable bibliography. Keep author order exactly as on each paper.
export const publicationCatalog: PublicationRecord[] = sortPublications(catalog as PublicationRecord[]);

export function formatAuthors(paper: Pick<PublicationRecord, "authors" | "equalContribution" | "authorRole">, markEqualContribution = true) {
  const names = paper.authors.map((name) =>
    name + (markEqualContribution && paper.equalContribution?.includes(name) ? "*" : "")
  );
  const authors = names.length < 2
    ? names[0]
    : names.length === 2
      ? names.join(" and ")
      : names.slice(0, -1).join(", ") + ", and " + names.at(-1);
  return authors + (paper.authorRole === "editors" ? " (editors)" : "");
}

export function citationDetails(paper: PublicationRecord) {
  const details: string[] = [];
  if (paper.series) details.push(paper.series);
  if (paper.volume) details.push("vol. " + paper.volume);
  if (paper.issue) details.push("no. " + paper.issue);
  if (paper.articleNumber) details.push("Art. " + paper.articleNumber);
  if (paper.pages) details.push((paper.pages.includes("–") ? "pp. " : "p. ") + paper.pages);
  if (paper.publisher && paper.venue !== paper.publisher) details.push(paper.publisher);
  if (paper.note === "Early access") details.push("early access");
  const month = publicationMonth(paper);
  details.push((month ? month + " " : "") + paper.year);
  return details.join(", ");
}
