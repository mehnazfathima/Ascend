export type CareerGoal = {
  slug: string;
  title: string;
  /** Module numbers (see prisma/curriculum.ts) relevant to this goal, in the order they should be studied. */
  levelIndexes: number[];
};

export const CAREER_GOALS: CareerGoal[] = [
  { slug: "explore", title: "Not sure yet — show me everything", levelIndexes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] },
  { slug: "ml-engineer", title: "ML Engineer", levelIndexes: [0, 1, 2, 3, 5, 6, 7, 8, 15] },
  { slug: "ai-engineer", title: "AI Engineer", levelIndexes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15] },
  { slug: "data-scientist", title: "Data Scientist", levelIndexes: [0, 1, 2, 4, 5, 6, 7] },
  { slug: "data-analyst", title: "Data Analyst", levelIndexes: [0, 1, 2, 4, 5, 6] },
  { slug: "cv-engineer", title: "Computer Vision Engineer", levelIndexes: [0, 1, 2, 3, 5, 6, 7, 8, 9] },
  { slug: "nlp-engineer", title: "NLP Engineer", levelIndexes: [0, 1, 2, 3, 5, 6, 7, 8, 10] },
  { slug: "genai-engineer", title: "Generative AI Engineer", levelIndexes: [0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 14] },
  { slug: "ai-researcher", title: "AI Researcher", levelIndexes: [0, 1, 2, 5, 6, 7, 8, 9, 10, 11, 20] },
  { slug: "mlops-engineer", title: "MLOps Engineer", levelIndexes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 14, 15] },
];

export function getCareerGoal(slug: string): CareerGoal {
  return CAREER_GOALS.find((c) => c.slug === slug) ?? CAREER_GOALS[0];
}
