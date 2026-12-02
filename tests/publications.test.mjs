import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { publicationBibliography, publicationBibTeX, publicationVersions } from "../tools/publication-bibtex.mjs";
import { isOtherWriting, publicationSortDate, sortPublications } from "../app/publications/publication-order.mjs";

const catalog = JSON.parse(await readFile(new URL("../app/publications/publications.json", import.meta.url), "utf8"));
const output = new URL("../dist/client/", import.meta.url);
const html = await readFile(new URL("publications/index.html", output), "utf8");
const main = html.match(/<main[^>]*id="main-content"[\s\S]*?<\/main>/)?.[0];

test("the catalog covers 2021 onward with full authors and traceable citation metadata", () => {
  for (const year of [2021, 2022, 2023, 2024, 2025, 2026]) {
    assert.ok(catalog.some((paper) => paper.year === year), String(year));
  }
  assert.equal(new Set(catalog.map((paper) => paper.id)).size, catalog.length);
  const dois = catalog.filter((paper) => paper.doi).map((paper) => paper.doi.toLowerCase());
  assert.equal(new Set(dois).size, dois.length, "no repeated DOI records");
  for (const paper of catalog) {
    assert.ok(paper.authors.length, paper.title);
    assert.ok(paper.authors.every((name) => name.trim() && !/et al|\.\.\.|…|\*/.test(name)), paper.title + ": full clean names");
    assert.ok(paper.title && paper.venue && paper.href, paper.id);
    assert.ok(Number.isInteger(paper.year) && paper.year >= 2021, paper.id);
    assert.match(paper.date, /^\d{4}(?:-(?:0[1-9]|1[0-2]))?(?:-(?:0[1-9]|[12]\d|3[01]))?$/, paper.id + ": partial ISO publication date");
    assert.ok(paper.date.startsWith(String(paper.year)), paper.id + ": cited year");
    assert.ok(paper.dateSource.startsWith("https://"), paper.id + ": date provenance");
    assert.ok(paper.sources.length && paper.sources.every((url) => url.startsWith("https://")), paper.id + ": sources");
    for (const name of paper.equalContribution ?? []) assert.ok(paper.authors.includes(name), name);
  }
});

test("every catalog record is rendered once in simple numbered year lists", () => {
  assert.ok(main);
  assert.equal((main.match(/<h1>/g) || []).length, 1);
  assert.equal((main.match(/class="bibliography-entry"/g) || []).length, catalog.length);
  assert.equal((main.match(/<ol class="bibliography-list">/g) || []).length, new Set(catalog.map((p) => p.year)).size);
  for (const paper of catalog) assert.ok(main.includes('data-publication-id="' + paper.id + '"'), paper.title);
  assert.doesNotMatch(main, /class="publication-row"|class="publication-index"|Research area|Selected work from 2022|theorem-box/);
  assert.match(main, /<input[^>]+type="search"/);
  assert.match(main, /<select/);
  assert.match(main, /Download BibTeX/);
});

test("ItDPDM preserves both first authors and the equal-contribution markers", () => {
  const paper = catalog.find((paper) => paper.title.startsWith("ItDPDM:"));
  assert.deepEqual(paper.authors, ["Sagnik Bhattacharya", "Abhiram Gorle", "Ahsan Bilal", "Connor Ding", "Amit Kumar Singh Yadav", "Tsachy Weissman"]);
  assert.deepEqual(paper.equalContribution, ["Sagnik Bhattacharya", "Abhiram Gorle"]);
  const row = main.match(new RegExp('<li[^>]+id="' + paper.id + '"[\\s\\S]*?<\\/li>'))?.[0];
  assert.match(row, /Sagnik Bhattacharya\*, Abhiram Gorle\*, Ahsan Bilal/);
  assert.match(main, /\* Equal contribution\./);
  assert.equal(paper.year, 2025);
  assert.match(paper.venue, /Neural Information Processing Systems/);
});

