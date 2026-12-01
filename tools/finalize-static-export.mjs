import { access, copyFile, mkdir, readdir, writeFile } from "node:fs/promises";

const root = new URL("../dist/client/", import.meta.url);
const origin = new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://weissman-group.github.io");
const entries = await readdir(root, { withFileTypes: true });
const publicRoot = new URL("../public/", import.meta.url);
const publicIndexes = new Set();
for (const entry of await readdir(publicRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  try {
    await access(new URL(`${entry.name}/index.html`, publicRoot));
    publicIndexes.add(entry.name);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
const routes = entries
  .filter(entry => entry.isFile() && entry.name.endsWith(".html") && !["index.html", "404.html"].includes(entry.name))
  .map(entry => entry.name.slice(0, -5))
  .sort();

// GitHub Pages serves /route from route.html, but /route/ needs route/index.html.
// Keep both forms available, with one canonical URL in the rendered document.
for (const route of routes) {
  const directory = new URL(`${route}/`, root);
  // Asset directories such as /people/ may share a route. Preserve their contents,
  // and refuse to replace an independently authored public index such as /ck/.
  if (publicIndexes.has(route)) {
    throw new Error(`Refusing to overwrite existing public index: ${route}`);
  }
  await mkdir(directory, { recursive: true });
  await copyFile(new URL(`${route}.html`, root), new URL("index.html", directory));
}

const locations = ["/", ...routes.map(route => `/${route}/`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.map(path => `  <url><loc>${new URL(path, origin).href}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(new URL("sitemap.xml", root), sitemap);
console.log(`Prepared ${routes.length} directory routes and sitemap for GitHub Pages.`);
