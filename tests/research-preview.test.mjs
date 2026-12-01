import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../dist/client/", import.meta.url);
const researchHtml = async () => readFile(new URL("research/index.html", output), "utf8");

test("research has the requested opening and four stable section anchors", async () => {
  const html = await researchHtml();
  const main = html.match(/<main[^>]*id="main-content"[\s\S]*?<\/main>/)?.[0];
  assert.ok(main);
  assert.equal((main.match(/<h1>/g) || []).length, 1);
  assert.match(main, /<h1>Research<\/h1><p class="research-guiding-label">Guiding problem<\/p><p>We study the fundamental limits of representing, transmitting, and learning from data\./);
  assert.match(main, /How many observations or bits does a task require, and how much computation does it take to approach those limits\?/);
  assert.equal((main.match(/class="research-area"/g) || []).length, 4);
  for (const id of ["universal-information", "information-computation", "learning-generation", "science"]) {
    assert.ok(main.includes('id="' + id + '"'), id);
  }
  assert.doesNotMatch(main, /Research directions|Research areas|class="roman"|class="topic-list"|class="selected-papers"/);
  assert.doesNotMatch(main, /<li\b|<ol\b|<ul\b|utm_source|chatgpt\.com/);
  assert.match(main, /class="research-area-question">Which bits matter when time, memory, or compute is scarce\?<\/p><p>We study the cost/);
  const allLinks = [...main.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(allLinks.at(-1)[1], "All publications");
  assert.equal((main.match(/>All publications<\/a>/g) || []).length, 1);
});

test("all 18 projects are semantic articles with headings, summaries and supporting links", async () => {
  const html = await researchHtml();
  const articles = [...html.matchAll(/<article class="research-project" id="([^"]+)">([\s\S]*?)<\/article>/g)];
  assert.equal(articles.length, 18);
  assert.equal(new Set(articles.map(match => match[1])).size, 18);
  for (const [,id,body] of articles) {
    assert.equal((body.match(/<h3>/g) || []).length, 1, id + ": h3");
    assert.match(body, /<p>[^<]+<\/p>/, id + ": summary");
    assert.match(body, /<a href="https:\/\//, id + ": supporting link");
  }
  for (const text of [
    "For every sequence over a finite alphabet",
    "For almost every sequence it generates",
    "known, invertible discrete memoryless channel",
    "For a stationary source and a fixed lookahead or delay",
    "number of independent training examples grows",
    "For stationary ergodic signals",
    "For a nearly deterministic Gaussian channel",
    "349 to 195 ms",
    "ten memory systems across two benchmarks",
    "96–98%",
    "Across seven lesions",
  ]) assert.ok(html.includes(text), text);
  assert.match(html, /Related work on estimation/);
  assert.equal((html.match(/href="https:\/\/arxiv\.org\/abs\/2509\.22615"/g) || []).length, 1);
});

test("both music placements share both conference references in the requested order", async () => {
  const html = await researchHtml();
  const refs = [
    "https://doi.org/10.1109/ISIT63088.2025.11195229",
    "https://doi.org/10.1109/ICASSP55912.2026.11461505",
  ];
  for (const id of ["phrase-dictionary-learning", "lz78-music"]) {
    const body = html.match(new RegExp('<article class="research-project" id="' + id + '">([\\s\\S]*?)<\\/article>'))?.[1];
    assert.ok(body, id);
    assert.ok(body.indexOf(refs[0]) < body.indexOf(refs[1]), id + ": conference order");
    assert.match(body, />ISIT 2025<\/a>/);
    assert.match(body, />ICASSP 2026<\/a>/);
  }
  const source = await readFile(new URL("../app/research/research-content.ts", import.meta.url), "utf8");
  for (const href of refs) assert.equal(source.split(href).length - 1, 1, "Shared reference declared once");
  assert.match(source, /import \{ publications, type Publication \} from "\.\.\/site-data"/);
  const precision = html.match(/<article class="research-project" id="model-precision">([\s\S]*?)<\/article>/)?.[1];
  assert.match(precision, /<h3><a href="https:\/\/arxiv\.org\/abs\/2505\.19481"/);
  assert.match(precision, /href="https:\/\/www\.competitive-agent\.com\/"[^>]*>Interactive benchmark<\/a>/);
  assert.match(html, /href="https:\/\/doi\.org\/10\.1109\/ISIT62367\.2026\.11654132"/);
});

test("research restores the earlier fonts and sizes while preserving the new reading layout", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const researchStyles = css.slice(css.indexOf("/* Research preview:"), css.indexOf('@font-face {\n  font-family: "Newsreader";'));
  const h1 = researchStyles.match(/\.research-page \.research-intro h1 \{([^}]+)\}/)[1];
  const h2 = researchStyles.match(/\.research-page \.research-area-intro h2 \{([^}]+)\}/)[1];
  const h3 = researchStyles.match(/\.research-page \.research-project h3 \{([^}]+)\}/)[1];
  for (const heading of [h1, h2]) {
    assert.match(heading, /font-family: "Baskervville", var\(--serif\)/);
    assert.match(heading, /font-weight: 400/);
  }
  assert.match(h1, /font-size: 64px/);
  assert.match(h2, /font-size: 38px/);
  assert.match(h3, /font-family: var\(--sans\)/);
  assert.match(h3, /font-size: 20px/);
  assert.match(h3, /font-weight: 500/);
  assert.match(h3, /line-height: 28px/);
  assert.match(researchStyles, /@media \(max-width: 820px\)/);
  assert.match(researchStyles, /font-size: 52px/);
  assert.match(researchStyles, /font-size: 34px/);
  assert.match(researchStyles, /width: min\(920px, var\(--page\)\)/);
  assert.match(researchStyles, /max-width: 68ch/);
  assert.match(researchStyles, /gap: 24px/);
  assert.match(researchStyles, /\.research-page a:focus-visible \{\s*outline: 2px solid var\(--cardinal\)/);
  assert.ok((await readFile(new URL("fonts/baskervville-latin-400.woff2", output))).length > 10000);
  assert.ok((await readFile(new URL("fonts/source-sans-3-latin-variable.woff2", output))).length > 10000);
});

test("the preview footer retains Contact with the address and names Tsachy", async () => {
  const html = await researchHtml();
  const footer = html.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(footer);
  assert.match(footer, /Tsachy Weissman ↗/);
  assert.doesNotMatch(footer, /Faculty page/);
  assert.match(footer, /<p class="footer-label"><a href="\/contact\/">Contact ↗<\/a><\/p><address>/);
});
