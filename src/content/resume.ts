export type EducationEntry = {
  degree: string;
  institution: string;
  location: string;
  date: string;
  details?: string[];
};

export type ExperienceEntry = {
  role: string;
  org: string;
  location: string;
  date: string;
  details?: string[];
};

export const education: EducationEntry[] = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    institution: "Purdue University",
    location: "West Lafayette, IN",
    date: "05/2026",
    details: [
      "GPA: 3.77/4.0. ECE Dean's List & Semester Honors.",
      "Full Presidential Scholarship (funded by Telecom Egypt).",
      "Selected graduate-level coursework (all A/A+): Artificial Intelligence, Machine Learning, Data Mining, Advanced Computer Networks, Natural Language Processing, Operations Research & Optimization, Applied Quantum Computing.",
    ],
  },
  {
    degree: "High School Diploma",
    institution: "Mathematics",
    location: "",
    date: "",
    details: ["Valedictorian", "Top 0.19% Nationwide"],
  },
];

export const professionalExperience: ExperienceEntry[] = [
  {
    role: "AI Systems Engineer",
    org: "Federal Working Group, Inc. (FWG)",
    location: "Arlington, VA",
    date: "07/2026 - Present",
    details: [
      "Build document-intelligence pipelines (LLMs, OCR, structured extraction) and AI agents that automate workflows in healthcare and construction.",
      "Led a cost and architecture analysis for AI invoice processing (cloud LLMs vs. commercial APIs vs. self-hosted). Projected a hybrid design at $0.004–$0.016 per invoice, with self-hosting cheaper than Azure above ~190K invoices per month.",
    ],
  },
];

export const researchExperience: ExperienceEntry[] = [
  {
    role: "Lead Researcher",
    org: "Deciding Without Generating (independent research, with Amar AlAzizy)",
    location: "Remote",
    date: "09/2026 - Present",
    details: [
      "Led an evaluation of when a standalone decision model should replace an LLM at three decision points: semantic-cache reuse, agent control, and model routing. It compares frontier, hosted and self-hosted LLMs, the Jev and Kev decision models, and trained classifiers on quality, cost, latency and energy.",
      "Designed and ran the cache-guard and routing studies end to end. As a cache guard, the decision model reached 93.3% accuracy, versus 81.7% for a trained classifier and 66.1% for a similarity threshold, at ~2% of the frontier model's cost per decision. A frontier LLM in the same role cost 138% of running with no cache.",
      "Built the in-loop τ²-bench harness and ran most agent-control experiments (1,250 episodes). A single frontier call that both chooses and executes the action matched the best reward (79.2%) at the lowest cost per success ($0.033).",
      "Added paired and cluster-bootstrap confidence intervals. Built the label audit for two public caching benchmarks (5,200 pairs) and reran the study on LLM-revised labels (6.0% and 15.7% changed).",
    ],
  },
  {
    role: "Undergraduate Research Assistant",
    org: "Purdue University, Duality Lab (Advisor: Prof. James Davis)",
    location: "West Lafayette, IN",
    date: "08/2025 - 05/2026",
    details: [
      "Developed Hydra, an AI-driven software optimization framework that learns trade-offs between execution speed, memory usage, and energy consumption to automatically generate more efficient code.",
      "Owned the DPO training pipeline for Hydra: fine-tuned Qwen2.5-Coder-7B-Instruct via QLoRA on 35,752 preference pairs across metrics (latency, memory, CPU cycles, throughput, energy) on a single A100 80GB via SLURM; achieved 46.7% latency and 36.0% energy reduction on a 7-program held-out benchmark.",
      "Designed adaptive Dirichlet sampling: α updated each epoch from per-metric DPO loss; in training it emphasized objectives with consistent signal and down-weighted noisy memory, which favored the optimized code in only 39.4% of pairs.",
    ],
  },
  {
    role: "Independent Researcher",
    org: "Variance Collapse & Gate Density",
    location: "West Lafayette, IN",
    date: "02/2026 - 06/2026",
    details: [
      "Derived a training-free predictor for the direction of gate-density change from BatchNorm variance shrinkage under weight decay. In 48 of 48 architecture-fixed runs, ReLU density falls while GELU, SiLU and Mish rise. Validated across ~500 runs (CNNs, MLP-Mixer, Transformer encoder; CIFAR-10/100, Tiny-ImageNet, Places365).",
      "Showed that AdamW's decoupled weight decay prevents variance collapse. The same predictor, given AdamW's measured statistics, got 12 of 12 cells right with no new parameters.",
    ],
  },
  {
    role: "Student Research Trainee",
    org: "OpenAirInterface Software Alliance (EURECOM)",
    location: "Pretoria",
    date: "06/2024 - 07/2024",
    details: [
      "Analyzed 5G NR network behavior; explored ML-based adaptive resource allocation for dynamic RRM.",
    ],
  },
];

export const teachingExperience: ExperienceEntry[] = [
  {
    role: "Undergraduate Teaching Assistant",
    org: "Purdue University, School of ECE",
    location: "West Lafayette, IN",
    date: "01/2026 - 05/2026",
    details: [
      "ECE 57000, Artificial Intelligence (graduate-level): 220+ students. Held weekly office hours, graded assignments and exams, and assessed final project presentations.",
      "ECE 20008, Electrical Engineering Fundamentals II Lab: mentored 60+ students in circuit design, measurement and debugging, and held office hours open to the whole course.",
    ],
  },
];

export const leadership: ExperienceEntry[] = [
  {
    role: "Founder & Chair",
    org: "IEEE SIGHT Purdue",
    location: "West Lafayette, IN",
    date: "01/2024 - 12/2025",
    details: [
      "Founded SolveThe17, a hybrid hackathon on the UN Sustainable Development Goals (168 registrants, 40 teams, 12 finalists).",
    ],
  },
  {
    role: "Humanitarian Technologies Student Ambassador",
    org: "IEEE Region 8",
    location: "Remote",
    date: "2024",
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Python", "C/C++", "SQL"],
  },
  {
    category: "ML / AI",
    items: [
      "Reinforcement Learning",
      "Direct Preference Optimization (DPO)",
      "LLM Fine-Tuning (QLoRA/LoRA)",
      "Generative Models",
      "Agentic Mechanisms",
      "NLP",
      "Time-Series Forecasting",
      "TensorFlow",
      "NumPy",
      "Hugging Face Transformers",
    ],
  },
  {
    category: "Systems & Optimization",
    items: ["GPU Computing", "Multi-Objective Optimization", "Performance Profiling"],
  },
  {
    category: "Development Tools",
    items: ["Git/GitHub", "HPC", "Slurm", "perf stat", "tracemalloc"],
  },
  {
    category: "Mathematics",
    items: [
      "Linear Algebra",
      "Probability & Statistics",
      "Convex & Non-Convex Optimization",
      "Information Theory",
      "Fisher Information Analysis",
    ],
  },
];

export const resumeAwards = [
  "DAC Young Fellow, Design Automation Conference (2026, Los Angeles, CA)",
  "Presentation with Distinction, Purdue Spring Undergraduate Research Conference (2026)",
  "PEARC26 Student Program Fellow (2026)",
  "Top 200 of 100,000+, Thanaweya Amma, Egyptian national secondary exam (2021)",
  "IMS Connect Project Fellow",
  "NSF Grant Award",
  "EESAT Student Program Award",
  "IEEE Computer Society Grant Award",
];

export const resumePdfUrl = "/resume/ahmed-elmersawy-cv.pdf";
export const resumePdfFilename = "Ahmed-Elmersawy-CV.pdf";
