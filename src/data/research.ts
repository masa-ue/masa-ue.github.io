import { publications as papers } from "./publications";

export const mainWorks = [
  {
    title: "Developing LLMs (GPT-6) for Programmable Molecular Design",
    image: "molecular-design.webp",
    article: "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/",
    paper: "https://www.biorxiv.org/content/10.64898/2026.12.20.775594v1",
    paperTitle: "GPT-6 as a Universal Foundation Model for Protein Biology: Beyond Specialized Models",
    format: "bioRxiv",
  },
  {
    title: "Reconstructing Molecular Structures with AI (Cryo-EM)",
    image: "cryoanalysisbench.webp",
    article: "https://openai.com/index/reconstructing-molecular-structures-with-ai/",
    paper: "https://cdn.openai.com/pdf/cryoanalysisbench.pdf",
    paperTitle: "CryoAnalysisBench",
    format: "PDF, 187 MB",
  },
];

export const topics = [
  {
    id: "science",
    title: "Programmable Protein Design with Specialized AI Models",
    highlights: [
      { label: "ESMFold2 paper", tag: "ESMFold2", paper: papers.esmfold2 },
    ],
    summary: "Generative models for protein, DNA, and RNA design.",
    detail: "How can a model generate a molecule with the properties we want? My collaborators and I study how to guide generation with feedback and refine a design over several steps.",
    figures: [
      { src: "rerd.png", caption: "Iterative refinement alternates between adding noise and using a reward to guide denoising." },
      { src: "refinement.gif", caption: "The generated protein structure (green) approaches the target structure (red) over successive iterations." },
      { src: "generative-models.gif", caption: "A protein structure visualized as a ribbon and a cloud of points." },
    ],
    papers: [papers.rna, papers.refinement, papers.discrete],
  },
  {
    id: "diffusion",
    title: "Diffusion Models",
    highlights: [
      { label: "Inference-time alignment tutorial", tag: "Tutorial", paper: papers.alignment },
      { label: "RL fine-tuning tutorial", tag: "Tutorial", paper: papers.fineTuningTutorial },
    ],
    summary: "Guiding generation through reinforcement learning and test-time search.",
    detail: "I study two ways to steer a diffusion model toward a desired outcome. We can use a reward to fine-tune the model, or use it to choose promising steps while the model generates a sample.",
    figures: [
      { src: "svdd.png", caption: "Soft value-based decoding scores intermediate possibilities by estimating their future reward." },
      { src: "fine-tuning.png", caption: "Fine-tuning a discrete diffusion model by propagating reward information back through the sampling steps." },
    ],
    papers: [papers.svdd, papers.distillation, papers.discrete],
  },
  {
    id: "learning",
    title: "Reinforcement Learning",
    highlights: [
      { label: "Pessimistic model-based RL", tag: "CPPO", paper: papers.pessimism },
      { label: "Online RL in low-rank MDPs", tag: "REP-UCB", paper: papers.representation },
    ],
    summary: "Offline learning, representation learning, and policy evaluation.",
    detail: "My PhD research explored how agents can learn from limited experience. This includes how to explore efficiently, how to learn policies from existing data, and how to estimate the performance of a new policy before deploying it.",
    figures: [
      { src: "rep-ucb.png", caption: "A maze exploration experiment with Rep-UCB. The trajectories show how exploration changes after 10, 100, and 500 iterations." },
    ],
    papers: [papers.evaluation],
  },
];
