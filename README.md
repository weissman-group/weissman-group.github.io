# Weissman Research Group

A formal research-group website for Tsachy Weissman’s group at Stanford, organized around the I³ theme: Information, Intelligence, and Inference. The site includes persistent light and dark themes, is built with React, TypeScript, and vinext, and exports as static HTML for GitHub Pages.

## Pages

- Home — three-line research identity, a short introduction, and selected projects
- Research — four research pillars with selected papers
- People — PI, advisees, affiliates, visitors, and selected alumni
- Publications — searchable and filterable recent-work archive
- News & press — group-member updates, awards, talks, internships, and selected coverage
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
will appear automatically when filled in. A `scholar` link to an exact profile is
labeled "Scholar"; a Scholar author search is labeled "Search papers."

Publication metadata is kept in the `publications` array in the same file. The
archive groups selected work by year, currently back to 2022. Venue corrections
use publisher records, including the Royal Society article DOI
`10.1098/rsta.2024.0509` and LZMidi's ISIT DOI `10.1109/ISIT63088.2025.11195229`.
Group announcements are maintained in `app/news/page.tsx`.
Homepage projects are in `app/minimal-home.tsx`. Press coverage is shared between
News & press and the existing Media archive in `app/press-coverage.tsx`.
The homepage uses locally hosted Baskervville; body text and navigation use
locally hosted Source Sans 3. Font licenses are included in `public/fonts/`.
