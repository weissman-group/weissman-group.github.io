import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../dist/client/", import.meta.url);

test("all group routes load one shared two-family typography system", async () => {
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/site-typography.css", import.meta.url), "utf8");
  assert.match(layout, /import "\.\/site-typography\.css"/);
  assert.match(css, /--serif: "Baskervville"/);
  assert.match(css, /--sans: "Source Sans 3"/);
  assert.match(css, /--type-page-title: 64px/);
  assert.match(css, /--type-section-title: 38px/);
  assert.match(css, /--type-item-title: 20px/);
  assert.match(css, /--type-body: 18px/);
  assert.match(css, /#main-content h3 \{\s*font-family: var\(--sans\)/);
  assert.match(css, /\.site-header \.wordmark strong \{\s*font-family: var\(--serif\)/);
  assert.doesNotMatch(css, /font-family: "(?:Newsreader|Computer Modern|STIX Two Text)"/);
});

test("homepage hierarchy and true italic faces are retained without a third text family", async () => {
  const css = await readFile(new URL("../app/site-typography.css", import.meta.url), "utf8");
  assert.match(css, /#main-content \.group-home-title \{[\s\S]*?font-size: 88px/);
  assert.match(css, /#main-content \.home-motto \{\s*font-family: var\(--serif\);[\s\S]*?font-style: italic/);
  for (const file of ["baskervville-latin-400.woff2", "source-sans-3-latin-variable.woff2", "baskervville-italic-400.ttf", "source-sans-3-italic-400.ttf"]) {
    assert.ok((await readFile(new URL("fonts/" + file, output))).length > 10000, file);
  }
  for (const file of ["baskervville-OFL.txt", "source-sans-3-OFL.txt"]) {
    assert.match(await readFile(new URL("fonts/" + file, output), "utf8"), /SIL OPEN FONT LICENSE/);
  }
});

test("every group route includes the shared typography stylesheet", async () => {
  for (const file of ["index.html", "research/index.html", "people/index.html", "publications/index.html", "news/index.html", "outreach/index.html", "media/index.html", "software/index.html", "courses/index.html", "contact/index.html", "community/index.html", "404.html"]) {
    const html = await readFile(new URL(file, output), "utf8");
    const styles = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)]
      .map(([tag]) => tag.match(/href="([^"]+)"/)?.[1])
      .filter(Boolean);
    assert.ok(styles.length, file + ": stylesheets exist");
    const combined = (await Promise.all(styles.map((href) =>
      readFile(new URL(href.replace(/^\//, ""), output), "utf8")
    ))).join("\n");
    assert.match(combined, /--type-page-title/, file);
    assert.match(combined, /Baskervville/, file);
    assert.match(combined, /Source Sans 3/, file);
  }
});

test("standalone proof pages keep their independent styles and mathematics", async () => {
  for (const file of ["ck/home.html", "ck/blog.html", "ck/lean-writeup.html", "ck/prompting.html"]) {
    const source = await readFile(new URL("../public/" + file, import.meta.url));
    const exported = await readFile(new URL(file, output));
    assert.deepEqual(exported, source, file);
    assert.doesNotMatch(exported.toString(), /site-typography\.css/);
  }
});
