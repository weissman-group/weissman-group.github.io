import { pageMetadata } from "../page-metadata";
import { PageHeader } from "../site-components";
import { publicationCatalog } from "./publication-data";
import { PublicationArchive } from "./publication-archive";
import "./publications.css";

export const metadata = pageMetadata(
  "Publications",
  "Publications from the Weissman Research Group, 2021 onward, with full author lists, venues, years, and paper links.",
  "/publications/",
);

export const dynamic = "force-static";

export default function PublicationsPage() {
  return (
    <main id="main-content" className="publications-page">
      <PageHeader compact title="Publications"
        description="2021 onward. Full citations, newest first within each year." />
      <div className="content-section bibliography">
        <PublicationArchive publications={publicationCatalog} />
        <div className="bibliography-footer">
          <p>Earlier publications:{" "}
            <a href="https://scholar.google.com/citations?user=nTiSnwUAAAAJ&hl=en">Google Scholar</a>
            {" · "}<a href="https://dblp.org/pid/34/2720.html">DBLP</a>.
          </p>
          <p>Last updated <time dateTime="2026-12-01">December 1, 2026</time>.</p>
        </div>
      </div>
    </main>
  );
}
