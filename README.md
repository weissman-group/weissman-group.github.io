# Weissman Research Group

A formal research-group website for Tsachy Weissman’s group at Stanford, organized around the I³ theme: Information, Intelligence, and Inference. The site includes persistent light and dark themes, is built with React, TypeScript, and vinext, and exports as static HTML for GitHub Pages.

## Pages

- Home — three-line research identity, group introduction, and collapsible Selected Work
- Research — four research pillars with selected papers
- People — PI, advisees, affiliates, visitors, and selected alumni
- Publications — searchable and filterable recent-work archive
- News — group-member updates, awards, talks, and internships
- Software & Patents — implementations, estimators, and patent archive
- Courses — teaching and current course links
- Outreach — Compression Forum, STEM to SHTEM, and related initiatives
- Media & Press — selected coverage and cultural appearances

## Local development

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The static GitHub Pages artifact is generated in `dist/client`.

The build also generates directory index files for the main pages, so both
`/people` and `/people/` work on GitHub Pages. Each page uses its own trailing-slash
canonical URL. The generated sitemap covers the main group pages; the CK
publication retains its separately approved indexing policy.

## GitHub Pages

The included workflow at `.github/workflows/deploy-pages.yml` builds and deploys the site whenever `main` is updated. In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source.

Use either an `owner.github.io` repository or a custom domain. The current vinext release does not reliably export a GitHub Pages project subpath (`owner.github.io/repository`), so the workflow stops with a clear error rather than publishing broken asset links. Project-site support can be enabled after upgrading vinext and validating its `basePath` export.

## Content maintenance

Most editorial content is in `app/site-data.ts`. Before a public launch, confirm the current people roster and teaching schedule with the group; research affiliations change more quickly than publication records.

Student research descriptions are currently blank in `people.phd[].detail` and
will appear automatically when filled in. All Google Scholar links are labeled
"Scholar"; entries without a confirmed profile retain their Scholar author-search URL.

Publication metadata is kept in `app/publications/publications.json`. The archive
covers 2021 onward and groups full citations newest first within each year.
Workshop credits belong in a paper's `appearances` array, with their own sources
and author order where necessary; they do not create duplicate research records.
Magazine articles and meeting abstracts are labeled explicitly and shown in the
expandable **Other writing and presentations** section. Both search and the
downloadable BibTeX include these records and the workshop metadata.
The original, externally cited KSG v1 PDF must not be replaced or renamed; its
arXiv update stays a separately labeled related version.
Group announcements are maintained in `app/news/page.tsx`.
Homepage selections and descriptions are in `app/selected-work.ts`; full citations
come from the publication catalog and are rendered by `app/minimal-home.tsx`.
The headline and italic motto use locally hosted Baskervville; navigation and
body copy use Source Sans 3. Font licenses are included in `public/fonts/`.
