export const scholar = "https://scholar.google.co.jp/citations?user=xuLKJboAAAAJ&hl=en";

export type Paper = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  url: string;
  code?: string;
  talk?: string;
  equal?: number;
  corresponding?: string[];
};

export const publications = {
  esmfold2: {
    title: "Language Modeling Materializes a World Model of Protein Biology",
    authors: [
      "Salvatore Candido", "Thomas Hayes", "Alexander Derry", "Roshan Rao", "Zeming Lin",
      "Robert Verkuil", "Bryan Z. Wu", "Jin Sub Lee", "Elise S. Bruguera", "Jehan A. Keval",
      "Mykhailo Kopylov", "John E. Pak", "Wesley Wu", "Neil Thomas", "Samson Mataraso",
      "Alvin Hsu", "Ashton C. Trotman-Grant", "Kilian Fatras", "Allan dos Santos Costa",
      "Rohil Badkundri", "Halil Akın", "Deniz Oktay", "Jonathan Deaton", "Elizabeth Montabana",
      "Hrishita Sitwala", "Yue Yu", "Marius Wiggert", "Dylan Alexander Carlin", "Anthony W. Goering",
      "Tomasz Blazejewski", "McCullen Sandora", "Michael Hla", "Tina Z. Jia", "Leon H. Kloker",
      "Nicholas J. Sofroniew", "Masatoshi Uehara", "Jassi Pannu", "Sharrol Bachas", "Daniel S. Liu",
      "Tom Sercu", "Alexander Rives",
    ],
    venue: "bioRxiv", year: 2026,
    url: "https://www.biorxiv.org/content/10.64898/2026.06.03.729735v1",
  },
  rna: {
    title: "A Joint Diffusion Model with Pre-Trained Priors for RNA Sequence-Structure Co-Design",
    authors: ["Xiner Li", "Masatoshi Uehara", "Xingyu Su", "Gabriele Scalia", "Shuiwang Ji"],
    venue: "ICLR", year: 2026,
    corresponding: ["Shuiwang Ji"],
    url: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/ac53ed2035d09614763414c2803dd272-Abstract-Conference.html",
  },
  distillation: {
    title: "Iterative Distillation for Reward-Guided Fine-Tuning of Diffusion Models in Biomolecular Design",
    authors: ["Xingyu Su", "Xiner Li", "Masatoshi Uehara", "Sunwoo Kim", "Yulai Zhao", "Gabriele Scalia", "Ehsan Hajiramezanali", "Tommaso Biancalani", "Degui Zhi", "Shuiwang Ji"],
    venue: "ICLR", year: 2026, equal: 3,
    corresponding: ["Shuiwang Ji"],
    url: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/e1b45fc5715c2b2ba878ea744b5ef267-Abstract-Conference.html",
  },
  svdd: {
    title: "Derivative-Free Guidance in Continuous and Discrete Diffusion Models with Soft Value-Based Decoding",
    authors: ["Xiner Li", "Yulai Zhao", "Chenyu Wang", "Gabriele Scalia", "Gokcen Eraslan", "Surag Nair", "Tommaso Biancalani", "Shuiwang Ji", "Aviv Regev", "Sergey Levine", "Masatoshi Uehara"],
    venue: "NeurIPS", year: 2025,
    corresponding: ["Aviv Regev", "Sergey Levine", "Masatoshi Uehara"],
    url: "https://papers.neurips.cc/paper_files/paper/2025/hash/899af0d66d8850318a20781484416152-Abstract-Conference.html",
  },
  refinement: {
    title: "Reward-Guided Iterative Refinement in Diffusion Models at Test-Time with Applications to Protein and DNA Design",
    authors: ["Masatoshi Uehara", "Xingyu Su", "Yulai Zhao", "Xiner Li", "Aviv Regev", "Shuiwang Ji", "Sergey Levine", "Tommaso Biancalani"],
    venue: "ICML", year: 2025, equal: 2,
    corresponding: ["Masatoshi Uehara", "Xingyu Su"],
    url: "https://arxiv.org/abs/2502.14944",
    code: "https://github.com/masa-ue/ProDifEvo-Refinement",
  },
  discrete: {
    title: "Fine-Tuning Discrete Diffusion Models via Reward Optimization with Applications to DNA and Protein Design",
    authors: ["Chenyu Wang", "Masatoshi Uehara", "Yichun He", "Amy Wang", "Avantika Lal", "Tommi Jaakkola", "Sergey Levine", "Aviv Regev", "Hanchen Wang", "Tommaso Biancalani"],
    venue: "ICLR", year: 2025, equal: 2,
    corresponding: ["Hanchen Wang", "Tommaso Biancalani"],
    url: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/771e09dd204ea339da0d8114c48afd21-Abstract-Conference.html",
  },
  alignment: {
    title: "Inference-Time Alignment in Diffusion Models with Reward-Guided Generation: Tutorial and Review",
    authors: ["Masatoshi Uehara", "Yulai Zhao", "Chenyu Wang", "Xiner Li", "Aviv Regev", "Sergey Levine", "Tommaso Biancalani"],
    venue: "arXiv", year: 2025, url: "https://arxiv.org/abs/2501.09685",
  },
  fineTuningTutorial: {
    title: "Understanding Reinforcement Learning-Based Fine-Tuning of Diffusion Models: A Tutorial and Review",
    authors: ["Masatoshi Uehara", "Yulai Zhao", "Tommaso Biancalani", "Sergey Levine"],
    venue: "arXiv", year: 2024, url: "https://arxiv.org/abs/2407.13734",
  },
  representation: {
    title: "Representation Learning for Online and Offline RL in Low-Rank MDPs",
    authors: ["Masatoshi Uehara", "Xuezhou Zhang", "Wen Sun"],
    venue: "ICLR", year: 2022, url: "https://arxiv.org/abs/2110.04652",
    talk: "https://www.youtube.com/watch?v=sIDSRqVCkxs",
  },
  pessimism: {
    title: "Pessimistic Model-Based Offline Reinforcement Learning under Partial Coverage",
    authors: ["Masatoshi Uehara", "Wen Sun"],
    venue: "ICLR", year: 2022, url: "https://arxiv.org/abs/2107.06226",
    talk: "https://www.youtube.com/watch?v=aPce6Y-NqpQ",
  },
  evaluation: {
    title: "Double Reinforcement Learning for Efficient Off-Policy Evaluation in Markov Decision Processes",
    authors: ["Nathan Kallus", "Masatoshi Uehara"],
    venue: "JMLR", year: 2020, url: "https://jmlr.org/papers/volume21/19-827/19-827.pdf",
    code: "https://github.com/CausalML/DoubleReinforcementLearningMDP",
  },
} satisfies Record<string, Paper>;
