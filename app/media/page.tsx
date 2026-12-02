import { pageMetadata } from "../page-metadata";
import "../reading-pages.css";

export const metadata = pageMetadata(
  "Media & press",
  "Reporting on image compression, live performance, and the science behind HBO’s Silicon Valley.",
  "/media/",
);

export const dynamic = "force-static";

const researchStories = [
  {
    year: "2019",
    outlet: "Stanford Report",
    title: "Humans compress images better than algorithms",
    href: "https://news.stanford.edu/stories/2019/03/humans-compress-images-better-algorithms",
    description:
      "One person described a photograph to another using text and links to public images. At the same bit budget, viewers often preferred the resulting reconstruction to the compressed image produced by WebP.",
  },
  {
    year: "2021",
    outlet: "Stanford Report",
    title: "New StageCast tool facilitates online performances",
    href: "https://news.stanford.edu/stories/2021/03/new-stagecast-tool-facilitates-online-performances",
    description:
      "Stanford theater directors, computer scientists, and electrical engineers developed StageCast to reduce video and audio delay, helping performers in different locations act and sing together online.",
  },
];

const siliconValleyStories = [
  {
    year: "2019",
    outlet: "Stanford Report",
    title: "Q&A with Stanford faculty on Silicon Valley",
    href: "https://news.stanford.edu/stories/2019/12/qa-stanford-faculty-silicon-valley",
  },
  {
    year: "2014",
    outlet: "IEEE Spectrum",
    title: "A Made-For-TV Compression Algorithm",
    href: "https://spectrum.ieee.org/a-madefortv-compression-algorithm",
  },
  {
    year: "2014",
    outlet: "IEEE Spectrum",
    title: "A Fictional Compression Metric Moves Into the Real World",
    href: "https://spectrum.ieee.org/a-madefortv-compression-metric-moves-to-the-real-world",
  },
  {
    year: "2014",
    outlet: "Stanford Magazine",
    title: "Silicon Valley Validity",
    href: "https://stanfordmag.org/contents/silicon-valley-validity",
  },
];

function PressStory({
  story,
  heading: Heading = "h3",
}: {
  story: {
    year: string;
    outlet: string;
    title: string;
    href: string;
    description?: string;
  };
  heading?: "h2" | "h3";
}) {
  return (
    <article className="press-story">
      <p className="press-meta">
        <span className="press-outlet">{story.outlet}</span>
        <span className="press-meta-separator" aria-hidden="true"> · </span>
        <time dateTime={story.year}>{story.year}</time>
      </p>
      <Heading className="press-story-title">
        <a href={story.href}>
          {story.title}{" "}
          <span className="press-link-arrow" aria-hidden="true">↗</span>
        </a>
      </Heading>
      {story.description ? <p className="press-summary">{story.description}</p> : null}
    </article>
  );
}

export default function MediaPage() {
  return (
    <main id="main-content" className="media-reading-page">
      <header className="reading-page-heading">
        <h1 id="media-title">Media &amp; press</h1>
      </header>

      <div className="content-section editorial-page press-page">
        <div className="press-stories">
          {researchStories.map((story) => (
            <PressStory key={story.href} story={story} heading="h2" />
          ))}
        </div>

        <section className="press-series" aria-labelledby="silicon-valley">
          <h2 id="silicon-valley">HBO’s <cite>Silicon Valley</cite></h2>
          <p className="press-series-intro">
            Tsachy Weissman and his doctoral student Vinith Misra advised the
            writers on Pied Piper’s fictional compression algorithm. Misra devised
            the Weissman score, which compares how much two programs compress the
            same file and how long each takes.
          </p>
          <div className="press-stories">
            {siliconValleyStories.map((story) => (
              <PressStory key={story.href} story={story} />
            ))}
          </div>
        </section>

        <p className="reading-updated">
          Last updated <time dateTime="2026-12-02">December 2, 2026</time>.
        </p>
      </div>
    </main>
  );
}
