"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma";
import { recordActivity } from "@/lib/gamification";
import type { ProgressStatus } from "@/lib/constants";

const CONCEPT_COMPLETE_XP = 20;

type ModuleReward = { badge: string; xp: number };

export async function setConceptProgressAction(
  conceptSlug: string,
  status: ProgressStatus
) {
  const session = await auth();
  if (!session?.user) throw new Error("Not authenticated");

  const concept = await prisma.concept.findUnique({
    where: { slug: conceptSlug, published: true },
    include: { level: true },
  });
  if (!concept) throw new Error("Concept not found");

  const wasCompleted = await prisma.userConceptProgress.findUnique({
    where: { userId_conceptId: { userId: session.user.id, conceptId: concept.id } },
  });

  await prisma.userConceptProgress.upsert({
    where: { userId_conceptId: { userId: session.user.id, conceptId: concept.id } },
    update: { status, completedAt: status === "COMPLETED" ? new Date() : null },
    create: {
      userId: session.user.id,
      conceptId: concept.id,
      status,
      completedAt: status === "COMPLETED" ? new Date() : null,
    },
  });

  let earned: ModuleReward | null = null;
  if (status === "COMPLETED" && wasCompleted?.status !== "COMPLETED") {
    await recordActivity(session.user.id, CONCEPT_COMPLETE_XP);
    earned = await completeLevelIfFinished(session.user.id, concept.level);
  }

  revalidatePath("/learn");
  revalidatePath(`/learn/${conceptSlug}`);
  revalidatePath("/dashboard");
  revalidatePath("/profile");
  return { earned };
}

/** Gives a module's badge and bonus XP the first time all its published lessons are done. */
async function completeLevelIfFinished(
  userId: string,
  level: { id: string; badgeTitle: string | null; completionXp: number }
): Promise<ModuleReward | null> {
  if (!level.badgeTitle) return null;

  const key = { userId, levelId: level.id };
  const [remaining, existing] = await Promise.all([
    prisma.concept.count({
      where: {
        levelId: level.id,
        published: true,
        progress: { none: { userId, status: "COMPLETED" } },
      },
    }),
    prisma.userLevelCompletion.findUnique({ where: { userId_levelId: key } }),
  ]);
  if (remaining > 0 || existing) return null;

  try {
    await prisma.userLevelCompletion.create({ data: key });
  } catch (e) {
    // A double-click can finish the module twice at once; only the first one counts.
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return null;
    throw e;
  }
  if (level.completionXp > 0) await recordActivity(userId, level.completionXp);
  return { badge: level.badgeTitle, xp: level.completionXp };
}
