// Generate export citations from the same catalog used by the Publications page.
// Contribution markers belong in notes, never inside BibTeX author names.
import { publicationMonth, sortPublications } from "../app/publications/publication-order.mjs";
const tex = (value) => String(value).replace(/[&#%_]/g, (character) => "\\" + character);
const bibType = {
  journal: "article", editorial: "article", magazine: "article", conference: "inproceedings",
  preprint: "misc", blog: "misc", book: "book", chapter: "incollection", abstract: "misc",
};

export function publicationBibTeX(paper) {
  const authors = paper.authors.map((name) =>
    paper.corporateAuthors?.includes(name) ? "{" + tex(name) + "}" : tex(name)
  ).join(" and ");
  const fields = [
    [paper.authorRole === "editors" ? "editor" : "author", authors],
    ["title", "{" + tex(paper.title) + "}"],
    ["year", String(paper.year)],
  ];
  if (["journal", "editorial", "magazine"].includes(paper.type)) fields.push(["journal", tex(paper.venue)]);
  if (["conference", "chapter"].includes(paper.type)) fields.push(["booktitle", tex(paper.venue)]);
  if (paper.type === "preprint") fields.push(["howpublished", paper.venue === "Preprint" ? "Preprint" : "Preprint (" + tex(paper.venue) + ")"]);
  if (paper.type === "blog") fields.push(["howpublished", "Research blog"]);
  if (paper.type === "abstract") fields.push(["howpublished", tex(paper.venue)]);
  for (const field of ["volume", "series", "publisher", "doi", "version", "date"]) {
    if (paper[field]) fields.push([field, tex(paper[field])]);
  }
  if (paper.issue) fields.push(["number", tex(paper.issue)]);
  if (paper.articleNumber) fields.push(["eid", tex(paper.articleNumber)]);
  if (paper.pages) fields.push(["pages", tex(paper.pages.replace(/–/g, "--"))]);
  if (paper.editors) fields.push(["editor", paper.editors.map(tex).join(" and ")]);
  const month = publicationMonth(paper);
  if (month) fields.push(["month", tex(month)]);
  if (paper.arxiv) fields.push(["archivePrefix", "arXiv"], ["eprint", paper.arxiv]);
  const notes = [];
  if (paper.type === "magazine") notes.push("Magazine article");
  if (paper.type === "abstract") notes.push("Meeting abstract");
  if (paper.version) notes.push("Group-site manuscript revision " + paper.version);
  if (paper.equalContribution?.length) notes.push(paper.equalContribution.join(" and ") + " contributed equally");
  if (paper.note) notes.push(paper.note);
  for (const appearance of paper.appearances ?? []) {
    const title = appearance.title ? appearance.title + ", " : "";
    const authors = appearance.authors ? appearance.authors.join(", ") + ", " : "";
    notes.push(appearance.label + ": " + authors + title + appearance.venue + ", " + appearance.year +
      (appearance.note ? " (" + appearance.note + ")" : "") + "; " + appearance.href);
    if (appearance.equalContribution?.length) notes.push(appearance.equalContribution.join(" and ") + " contributed equally to that version");
  }
  for (const link of paper.relatedLinks ?? []) notes.push(link.label + ": " + link.href);
  if (notes.length) fields.push(["note", tex(notes.join(". "))]);
  const href = paper.href.startsWith("/") ? "https://weissman-group.github.io" + paper.href : paper.href;
  fields.push(["url", tex(href)]);
  return "@" + (bibType[paper.type] ?? "misc") + "{" + paper.id + ",\n" +
    fields.map(([name, value]) => "  " + name + " = {" + value + "}").join(",\n") +
    "\n}\n";
}

export function publicationBibliography(publications) {
  return "% Weissman Research Group: publications from 2021 onward.\n" +
    "% Generated from app/publications/publications.json.\n\n" +
    sortPublications(publications).flatMap(publicationVersions).map(publicationBibTeX).join("\n");
}

// Version numbers here describe manuscript revisions on the group site, not
// arXiv's independently numbered submissions. Inherit shared citation metadata
// but keep each revision's URL, eprint identifier and BibTeX record distinct.
export function publicationVersions(paper) {
  const { relatedVersions = [], ...primary } = paper;
  return [primary, ...relatedVersions.map((revision) => ({
    ...primary,
    ...revision,
    id: `${primary.id}-${revision.version}`,
  }))];
}
