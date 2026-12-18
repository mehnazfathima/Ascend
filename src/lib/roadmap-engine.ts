import { getCareerGoal } from "@/lib/career-goals";
import type { RoadmapSurveyInput } from "@/lib/validations/roadmap";

export type RoadmapStep = {
  conceptId: string;
  conceptSlug: string;
  conceptTitle: string;
  oneLiner: string;
  levelIndex: number;
  levelTitle: string;
  levelTheme: string;
  estimatedMinutes: number;
  why: string;
  checkpoint: boolean;
};

export type RoadmapResult = {
  steps: RoadmapStep[];
  totalMinutes: number;
  totalDays: number;
  totalWeeks: number;
  careerTitle: string;
};

type LevelWithConcepts = {
  index: number;
  title: string;
  description: string;
  colorTheme: string;
  concepts: {
    id: string;
    slug: string;
    title: string;
    oneLiner: string;
    order: number;
    estimatedMinutes: number;
  }[];
};

// Module numbers from prisma/curriculum.ts that the survey lets people skip.
const COMPUTER_FUNDAMENTALS = 1;
const PYTHON = 2;
const MATH = 5;

function skipCount(total: number, tier: 0 | 1 | 2) {
  if (tier === 2) return total;
  if (tier === 1) return Math.floor(total / 2);
  return 0;
}

function tierFor(rating: string, tier1: string, tier2: string): 0 | 1 | 2 {
  if (rating === tier2) return 2;
  if (rating === tier1) return 1;
  return 0;
}

export function generateRoadmap({
  input,
  levels,
  completedConceptIds,
}: {
  input: RoadmapSurveyInput;
  levels: LevelWithConcepts[];
  completedConceptIds: Set<string>;
}): RoadmapResult {
  const goal = getCareerGoal(input.careerGoal);
  const relevant = new Set(goal.levelIndexes);

  const skipTier: Record<number, 0 | 1 | 2> = {
    [COMPUTER_FUNDAMENTALS]: tierFor(input.currentLevel, "some-basics", "intermediate"),
    [PYTHON]: tierFor(input.pythonLevel, "basic", "comfortable"),
    [MATH]: tierFor(input.mathLevel, "basic", "comfortable"),
  };

  const steps: RoadmapStep[] = [];

  for (const level of [...levels].sort((a, b) => a.index - b.index)) {
    if (!relevant.has(level.index)) continue;

    const skip = skipCount(level.concepts.length, skipTier[level.index] ?? 0);
    const concepts = [...level.concepts]
      .sort((a, b) => a.order - b.order)
      .slice(skip)
      .filter((c) => !completedConceptIds.has(c.id));

    concepts.forEach((concept, i) => {
      steps.push({
        conceptId: concept.id,
        conceptSlug: concept.slug,
        conceptTitle: concept.title,
        oneLiner: concept.oneLiner,
        levelIndex: level.index,
        levelTitle: level.title,
        levelTheme: level.colorTheme,
        estimatedMinutes: concept.estimatedMinutes,
        why: level.description,
        checkpoint: i === concepts.length - 1,
      });
    });
  }

  const totalMinutes = steps.reduce((s, step) => s + step.estimatedMinutes, 0);
  const totalDays = Math.max(1, Math.ceil(totalMinutes / input.dailyMinutes));
  const totalWeeks = Math.max(1, Math.ceil(totalDays / 5));

  return { steps, totalMinutes, totalDays, totalWeeks, careerTitle: goal.title };
}
