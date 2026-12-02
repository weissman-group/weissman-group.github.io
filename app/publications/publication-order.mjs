/**
 * @typedef {{year: number, title: string, type?: string, date?: string,
 *   relatedVersions?: {date?: string}[]}} DatedPublication
 */

/** @param {{type?: string}} paper */
export function isOtherWriting(paper) {
  return paper.type === "magazine" || paper.type === "abstract";
}

/** @param {DatedPublication} paper */
export function publicationSortDate(paper) {
  // Preserve partial precision: YYYY and YYYY-MM never pretend to specify a day.
  const dates = [paper.date ?? String(paper.year)];
  if (paper.type === "preprint") {
    for (const revision of paper.relatedVersions ?? []) {
      if (revision.date?.startsWith(String(paper.year))) dates.push(revision.date);
    }
  }
  return dates.sort().at(-1) ?? String(paper.year);
}

/** @param {DatedPublication} a @param {DatedPublication} b */
export function comparePublications(a, b) {
  return b.year - a.year ||
    publicationSortDate(b).localeCompare(publicationSortDate(a)) ||
    a.title.localeCompare(b.title, "en");
}

/** @template {DatedPublication} T @param {T[]} papers @returns {T[]} */
export function sortPublications(papers) {
  return [...papers].sort(comparePublications);
}

/** @param {{date?: string, month?: string}} paper */
export function publicationMonth(paper) {
  const months = ["Jan.", "Feb.", "Mar.", "Apr.", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
  return paper.month ?? months[Number(paper.date?.split("-")[1]) - 1] ?? "";
}
