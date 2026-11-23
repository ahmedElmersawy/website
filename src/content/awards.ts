export type Award = {
  id: string;
  /** Primary = directly evidences research output (fellowship tied to a poster/paper). Secondary = other honors. Service = leadership and service roles. */
  tier: "primary" | "secondary" | "service";
  title: string;
  org: string;
  date?: string; // human readable, e.g. "2025"; omitted when the CV gives no date
  description: string;
};

export const awards: Award[] = [
  {
    id: "dac-young-fellow",
    tier: "primary",
    title: "DAC Young Fellowship",
    org: "Design Automation Conference (DAC)",
    date: "2026",
    description:
      "Awarded alongside a poster presentation of Hydra, a DPO-based multi-objective code optimization framework, at the 63rd Design Automation Conference.",
  },
  {
    id: "purdue-urc-presentation-distinction",
    tier: "secondary",
    title: "Presentation with Distinction",
    org: "Purdue Spring Undergraduate Research Conference",
    date: "2026",
    description:
      "Awarded a Presentation with Distinction at the 2026 Spring Undergraduate Research Conference for the presentation \"SysLLMatic: Large Language Models are Software System Optimizers.\"",
  },
  {
    id: "ims-connect-fellow",
    tier: "secondary",
    title: "IMS Connect Project Fellow",
    org: "IEEE International Microwave Symposium (IMS)",
    date: "2026",
    description:
      "Selected as a Project Fellow for IMS Connect, a mentorship and networking program pairing students with industry researchers.",
  },
  {
    id: "pearc26-student-fellow",
    tier: "secondary",
    title: "PEARC26 Student Program Fellow",
    org: "Practice and Experience in Advanced Research Computing (PEARC)",
    date: "2026",
    description:
      "Selected for the PEARC26 Student Program, which included a lightning talk introducing my research to the HPC and research-computing community.",
  },
  {
    id: "ieee-r8-travel-grant",
    tier: "secondary",
    title: "IEEE Region 8 Travel Grant",
    org: "IEEE Region 8, for SaTML 2026",
    date: "2026",
    description: "A EUR 2,000 travel grant to attend the IEEE Conference on Secure and Trustworthy Machine Learning (SaTML) 2026 in Munich.",
  },
  {
    id: "nsf-grant-award",
    tier: "secondary",
    title: "NSF Grant Award",
    org: "National Science Foundation",
    date: "2025",
    description: "Recipient of an NSF grant award supporting undergraduate research.",
  },
  {
    id: "eesat-student-program",
    tier: "secondary",
    title: "EESAT Student Program Award",
    org: "EESAT",
    date: "2025",
    description: "Recipient of the EESAT Student Program Award.",
  },
  {
    id: "ieee-comsoc-grant",
    tier: "secondary",
    title: "IEEE Communications Society Grant Award",
    org: "IEEE Communications Society",
    description: "Recipient of an IEEE Communications Society grant award.",
  },
  {
    id: "ece-deans-list",
    tier: "secondary",
    title: "ECE Dean's List & Semester Honors",
    org: "Purdue University, School of ECE",
    date: "2023 - 2026",
    description:
      "Recognized on the ECE Dean's List for academic standing across multiple semesters at Purdue.",
  },
  {
    id: "ieee-r8-humanitarian-ambassador",
    tier: "service",
    title: "IEEE Region 8 Humanitarian Ambassador",
    org: "IEEE Region 8 (Europe, Middle East, Africa)",
    date: "2024",
    description:
      "Served as Humanitarian Ambassador for IEEE Region 8 (Europe, Middle East, and Africa) for the 2024 term.",
  },
];