test("the Human Pangenome Project has the complete author list and consortium credit", async () => {
  const paper = catalog.find((item) => item.id === "wang-2022-human-pangenome-project");
  assert.ok(paper);
  assert.equal(paper.title, "The Human Pangenome Project: a global resource to map genomic diversity");
  assert.equal(paper.authors.length, 39);
  assert.equal(paper.authors[0], "Ting Wang");
  assert.equal(paper.authors[29], "Tsachy Weissman");
  assert.equal(paper.authors.at(-1), "Human Pangenome Reference Consortium");
  assert.deepEqual(paper.corporateAuthors, ["Human Pangenome Reference Consortium"]);
  assert.equal(paper.venue, "Nature");
  assert.equal(paper.volume, "604");
  assert.equal(paper.issue, "7906");
  assert.equal(paper.pages, "437–446");
  assert.equal(paper.doi, "10.1038/s41586-022-04601-8");
  assert.equal(paper.date, "2022-04-20");
  assert.equal(paper.dateBasis, "journal");
  assert.equal(paper.note, "Human Pangenome Reference Consortium collaboration");
  const row = main.match(new RegExp('<li[^>]+id="' + paper.id + '"[\\s\\S]*?<\\/li>'))?.[0];
  assert.ok(row);
  for (const name of paper.authors) assert.ok(row.includes(name), name);
  assert.match(row, /Human Pangenome Reference Consortium collaboration/);
  const bib = publicationBibTeX(paper);
  assert.match(bib, /and \{Human Pangenome Reference Consortium\}/);
  assert.match(bib, /pages = \{437--446\}/);
  const bibliography = await readFile(new URL("papers/publications-2021-onward.bib", output), "utf8");
  assert.equal(bibliography.split("@article{" + paper.id + ",").length - 1, 1);
});

test("the added multi-turn LLM paper is an oral workshop paper, not a NeurIPS main-track entry", () => {
  const paper = catalog.find((item) => item.href === "https://openreview.net/forum?id=5gpABTkcUJ");
  assert.ok(paper);
  assert.equal(paper.title, "Quantifying Information Gain and Redundancy in Multi-Turn LLM Conversations");
  assert.deepEqual(paper.authors, ["Abhiram Rao Gorle", "Amit Kumar Singh Yadav", "Tsachy Weissman"]);
  assert.match(paper.venue, /Workshop.*MTI-LLM.*NeurIPS/);
  assert.equal(paper.note, "Oral presentation");
  assert.equal(paper.date, "2025-12-06");
  assert.equal(paper.dateBasis, "conference");
  assert.ok(main.includes(paper.title));
  assert.match(main, /Oral presentation/);
});

test("Tokenizers and non-linear transforms retain the requested equal-contribution groups", () => {
  const tokenizer = catalog.find((item) => item.arxiv === "2601.09039");
  const transforms = catalog.find((item) => item.doi === "10.1098/rsta.2024.0509");
  assert.deepEqual(tokenizer.equalContribution, ["Mete Erdogan", "Abhiram Gorle"]);
  assert.deepEqual(transforms.equalContribution, ["Connor Ding", "Abhiram Gorle", "Jiwon Jeong", "Naomi Sagan"]);
  const plain = main.replace(/<!--.*?-->/g, "");
  assert.match(plain, /Mete Erdogan\*, Abhiram Gorle\*, Shubham Chandak/);
  assert.match(plain, /Connor Ding\*, Abhiram Gorle\*, Jiwon Jeong\*, Naomi Sagan\*, and Tsachy Weissman/);
  assert.ok(!transforms.equalContribution.includes("Tsachy Weissman"));
  for (const paper of [tokenizer, transforms]) {
    const bib = publicationBibTeX(paper);
    assert.doesNotMatch(bib.match(/author = \{[^}]+\}/)?.[0] ?? "", /\*/);
    assert.match(bib, /contributed equally/);
  }
});

