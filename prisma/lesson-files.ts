import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { ConceptSeed } from "./seed";

// Reads the lessons in prisma/lessons/*.md. One file holds one section of a
// module, with lessons separated by "=== slug". See prisma/lessons/README.txt.

const DIR = join(__dirname, "lessons");
const PARTS = ["simple", "understand", "deep", "quiz"] as const;
const QUESTIONS_PER_LESSON = 3;

type Quiz = { prompt: string; options: string[]; answerIndex: number; explanation: string };

function parseQuiz(text: string, where: string, expected = QUESTIONS_PER_LESSON): Quiz[] {
  const blocks = text.split(/^\? /m).slice(1);
  if (blocks.length !== expected) {
    throw new Error(`${where}: expected ${expected} questions, found ${blocks.length}`);
  }
  return blocks.map((block) => {
    const [prompt, ...rest] = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const options = rest.filter((l) => /^[-*] /.test(l));
    const explanation = rest.filter((l) => l.startsWith("> ")).map((l) => l.slice(2)).join(" ");
    const correct = options.filter((l) => l.startsWith("* "));
    if (options.length !== 4 || correct.length !== 1 || !explanation || rest.length !== 5) {
      throw new Error(`${where}: question "${prompt}" needs 4 options, one marked "*", and one ">" explanation`);
    }
    return {
      prompt,
      options: options.map((l) => l.slice(2)),
      answerIndex: options.indexOf(correct[0]),
      explanation,
    };
  });
}

function parseLesson(block: string, file: string): ConceptSeed {
  const slug = block.slice(0, block.indexOf("\n")).trim();
  const where = `${file} > ${slug}`;
  const [head, ...bodies] = block.slice(block.indexOf("\n") + 1).split(/^--- (?:simple|understand|deep|quiz)$/m);
  const names = [...block.matchAll(/^--- (simple|understand|deep|quiz)$/gm)].map((m) => m[1]);
  if (names.join() !== PARTS.join()) throw new Error(`${where}: needs the parts ${PARTS.join(", ")} in that order`);

  const fields = new Map(
    head.split("\n").filter((l) => l.trim()).map((l) => {
      const i = l.indexOf(":");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()] as const;
    })
  );
  const field = (name: string) => {
    const value = fields.get(name);
    if (!value) throw new Error(`${where}: missing "${name}:"`);
    return value;
  };
  const minutes = Number(field("minutes"));
  if (!(minutes > 0)) throw new Error(`${where}: "minutes:" must be a number above 0`);
  const [simple, understand, deep, quiz] = bodies.map((b) => b.trim());

  return {
    slug,
    title: field("title"),
    cardLabel: fields.get("card") ?? field("title"),
    oneLiner: field("line"),
    estimatedMinutes: minutes,
    realWorldExamples: field("used").split("|").map((s) => s.trim()),
    tags: field("tags").split(",").map((s) => s.trim()),
    prerequisites: (fields.get("needs") ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    explanations: [
      { depth: "SIMPLE", content: simple },
      { depth: "UNDERSTAND", content: understand },
      { depth: "DEEP", content: deep },
    ],
    sections: parseQuiz(quiz, where).map((data, order) => ({
      kind: "TRY_IT",
      title: `Question ${order + 1} of ${QUESTIONS_PER_LESSON}`,
      order,
      data,
    })),
  };
}

export const fileLessons: ConceptSeed[] = readdirSync(DIR)
  .filter((f) => f.endsWith(".md"))
  .sort()
  .flatMap((file) =>
    readFileSync(join(DIR, file), "utf8")
      .replace(/\r\n/g, "\n")
      .split(/^=== /m)
      .slice(1)
      .map((block) => parseLesson(block, file))
  );

/** Tops up lessons whose text is in seed.ts to 3 questions, from lessons/extra-questions.txt. */
export function addExtraQuestions(lessons: ConceptSeed[]): ConceptSeed[] {
  const file = "extra-questions.txt";
  const extra = new Map(
    readFileSync(join(DIR, file), "utf8")
      .replace(/\r\n/g, "\n")
      .split(/^=== /m)
      .slice(1)
      .map((block) => [block.slice(0, block.indexOf("\n")).trim(), block] as const)
  );

  const result = lessons.map((lesson) => {
    const text = extra.get(lesson.slug);
    if (!text) return lesson;
    extra.delete(lesson.slug);

    const sections = lesson.sections ?? [];
    const existing = sections.filter((s) => s.kind === "TRY_IT");
    const others = sections.filter((s) => s.kind !== "TRY_IT");
    const added = parseQuiz(text, `${file} > ${lesson.slug}`, QUESTIONS_PER_LESSON - existing.length);
    const questions = [...existing.map((s) => s.data), ...added];
    return {
      ...lesson,
      sections: [
        ...others.map((s, order) => ({ ...s, order })),
        ...questions.map((data, i) => ({
          kind: "TRY_IT" as const,
          title: `Question ${i + 1} of ${QUESTIONS_PER_LESSON}`,
          order: others.length + i,
          data,
        })),
      ],
    };
  });

  if (extra.size) throw new Error(`${file}: no such lesson: ${[...extra.keys()].join(", ")}`);
  return result;
}
