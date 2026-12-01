import { publications, type Publication } from "../site-data";

type ResearchReference = {
  href: string;
  label: string;
  publication?: Publication;
};

function reference(href: string, label = "Paper", title?: string): ResearchReference {
  return {
    href,
    label,
    publication: publications.find((paper) =>
      (title && paper.title === title) || paper.href === href ||
      (paper.arxiv && href === `https://arxiv.org/abs/${paper.arxiv}`) ||
      (paper.doi && href.toLowerCase() === `https://doi.org/${paper.doi}`.toLowerCase())
    ),
  };
}

// Each reference is stored once; existing formal citation records are reused.
// The two music placements share reference IDs but supply their own summaries.
export const researchReferences = {
  lz78: reference("https://arxiv.org/abs/2410.06589"),
  lzSource: reference("https://arxiv.org/abs/2503.10574"),
  inContextLearning: reference("https://doi.org/10.1109/ISIT62367.2026.11654132", "ISIT 2026 in-context learning paper"),
  filtering: reference("https://arxiv.org/abs/2501.10609"),
  musicIsit: reference("https://doi.org/10.1109/ISIT63088.2025.11195229", "ISIT 2025"),
  musicIcassp: reference("https://doi.org/10.1109/ICASSP55912.2026.11461505", "ICASSP 2026"),
  denoising: reference("https://arxiv.org/abs/2512.14539"),
  informationEstimation: reference("https://arxiv.org/abs/2610.27737"),
  ksg: reference("https://arxiv.org/abs/2610.37941", "Preprint", "A Poisson Transition and Bias Law for KSG Mutual-Information Estimation"),
  imageFitting: reference("https://arxiv.org/abs/2506.15948", "Paper", "Information-computation trade-offs in non-linear transforms"),
  precision: reference("https://arxiv.org/abs/2505.19481"),
  benchmark: reference("https://www.competitive-agent.com/", "Interactive benchmark"),
  tokenizers: reference("https://arxiv.org/abs/2601.09039"),
  agentMemory: reference("https://arxiv.org/abs/2606.06448"),
  memoryFit: reference("https://arxiv.org/abs/2611.07506"),
  poissonDiffusion: reference("https://arxiv.org/abs/2505.05082"),
  gaussianVision: reference("https://arxiv.org/abs/2509.22615", "Paper", "GaussianVision: Vision-Language Alignment from Compressed Image Representations using 2D Gaussian Splatting"),
  genomics: reference("https://doi.org/10.21203/rs.3.rs-6363017/v2"),
  neuralRecording: reference("https://doi.org/10.1109/TBME.2025.3615514"),
  neuralChanges: reference("https://pubmed.ncbi.nlm.nih.gov/41861401/"),
} satisfies Record<string, ResearchReference>;

export type ResearchProject = {
  id: string;
  title: string;
  description: string;
  primary?: keyof typeof researchReferences;
  links?: (keyof typeof researchReferences)[];
};

export type ResearchDirection = {
  slug: string;
  title: string;
  question?: string;
  introduction: string;
  projects: ResearchProject[];
  related?: ResearchProject[];
};

export const researchIntroduction =
  "We study the fundamental limits of representing, transmitting, and learning from data. How many observations or bits does a task require, and how much computation does it take to approach those limits?";

