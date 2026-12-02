import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const html = await readFile(new URL("dist/client/index.html", root), "utf8");
const section = html.match(/<details class="home-work"[\s\S]*?<\/details>/)?.[0];
const catalog = JSON.parse(await readFile(new URL("app/publications/publications.json", root), "utf8"));
const entries = [...section.matchAll(/<article data-publication-id="([^"]+)" data-publication-date="([^"]+)">([\s\S]*?)<\/article>/g)]
  .map(([, id, date, content]) => ({ id, date, content: content.replace(/<!--.*?-->/g, "") }));
const entry = (id) => {
  const item = entries.find((paper) => paper.id === id);
  assert.ok(item, id);
  return item;
};

test("selected work stays collapsed and is newest first by publication or conference date", () => {
  assert.match(section, /^<details class="home-work">/);
  assert.match(section, /<h2>Some selected work<\/h2>/);
  assert.equal(entries.length, 10);
  const dates = entries.map((paper) => paper.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.equal(entries.at(-1).id, "chandak-2019-spring");
  assert.equal(new Set(entries.map((paper) => paper.id)).size, entries.length);
});

test("homepage citations use the same titles, authors, venues and primary links as Publications", async () => {
  for (const item of entries.filter((paper) => paper.date >= "2021")) {
    const paper = catalog.find((paper) => paper.id === item.id);
    assert.ok(paper, item.id);
    assert.ok(item.content.includes(paper.title), paper.title);
    assert.ok(item.content.includes(paper.venue), paper.venue);
    assert.ok(item.content.includes(`href="${paper.href}"`), paper.href);
    for (const name of paper.authors) assert.ok(item.content.includes(name), name);
  }
  const source = await readFile(new URL("app/minimal-home.tsx", root), "utf8");
  assert.match(source, /formatAuthors\(work\.publication\)/);
  assert.match(source, /citationDetails\(work\.publication\)/);
});

test("Agent Memory is cited as IISWC 2026, not as a preprint", () => {
  const { content, date } = entry("omri-2026-agentmemorycharacterizationandsystemimplicatio");
  assert.equal(date, "2026-09-27");
  assert.match(content, /IEEE International Symposium on Workload Characterization \(IISWC\)/);
  assert.match(content, /pp\. 363–376, Sept\. 2026/);
  assert.match(content, /href="https:\/\/doi\.org\/10\.1109\/iiswc71020\.2026\.00040"/);
  assert.match(content, /href="https:\/\/arxiv\.org\/abs\/2606\.06448"/);
  assert.doesNotMatch(content, /Preprint/);
});

test("Win Fast or Lose Slow is selected with its NeurIPS citation and interactive benchmark", () => {
  const { content, date } = entry("kang-2025-winfastorloseslowbalancingspeedandaccuracyinla");
  assert.equal(date, "2025-12-02");
  assert.match(content, /Win Fast or Lose Slow: Balancing Speed and Accuracy in Latency-Sensitive Decisions of LLMs/);
  assert.match(content, /Hao Kang, Qingru Zhang, Han Cai, Weiyuan Xu, Tushar Krishna, Yilun Du, and Tsachy Weissman/);
  assert.match(content, /Neural Information Processing Systems \(NeurIPS\)/);
  assert.match(content, /pp\. 150862–150884/);
  assert.doesNotMatch(content, /167482–167504/);
  assert.match(content, /href="https:\/\/www\.competitive-agent\.com\/">Interactive benchmark/);
});

test("music leads with the ICASSP 2026 paper and links the earlier ISIT 2025 version", () => {
  const { content, date } = entry("gorle-2026-compressionmeetssamplinglz78spaforefficientsym");
  assert.equal(date, "2026-05-03");
  assert.match(content, /Compression meets Sampling: LZ78-SPA for Efficient Symbolic Music Generation/);
  assert.match(content, /Universal compression provides a lightweight CPU-friendly framework for symbolic music generation\./);
  assert.match(content, /Abhiram Gorle, Connor Ding, Sagnik Bhattacharya, Amit Kumar Singh Yadav, and Tsachy Weissman/);
  assert.match(content, /IEEE International Conference on Acoustics, Speech and Signal Processing \(ICASSP\)/);
  assert.match(content, /pp\. 14802–14806, May 2026/);
  assert.match(content, /href="https:\/\/doi\.org\/10\.1109\/icassp55912\.2026\.11461505"/);
  assert.match(content, /href="https:\/\/doi\.org\/10\.1109\/isit63088\.2025\.11195229">Earlier version: LZMidi \(ISIT 2025\)/);
  assert.doesNotMatch(content, /Divija Hasteer/);
  assert.ok(!entries.some((paper) => paper.id === "ding-2025-lzmidicompressionbasedsymbolicmusicgeneration"));
});

test("Naomi's foundational LZ78 work includes its journal citation and original 2024 preprint", () => {
  const { content, date } = entry("sagan-2026-afamilyoflz78baseduniversalsequentialprobabili");
  assert.equal(date, "2026-04");
  assert.match(content, /A Family of LZ78-Based Universal Sequential Probability Assignments/);
  assert.match(content, /Naomi Sagan and Tsachy Weissman/);
  assert.match(content, /IEEE Transactions on Information Theory/);
  assert.match(content, /vol\. 72, no\. 4, pp\. 2557–2583, Apr\. 2026/);
  assert.match(content, /href="https:\/\/doi\.org\/10\.1109\/tit\.2025\.3645223"/);
  assert.match(content, /href="https:\/\/arxiv\.org\/abs\/2410\.06589">Original preprint \(2024\)/);
  assert.match(content, /href="https:\/\/doi\.org\/10\.1109\/isit63088\.2025\.11195681">ISIT 2025 version/);
});

test("selected-work author formatting preserves ItDPDM's equal-contribution credit", () => {
  const { content } = entry("bhattacharya-2025-itdpdminformationtheoreticdiscretepoissondiffu");
  assert.match(content, /Sagnik Bhattacharya\*, Abhiram Gorle\*/);
  assert.match(section, /\* Equal contribution\./);
});
