import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../dist/client/", import.meta.url);
const route = async (name) => readFile(new URL(`${name}/index.html`, output), "utf8");
const mainContent = (html) => html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];

test("people uses the supplied biography verbatim and retains two dated honors", async () => {
  const html = await route("people");
  const main = mainContent(html);
  assert.ok(main);
  assert.match(main, /id="tsachy-weissman">Tsachy Weissman<\/h2>/);
  assert.match(main, /Department of Electrical Engineering, Stanford University/);
  const biography = main.match(/<p class="pi-biography">([\s\S]*?)<\/p>/)?.[1];
  assert.ok(biography);
  const normalize = (text) => text.replace(/&#x27;|&#39;|&apos;/g, "'").replace(/\s+/g, " ").trim();
  assert.equal(normalize(biography), normalize("Tsachy's research focuses on Information Theory, Data Compression and Communications, Statistical Signal Processing, Machine Learning, the interplay between them, and their applications, with recent focus on applications to genomic data compression and processing. He is inventor of several patents and involved in several companies as member of the technical board. IEEE fellow, he serves on the board of governors of the information theory society as well as the editorial boards of the Transactions on Information Theory and Foundations and Trends in Communications and Information Theory. He is founding Director of the Stanford Compression Forum."));
  assert.doesNotMatch(biography, /DNA classification|each class of sequences|fewest bits/);
  const honors = main.match(/<section class="selected-honors"[\s\S]*?<\/section>/)?.[0];
  assert.ok(honors);
  assert.equal((honors.match(/<li>/g) || []).length, 2);
  assert.match(honors, /<time dateTime="2012">2012<\/time>/i);
  assert.match(honors, /<time dateTime="2006">2006<\/time>/i);
  assert.match(honors, /<cite>Universal Discrete Denoising: Known Channel<\/cite>/);
  assert.doesNotMatch(main, /Leadership and recognition|recipient of research and teaching distinctions/i);
  assert.equal((main.match(/Robert and Barbara Kleist Professor/g) || []).length, 1);
  assert.ok(main.indexOf("selected-honors") < main.indexOf('id="current-members"'));
  assert.match(main, /href="https:\/\/www\.linkedin\.com\/in\/yasmine-omri-3139241bb\/"/);
  assert.doesNotMatch(main, /tambelab\.stanford\.edu\/people\/yasmine/);
});

test("News navigation opens one Group updates heading without a repeated preamble", async () => {
  const html = await route("news");
  const main = mainContent(html);
  assert.match(main, /<h1 id="group-updates">Group updates<\/h1>/);
  assert.equal((main.match(/<h1\b/g) || []).length, 1);
  assert.doesNotMatch(main, /<h2[^>]*>Group updates|Short announcements|Updates about group members/);
  assert.match(html, /href="\/news\/"[^>]*>News<\/a>/);
  assert.match(main, /Jiwon, Matt and Naomi/);
});

test("press leads with research and groups all four Silicon Valley stories", async () => {
  const main = mainContent(await route("media"));
  assert.match(main, /<h1 id="media-title">Media &amp; press<\/h1>/);
  assert.equal((main.match(/<h1\b/g) || []).length, 1);
  assert.doesNotMatch(main, /real-world future|Selected coverage|broader influence|editorial-index|editorial-spacer/);
  const stories = [...main.matchAll(/<article class="press-story">([\s\S]*?)<\/article>/g)];
  assert.equal(stories.length, 6);
  assert.match(stories[0][1], /Humans compress images better than algorithms/);
  assert.match(stories[0][1], /At the same bit budget, viewers often preferred the resulting reconstruction to the compressed image produced by WebP/);
  assert.match(stories[1][1], /StageCast/);
  const series = main.match(/<section class="press-series"[\s\S]*?<\/section>/)?.[0];
  assert.ok(series);
  assert.equal((series.match(/<article\b/g) || []).length, 4);
  assert.match(series, /Vinith Misra advised the writers/);
  assert.match(series, /Misra devised the Weissman score/);
  assert.deepEqual([...series.matchAll(/<time dateTime="(\d{4})"/gi)].map((m) => m[1]), ["2019", "2014", "2014", "2014"]);
  for (const [, story] of stories) {
    assert.match(story, /class="press-outlet"/);
    assert.match(story.replaceAll("<!-- -->", ""), /<a href="https:[^"]+">[^<]+<span class="press-link-arrow" aria-hidden="true">↗<\/span><\/a>/);
  }
});

test("reading styles are scoped and provide local upright and italic STIX faces", async () => {
  const css = await readFile(new URL("../app/reading-pages.css", import.meta.url), "utf8");
  assert.match(css, /--reading-serif: "STIX Two Text"/);
  assert.match(css, /grid-template-columns: 170px minmax\(0, 1fr\)/);
  assert.match(css, /scroll-margin-top: 110px/);
  assert.match(css, /a:focus-visible/);
  assert.match(css, /@media \(max-width: 600px\)/);
  for (const file of ["stix-two-text-latin-400.woff2", "stix-two-text-latin-ext-400.woff2", "stix-two-text-latin-italic-400.woff2", "stix-two-text-latin-ext-italic-400.woff2"]) {
    const bytes = await readFile(new URL(`fonts/${file}`, output));
    assert.equal(bytes.subarray(0, 4).toString(), "wOF2");
    assert.ok(bytes.length > 10000);
  }
  assert.match(await readFile(new URL("fonts/stix-two-text-OFL.txt", output), "utf8"), /SIL OPEN FONT LICENSE/);
});

test("each edited reading page has a visible last-updated date", async () => {
  for (const name of ["people", "news", "media"]) {
    const main = mainContent(await route(name));
    assert.match(main, /Last updated <time dateTime="2026-12-02">December 2, 2026<\/time>/i);
  }
});