// Preserve the existing section anchors when changing display titles.
export const researchDirections: ResearchDirection[] = [
  {
    "slug": "universal-information",
    "title": "Universal information processing",
    "introduction": "We study and develop universal schemes to compress, predict, and filter a sequence without knowing the source that generated it.",
    "projects": [
      {
        "id": "lz78-prediction",
        "title": "Predicting the next symbol with Lempel–Ziv",
        "description": "The phrase dictionary built by LZ78 also gives a probability for the next symbol. For every sequence over a finite alphabet, the gap between the predictor’s average log loss and the compressor’s bits per symbol vanishes as the sequence grows.",
        "primary": "lz78"
      },
      {
        "id": "lz78-source",
        "title": "The LZ78 source",
        "description": "Sampling from the predictor produces a source with a surprising property. For almost every sequence it generates, the best finite-state compression rate is strictly above the source’s entropy rate. The known source probabilities also give us a benchmark for what a transformer learns in context.",
        "primary": "lzSource",
        "links": [
          "inContextLearning"
        ]
      },
      {
        "id": "filtering",
        "title": "Filtering with limited lookahead or delay",
        "description": "We estimate a clean sequence from observations corrupted by a known, invertible discrete memoryless channel. For a stationary source and a fixed lookahead or delay, the filter’s average expected loss approaches that of an optimal filter that knows the source law.",
        "primary": "filtering"
      },
      {
        "id": "phrase-dictionary-learning",
        "title": "Learning a distribution from a phrase dictionary",
        "description": "LZMidi counts which musical events follow each context in an LZ78 phrase tree. For fixed-length sequences over a finite alphabet, we show that the learned distribution converges to the source distribution in relative entropy as the number of independent training examples grows.",
        "links": [
          "musicIsit",
          "musicIcassp"
        ]
      },
      {
        "id": "compression-denoising",
        "title": "Denoising by lossy compression",
        "description": "A lossy compressor can also estimate a signal from noisy observations. For stationary ergodic signals, we match the compressor’s distortion measure to the noise channel and characterize the resulting denoising loss.",
        "primary": "denoising"
      }
    ],
    "related": [
      {
        "id": "poisson-observations",
        "title": "What one more observation reveals",
        "description": "When a hidden input is observed through a discrete memoryless channel a Poisson number of times, the rate at which mutual information grows with the observation budget equals the minimum expected relative-entropy loss for predicting the next output distribution.",
        "primary": "informationEstimation"
      },
      {
        "id": "mutual-information-bias",
        "title": "When mutual-information estimates remain biased",
        "description": "For a nearly deterministic Gaussian channel, we identify a regime where the sampling fluctuations of a nearest-neighbor mutual-information estimate vanish while a computable bias persists.",
        "primary": "ksg"
      }
    ]
  },
  {
    "slug": "information-computation",
    "title": "Information × computation",
    "question": "Which bits matter when time, memory, or compute is scarce?",
    "introduction": "We study the cost of computing and using a representation. For an image encoder, that means measuring fitting time alongside bit rate and distortion. For a model acting in real time, it means accounting for how the reward changes while the model computes its next action.",
    "projects": [
      {
        "id": "image-fitting",
        "title": "The cost of fitting an image",
        "description": "An image can be encoded in the weights of a small neural network or in the positions, shapes, and colors of Gaussian functions. We compare how the two representations trade file size and reconstruction error against the time needed to fit a single image.",
        "primary": "imageFitting"
      },
      {
        "id": "model-precision",
        "title": "Choosing model precision under a deadline",
        "description": "We measure each layer’s sensitivity to quantization and assign it 4- or 8-bit precision. In Street Fighter, this cut a 3-billion-parameter model’s response time from 349 to 195 ms, just inside the game’s roughly 200 ms action interval. In the HFTBench trading simulator, a mixed-precision 14-billion-parameter model earned the highest return among the configurations tested.",
        "primary": "precision",
        "links": [
          "benchmark"
        ]
      },
      {
        "id": "tokenizer-predictability",
        "title": "What tokenization does to predictability",
        "description": "In our experiments, training a tokenizer on more text made individual tokens more diverse but the next token more predictable from its context. The effect weakened when the tokenizer was applied to a different domain.",
        "primary": "tokenizers"
      },
      {
        "id": "agent-memory",
        "title": "The cost of agent memory",
        "description": "We compare ten memory systems across two benchmarks and measure where each pays its cost when writing memories, retrieving them, or generating an answer.",
        "primary": "agentMemory"
      },
      {
        "id": "memory-tier",
        "title": "Choosing a memory tier from access patterns",
        "description": "We study how an operating system can use a page’s access history to decide where to place it in heterogeneous memory.",
        "primary": "memoryFit"
      }
    ]
  },
  {
    "slug": "learning-generation",
    "title": "Generative and multimodal models",
    "introduction": "For sequences and count data, we study how to draw samples from a model and how to evaluate the probabilities it assigns. For images paired with text, we ask which visual details must survive compression for an image to match its caption.",
    "projects": [
      {
        "id": "lz78-music",
        "title": "Generating music with Lempel–Ziv",
        "description": "LZMidi represents a score as a sequence of pitches, rests, and note continuations. It generates a new passage by sampling each event from the distribution learned for its context. In the ISIT experiment, a CPU generated a 256-symbol passage in 16 ms on average.",
        "links": [
          "musicIsit",
          "musicIcassp"
        ]
      },
      {
        "id": "poisson-likelihood",
        "title": "Likelihood from Poisson denoising",
        "description": "For nonnegative integer data, integrating the optimal Poisson denoising loss over noise levels gives the negative log likelihood exactly. A learned denoiser yields an upper bound in expectation. To compute it in practice, we bound the tails of the integral and concentrate evaluations at informative noise levels. Training requires only one sampled noise level per minibatch.",
        "primary": "poissonDiffusion"
      },
      {
        "id": "gaussian-vision",
        "title": "Matching compressed images to text",
        "description": "GaussianVision trains an input layer to read an image as a set of colored Gaussians while keeping the CLIP backbone frozen. Across 38 zero-shot benchmarks, representations three to six times smaller than raw RGB retained 96–98% of the RGB baseline’s accuracy.",
        "primary": "gaussianVision"
      }
    ]
  },
  {
    "slug": "science",
    "title": "Scientific data and sensing",
    "introduction": "Compression can serve as a measurement in its own right. We study when code length reveals structure in DNA or neural activity, and which samples a recording device must preserve to distinguish one neuron’s spikes from another’s.",
    "projects": [
      {
        "id": "dna-classification",
        "title": "Classifying DNA by compression",
        "description": "We fit an LZ78 probability model to each class and assign a new DNA sequence to the model that describes it in the fewest bits per symbol. In genomic benchmarks, this approach performed particularly well on tasks that predict epigenetic marks from sequence.",
        "primary": "genomics"
      },
      {
        "id": "neural-spike-samples",
        "title": "Which samples of a neural spike are worth recording?",
        "description": "A mutual-information criterion selects waveform samples that help distinguish spikes across electrodes and time. In an emulation using 512-channel macaque retinal recordings, the design retained 90% of spike events at a 1,098-fold reduction in data volume relative to the baseline recording.",
        "primary": "neuralRecording"
      },
      {
        "id": "neural-activity-changes",
        "title": "Detecting changes in neural activity with compression",
        "description": "We use the compressed size of population spike trains to compare motor-cortex activity before and after a lesion. Across seven lesions, the compression measure detected changes in six cases.",
        "primary": "neuralChanges"
      }
    ]
  }
];
