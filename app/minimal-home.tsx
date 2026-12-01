import { I3Mark } from "./i3-mark";

const selectedWork = [
  {
    title: "Compressing 195 GB of DNA sequencing data to under 7 GB",
    finding: "On a human whole-genome dataset, SPRING achieved that reduction with lossless compression of the sequencing data.",
    authors: "Shubham Chandak et al.",
    venue: "Bioinformatics",
    year: 2019,
    href: "https://pubmed.ncbi.nlm.nih.gov/30535063/",
  },
  {
    title: "Connecting information, estimation, and prediction",
    finding: "For a fixed discrete channel, the rate at which information grows with the expected number of observations equals the optimal relative-entropy prediction loss.",
    authors: "Abhiram Gorle and Tsachy Weissman",
    venue: "Preprint",
    year: 2026,
    href: "https://arxiv.org/abs/2610.27737",
  },
  {
    title: "Generating symbolic music with universal compression",
    finding: "LZMidi uses an LZ78-based probability model to generate symbolic music on standard CPUs with low training and sampling costs.",
    authors: "Connor Ding et al.",
    venue: "ISIT",
    year: 2025,
    href: "https://doi.org/10.1109/ISIT63088.2025.11195229",
  },
  {
    title: "A Bit, Too Many Proofs?",
    finding: "An account of our AI-assisted work on the Courtade–Kumar conjecture, with a visual guide to the proof and its dependencies.",
    authors: "Matthew Ho, Abhiram Gorle, and Tsachy Weissman",
    venue: "Research blog",
    year: 2026,
    href: "/ck/",
  },
];

export default function MinimalHome() {
  return (
    <main id="main-content" className="group-home">
      <section className="group-home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <h1 id="home-title" className="group-home-title">
            <span>Information,</span>
            <span>Intelligence</span>
            <span>&amp; Inference</span>
          </h1>
          <p className="group-home-intro">
            How many bits do we need to store a sequence exactly? What if we only
            want to predict what comes next? We use information theory to study
            what each task requires and design algorithms that approach those limits.
          </p>
        </div>
        <div className="home-diagram">
          <I3Mark />
        </div>
      </section>

      <section className="home-work" aria-labelledby="selected-work-title">
        <h2 id="selected-work-title">Selected work</h2>
        {selectedWork.map((work) => (
          <article className="home-work-item" key={work.href}>
            <h3><a href={work.href}>{work.title}</a></h3>
            <p className="home-work-finding">{work.finding}</p>
            <p className="home-work-meta">
              {work.authors} <span aria-hidden="true">·</span>{" "}
              <cite>{work.venue}</cite> <span aria-hidden="true">·</span>{" "}
              <time dateTime={String(work.year)}>{work.year}</time>
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
