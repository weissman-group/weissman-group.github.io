import { publicationCatalog, type PublicationRecord } from "./publications/publication-data";
import { comparePublications } from "./publications/publication-order.mjs";

export type SelectedWork = {
  publication: PublicationRecord;
  finding: string;
  collaboration?: string;
  links?: { label: string; href: string }[];
};

function publication(id: string): PublicationRecord {
  const paper = publicationCatalog.find((item) => item.id === id);
  if (!paper) throw new Error(`The selected publication ${id} is missing.`);
  return paper;
}

const pangenome = publication("wang-2022-human-pangenome-project");
const earlierMusic = publication("ding-2025-lzmidicompressionbasedsymbolicmusicgeneration");
const earlierProbabilityModels = publication("sagan-2025-afamilyoflz78baseduniversalsequentialprobabili");

// Keep citation metadata in the Publications catalog. Editorial summaries and
// the historical SPRING exception to the 2021-onward archive live here.
const highlights: SelectedWork[] = [
  {
    publication: publication("omri-2026-gaussianvision"),
    finding: "Compact Gaussian representations of images support vision–language learning without starting from full pixel arrays.",
  },
  {
    publication: publication("gorle-2026-2610-27737"),
    finding: "A Poisson observation budget connects information gain with the optimal relative-entropy prediction loss.",
  },
  {
    publication: publication("omri-2026-agentmemorycharacterizationandsystemimplicatio"),
    finding: "Measuring how memory-system design shifts the costs of storing, retrieving, and using an agent’s history.",
    links: [{ label: "arXiv:2606.06448", href: "https://arxiv.org/abs/2606.06448" }],
  },
  {
    publication: publication("ho-2026-courtade-kumar"),
    finding: "An account of our AI-assisted work on the conjecture, accompanied by an interactive proof guide.",
  },
  {
    publication: publication("bhattacharya-2025-itdpdminformationtheoreticdiscretepoissondiffu"),
    finding: "A fully discrete Poisson diffusion model with an exact relationship between its reconstruction loss and data likelihood.",
  },
  {
    publication: {
      ...publication("kang-2025-winfastorloseslowbalancingspeedandaccuracyinla"),
      // Use publisher pagination here while the catalog audit awaits approval.
      // Source: the linked NeurIPS proceedings page's citation metadata.
      pages: "150862–150884",
    },
    finding: "Adaptively trading off speed and accuracy when using LLM-based models for time-sensitive tasks.",
    links: [{ label: "Interactive benchmark", href: "https://www.competitive-agent.com/" }],
  },
  {
    publication: publication("gorle-2026-compressionmeetssamplinglz78spaforefficientsym"),
    finding: "Universal compression provides a lightweight model for generating symbolic music on standard CPUs.",
    links: [{ label: "Earlier version: LZMidi (ISIT 2025)", href: earlierMusic.href }],
  },
  {
    publication: publication("sagan-2026-afamilyoflz78baseduniversalsequentialprobabili"),
    finding: "The foundational LZ78-based probability models behind our work on compression, learning, generation, and inference.",
    links: [
      { label: "Original preprint (2024)", href: "https://arxiv.org/abs/2410.06589" },
      { label: "ISIT 2025 version", href: earlierProbabilityModels.href },
    ],
  },
  {
    publication: pangenome,
    finding: "An international effort to build a more complete human reference genome that better represents global genetic diversity.",
    collaboration: pangenome.note,
  },
  {
    publication: {
      id: "chandak-2019-spring",
      title: "SPRING: a next-generation compressor for FASTQ data",
      authors: ["Shubham Chandak", "Kedar Tatwawadi", "Idoia Ochoa", "Mikel Hernaez", "Tsachy Weissman"],
      venue: "Bioinformatics",
      volume: "35",
      issue: "15",
      pages: "2674–2676",
      year: 2019,
      date: "2019",
      dateBasis: "journal",
      dateSource: "https://doi.org/10.1093/bioinformatics/bty1015",
      type: "journal",
      href: "https://doi.org/10.1093/bioinformatics/bty1015",
      doi: "10.1093/bioinformatics/bty1015",
      sources: ["https://doi.org/10.1093/bioinformatics/bty1015"],
    },
    finding: "On a human whole-genome dataset, SPRING compressed 195 GB of sequencing data to under 7 GB with lossless compression.",
  },
];

// Use the same newest-first publication/conference chronology as Publications.
export const selectedWork = highlights.sort((a, b) => comparePublications(a.publication, b.publication));