test("years and entries are chronological, preferring publication/conference dates to preprint dates", () => {
  const sorted = sortPublications(catalog);
  const rendered = [...main.matchAll(/data-publication-id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(rendered, [...sorted.filter((paper) => !isOtherWriting(paper)), ...sorted.filter(isOtherWriting)].map((paper) => paper.id));
  for (const year of [2021, 2022, 2023, 2024, 2025, 2026]) {
    const dates = sorted.filter((paper) => paper.year === year).map(publicationSortDate);
    assert.deepEqual(dates, [...dates].sort().reverse(), String(year));
  }
  assert.equal(sorted.find((paper) => paper.arxiv === "2505.05082").date, "2025-12-02");
  assert.equal(sorted.find((paper) => paper.arxiv === "2601.09039").date, "2026-06-28");
  assert.equal(sorted.find((paper) => paper.arxiv === "2506.15948").date, "2026-02-26");
  const ksg = sorted.find((paper) => paper.version === "v1");
  assert.equal(ksg.date, "2026-10");
  assert.equal(publicationSortDate(ksg), "2026-10-27");
  assert.equal(ksg.href, "/papers/gorle-weissman-ksg-poisson-transition-2026.pdf");
  assert.equal(publicationSortDate({ year: 2026, title: "Unknown publication month", type: "journal", date: "2026" }), "2026");
  const bib = publicationBibliography(catalog);
  const bibKeys = [...bib.matchAll(/^@\w+\{([^,]+),/gm)].map((match) => match[1]);
  assert.deepEqual(bibKeys, sorted.flatMap(publicationVersions).map((paper) => paper.id));
});

test("publisher metadata replaces stale author names, DOI and venue labels", () => {
  const deletion = catalog.find((p) => p.title.startsWith("Mutual Information Upper Bounds"));
  assert.equal(deletion.authors[0], "Francisco Pernice");
  assert.equal(deletion.doi, "10.1109/tit.2024.3355841");
  const winFast = catalog.find((p) => p.title.startsWith("Win Fast or Lose Slow"));
  assert.equal(winFast.type, "conference");
  assert.equal(winFast.year, 2025);
  assert.equal(winFast.volume, "38");
  assert.equal(winFast.pages, "150862–150884");
  assert.equal(catalog.find((p) => p.title.startsWith("ItDPDM:")).pages, "10860–10915");
  assert.equal(winFast.code, "https://github.com/HaoKang-Timmy/LatencySensitiveBench");
  const genomics = catalog.find((p) => p.title === "Genomic Data Classification via Universal Compression");
  assert.equal(genomics.type, "preprint");
  assert.equal(genomics.venue, "Research Square");
  assert.ok(!catalog.some((p) => p.venue === "ISMB/ECCB"));
});

test("the approved pangenome journal article preserves its byline and the related preprint", () => {
  const paper = catalog.find((item) => item.id === "lee-2023-pan-conserved-segment-tags");
  assert.ok(paper);
  assert.equal(paper.doi, "10.1016/j.crmeth.2023.100543");
  assert.equal(paper.venue, "Cell Reports Methods");
  assert.equal(paper.date, "2023-08-02");
  assert.equal(paper.articleNumber, "100543");
  assert.deepEqual(paper.authors, ["HoJoon Lee", "Stephanie U. Greer", "Dmitri S. Pavlichin", "Bo Zhou", "Alexander E. Urban", "Tsachy Weissman", "Human Pangenome Reference Consortium", "Hanlee P. Ji"]);
  const preprint = catalog.find((item) => item.id === "lee-2022-thehumanpangenomessequenceconservationrevealsa");
  assert.ok(preprint, "do not discard a preprint without a confirmed version relationship");
  assert.ok(preprint.authors.includes("Christopher R. Hughes"));
  assert.equal(paper.relatedLinks[0].href, preprint.href);
  assert.equal(preprint.relatedLinks[0].href, paper.href);
  assert.match(publicationBibTeX(paper), /and \{Human Pangenome Reference Consortium\}/);
});

test("magazine writing and meeting abstracts are clearly separate from research publications", () => {
  const other = main.match(/<details class="bibliography-other"[\s\S]*?<\/details>/)?.[0];
  assert.ok(other);
  assert.match(other, /^<details class="bibliography-other">/);
  assert.match(other, /Other writing and presentations/);
  assert.equal(catalog.filter(isOtherWriting).length, 2);
  assert.match(other, /Magazine article\./);
  assert.match(other, /Meeting abstract\./);
  const research = main.replace(other, "");
  for (const paper of catalog.filter(isOtherWriting)) {
    assert.ok(other.includes(`data-publication-id="${paper.id}"`));
    assert.ok(!research.includes(`data-publication-id="${paper.id}"`));
  }
  assert.match(main.replace(/<!--.*?-->/g, ""), /63 publications · 2 other entries/);
  const magazine = catalog.find((paper) => paper.id === "hwang-2021-forget-jpeg");
  assert.deepEqual(magazine.authors, ["Irena Hwang", "Shubham Chandak", "Kedar Tatwawadi", "Tsachy Weissman"]);
  assert.equal(magazine.date, "2021-10-06");
  assert.match(publicationBibTeX(magazine), /^@article/);
  assert.match(publicationBibTeX(magazine), /journal = \{IEEE Spectrum\}/);
  const abstract = catalog.find((paper) => paper.id === "choi-2026-damop-quantum-sensing");
  assert.equal(abstract.authors.length, 15);
  assert.equal(abstract.date, "2026-06-02");
  assert.match(abstract.note, /presented by Joonhee Choi/);
  assert.match(publicationBibTeX(abstract), /^@misc/);
  assert.match(publicationBibTeX(abstract), /Meeting abstract/);
  assert.ok(!catalog.some((paper) => paper.doi === "10.1093/bioinformatics/btaa1017"));
});

test("workshop credits stay attached to existing papers with traceable metadata", () => {
  const papers = catalog.filter((paper) => paper.appearances?.length);
  assert.equal(papers.length, 5);
  assert.equal(papers.flatMap((paper) => paper.appearances).length, 7);
  for (const paper of papers) {
    for (const appearance of paper.appearances) {
      assert.ok(appearance.label && appearance.venue && appearance.year && appearance.href);
      assert.ok(appearance.sources.length);
      assert.ok(appearance.href.startsWith("https://"));
      for (const name of appearance.equalContribution ?? []) assert.ok(appearance.authors.includes(name));
      assert.match(publicationBibTeX(paper), new RegExp(String(appearance.year)));
    }
  }
  const lota = catalog.find((paper) => paper.arxiv === "2406.16797");
  assert.match(lota.appearances[0].venue, /WANT.*ICML/);
  assert.match(lota.appearances[0].note, /Best Paper Award; oral presentation/);
  assert.match(lota.appearances[1].venue, /ES-FoMo.*ICML/);
  const sparse = catalog.find((paper) => paper.id === "isik-2023-sparse-random-networks");
  assert.deepEqual(sparse.appearances[0].authors.slice(0, 2), ["Francesco Pase", "Berivan Isik"]);
  assert.match(main.replace(/<!--.*?-->/g, ""), /Francesco Pase\*, Berivan Isik\*, Deniz Gündüz/);
  assert.match(publicationBibTeX(sparse), /non-archival workshop version/);
  assert.match(main, /Spotlight talk/);
  assert.match(main, /Theory and Practice of Differential Privacy/);
  assert.match(main, /Leveraging Side Information for Communication-Efficient Federated Learning/);
  const nano = catalog.find((paper) => paper.doi === "10.1038/s41598-023-29267-8");
  assert.equal(nano.relatedLinks[0].href, "https://doi.org/10.1101/2021.06.09.447198");
});

test("published papers and extended journal versions remain distinct without duplicate preprints", () => {
  assert.equal(catalog.filter((p) => p.arxiv === "2505.05082").length, 1);
  assert.ok(catalog.some((p) => p.doi === "10.1109/isit63088.2025.11195681"));
  assert.ok(catalog.some((p) => p.doi === "10.1109/tit.2025.3645223"));
  assert.ok(catalog.some((p) => p.doi === "10.1109/isit63088.2025.11195445"));
  assert.ok(catalog.some((p) => p.doi === "10.1109/tit.2025.3633236"));
  assert.equal(catalog.filter((p) => p.title.startsWith("Neural Network Compression for Noisy Storage")).length, 1);
  assert.ok(catalog.some((p) => p.title.startsWith("Majority Vote Compressed")));
  assert.ok(catalog.some((p) => p.title === "Over-the-Air Histogram Estimation"));
});

test("the downloadable BibTeX is generated from the full catalog with clean author fields", async () => {
  const bib = await readFile(new URL("papers/publications-2021-onward.bib", output), "utf8");
  assert.equal(bib, publicationBibliography(catalog));
  assert.equal((bib.match(/^@/gm) || []).length, catalog.flatMap(publicationVersions).length);
  const itdpdm = publicationBibTeX(catalog.find((p) => p.title.startsWith("ItDPDM:")));
  assert.match(itdpdm, /author = \{Sagnik Bhattacharya and Abhiram Gorle and Ahsan Bilal and Connor Ding and Amit Kumar Singh Yadav and Tsachy Weissman\}/);
  assert.match(itdpdm, /Sagnik Bhattacharya and Abhiram Gorle contributed equally/);
  assert.doesNotMatch(itdpdm, /Bhattacharya\*|Gorle\*/);
});

test("the externally cited KSG v1 PDF remains byte-for-byte unchanged at its original URL", async () => {
  const paper = catalog.find((item) => item.title === "A Poisson Transition and Bias Law for KSG Mutual-Information Estimation");
  assert.equal(paper.version, "v1");
  assert.equal(paper.href, "/papers/gorle-weissman-ksg-poisson-transition-2026.pdf");
  assert.equal(paper.year, 2026);
  assert.equal(paper.month, "Oct.");
  assert.equal(paper.arxiv, undefined, "the archived v1 must not inherit the revised arXiv identifier");
  for (const file of [new URL("../public" + paper.href, import.meta.url), new URL(paper.href.slice(1), output)]) {
    const bytes = await readFile(file);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), "7e92cbf3a392a7db7e0a1d336124f9648a04916f851715ef5072e5f1fa9151e1");
  }
  const originalBib = await readFile(new URL(paper.bib.slice(1), output), "utf8");
  assert.match(originalBib, /@misc\{gorle2026poisson,/);
  assert.match(originalBib, /version = \{v1\}/);
  assert.match(originalBib, /url\s*= \{https:\/\/weissman-group\.github\.io\/papers\/gorle-weissman-ksg-poisson-transition-2026\.pdf\}/);
  assert.doesNotMatch(originalBib, /arxiv|\beprint\s*=|Tech\. Rep/i);
});

test("KSG revision links and BibTeX distinguish the hosted v1 from the revised arXiv manuscript", async () => {
  const paper = catalog.find((item) => item.version === "v1");
  const [v1, v2] = publicationVersions(paper);
  assert.equal(v2.version, "v2");
  assert.equal(v2.href, "https://arxiv.org/abs/2610.37941");
  assert.equal(v2.arxiv, "2610.37941");
  const row = main.match(new RegExp('<li[^>]+id="' + paper.id + '"[\\s\\S]*?<\\/li>'))?.[0]?.replace(/<!--.*?-->/g, "");
  assert.match(row, /\[v1 · Original PDF\]/);
  assert.match(row, /\[v2 · arXiv \(updated\)\]/);
  assert.match(row, /\[BibTeX · v1\]/);
  assert.match(row, /\[BibTeX · v2\]/);
  assert.match(row, /arXiv maintains its own submission numbering/);
  const firstCitation = publicationBibTeX(v1);
  assert.doesNotMatch(firstCitation, /\beprint\s*=|archivePrefix/);
  assert.match(firstCitation, /version = \{v1\}/);
  const secondCitation = await readFile(new URL(v2.bib.slice(1), output), "utf8");
  assert.equal(secondCitation, publicationBibTeX(v2));
  assert.match(secondCitation, /version = \{v2\}/);
  assert.match(secondCitation, /eprint = \{2610\.37941\}/);
  assert.match(secondCitation, /url = \{https:\/\/arxiv\.org\/abs\/2610\.37941\}/);
  assert.doesNotMatch(secondCitation, /eprint = \{2610\.37941v2\}/);
});

test("publication formatting is scoped and accessible without changing the approved font system", async () => {
  const css = await readFile(new URL("../app/publications/publications.css", import.meta.url), "utf8");
  assert.match(css, /font-family: var\(--sans\)/);
  assert.doesNotMatch(css, /@font-face|font-family: "(?!Source Sans 3|Baskervville)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 700px\)/);
  assert.match(main, /aria-label="Publication years"/);
  assert.match(main, /role="status"/);
  assert.match(main, /dateTime="2026-12-02"|datetime="2026-12-02"/);
});
