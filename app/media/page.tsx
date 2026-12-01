import { pageMetadata } from "../page-metadata";
import { PressCoverage } from "../press-coverage";
import { PageHeader } from "../site-components";

export const metadata = pageMetadata(
  "Media & Press",
  "From the mathematics behind HBO’s Silicon Valley to the real-world future of compression.",
  "/media/",
);

export const dynamic = "force-static";

export default function MediaPage() {
  return (
    <main id="main-content">
      <PageHeader
        compact
        title="Media & press"
        description="From the mathematics behind HBO’s Silicon Valley to the real-world future of compression."
      />

      <PressCoverage />
    </main>
  );
}
