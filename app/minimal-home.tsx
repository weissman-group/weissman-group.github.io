import { I3Mark } from "./i3-mark";
import { formatAuthors, publicationCatalog } from "./publications/publication-data";

const humanPangenomeProject = publicationCatalog.find(
  (paper) => paper.id === "wang-2022-human-pangenome-project",
);
if (!humanPangenomeProject) {
  throw new Error("The selected Human Pangenome Project citation is missing.");
}

// Editorial starting point for the preview; full author lists are intentional.
const selectedWork = [
  {
    title: "GaussianVision: Vision-Language Alignment from Compressed Image Representations using 2D Gaussian Splatting",
    authors: "Yasmine Omri, Connor Ding, Tsachy Weissman, and Thierry Tambe",
    venue: "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition",
    details: "pp. 14926–14935",
    year: 2026,
    href: "https://openaccess.thecvf.com/content/CVPR2026/html/Omri_GaussianVision_Vision-Language_Alignment_from_Compressed_Image_Representations_using_2D_Gaussian_CVPR_2026_paper.html",
    finding: "Compact Gaussian representations of images support vision–language learning without starting from full pixel arrays.",
  },
  {
    title: "Information, Estimation, and Prediction for Discrete Memoryless Channels via Poissonization",
    authors: "Abhiram Gorle and Tsachy Weissman",
    venue: "Preprint",
    details: "arXiv:2610.27737",
    year: 2026,
    href: "https://arxiv.org/abs/2610.27737",
    finding: "A Poisson observation budget connects information gain with the optimal relative-entropy prediction loss.",
  },
  {
    title: "Agent Memory: Characterization and System Implications of Stateful Long-Horizon Workloads",
    authors: "Yasmine Omri, Ziyu Gan, Zachary Broveak, Robin Geens, Zexue He, Alex Pentland, Marian Verhelst, Tsachy Weissman, and Thierry Tambe",
    venue: "Preprint",
    details: "arXiv:2606.06448",
    year: 2026,
    href: "https://arxiv.org/abs/2606.06448",
    finding: "Measuring how memory-system design shifts the costs of storing, retrieving, and using an agent’s history.",
  },
  {
    title: "A Bit, Too Many Proofs? Our Journey Through the Courtade–Kumar Conjecture",
    authors: "Matthew Ho, Abhiram Gorle, and Tsachy Weissman",
    venue: "Research blog",
    details: "",
    year: 2026,
    href: "/ck/",
    finding: "An account of our AI-assisted work on the conjecture, accompanied by an interactive proof guide.",
  },
  {
    title: "ItDPDM: Information-Theoretic Discrete Poisson Diffusion Model",
    authors: "Sagnik Bhattacharya, Abhiram Gorle, Ahsan Bilal, Connor Ding, Amit Kumar Singh Yadav, and Tsachy Weissman",
    venue: "Advances in Neural Information Processing Systems",
    details: "vol. 38",
    year: 2025,
    href: "https://proceedings.neurips.cc/paper_files/paper/2025/hash/1021014b8c5a9008fc245736a1b73d7e-Abstract-Conference.html",
    finding: "A fully discrete Poisson diffusion model with an exact relationship between its reconstruction loss and data likelihood.",
  },
  {
    title: "LZMidi: Compression-Based Symbolic Music Generation",
    authors: "Connor Ding, Abhiram Gorle, Sagnik Bhattacharya, Divija Hasteer, Naomi Sagan, and Tsachy Weissman",
    venue: "IEEE International Symposium on Information Theory",
    details: "",
    year: 2025,
    href: "https://doi.org/10.1109/ISIT63088.2025.11195229",
    finding: "Universal compression provides a lightweight model for generating symbolic music on standard CPUs.",
  },
  {
    title: humanPangenomeProject.title,
    authors: formatAuthors(humanPangenomeProject, false),
    venue: humanPangenomeProject.venue,
    details: `vol. ${humanPangenomeProject.volume}, no. ${humanPangenomeProject.issue}, pp. ${humanPangenomeProject.pages}`,
    year: humanPangenomeProject.year,
    href: humanPangenomeProject.href,
    finding: "An international effort to build a more complete human reference genome that better represents global genetic diversity.",
    collaboration: humanPangenomeProject.note,
  },
  {
    title: "SPRING: a next-generation compressor for FASTQ data",
    authors: "Shubham Chandak, Kedar Tatwawadi, Idoia Ochoa, Mikel Hernaez, and Tsachy Weissman",
    venue: "Bioinformatics",
    details: "vol. 35, no. 15, pp. 2674–2676",
    year: 2019,
    href: "https://doi.org/10.1093/bioinformatics/bty1015",
    finding: "On a human whole-genome dataset, SPRING compressed 195 GB of sequencing data to under 7 GB with lossless compression.",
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
        </div>
        <div className="home-diagram">
          <I3Mark />
        </div>
        <div className="home-statement">
          <p className="home-motto">
            The science of information: from first principles to useful systems.
          </p>
          <p className="group-home-intro">
            We study how information is represented, learned, compressed, and
            recovered, and how those principles can make intelligent and
            scientific systems more capable.
          </p>
        </div>
      </section>

      <details className="home-work">
        <summary className="home-work-toggle">
          <h2>Some selected work</h2>
          <span className="home-work-toggle-icon" aria-hidden="true" />
        </summary>
        <ol className="home-work-list">
          {selectedWork.map((work) => (
            <li className="home-work-item" key={work.href}>
              <article>
                <h3><a href={work.href}>{work.title}</a></h3>
                <p className="home-work-finding">{work.finding}</p>
                {work.collaboration ? <p className="home-work-meta">{work.collaboration}.</p> : null}
                <p className="home-work-authors">{work.authors}.</p>
                <p className="home-work-meta">
                  <cite>{work.venue}</cite>
                  {work.details ? <>, {work.details}</> : null}
                  , <time dateTime={String(work.year)}>{work.year}</time>.
                </p>
              </article>
            </li>
          ))}
        </ol>
      </details>
    </main>
  );
}
