import { KnowledgeMapVisual } from "@/components/marketing/knowledge-map-visual";

// Keep in step with the module titles in prisma/curriculum.ts.
const levels = [
  "Orientation",
  "Computer Fundamentals",
  "Python Programming",
  "Git & GitHub",
  "Databases & SQL",
  "Mathematics for AI",
  "Data Analysis",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Generative AI & LLMs",
  "AI Agents",
  "Web Development for AI",
  "Backend Development",
  "Deployment & MLOps",
  "AI Tools & Productivity",
  "Capstone Projects",
  "Career Development",
  "Interview Preparation",
  "Beyond AI Engineer",
].map((title, index) => ({ index, title, theme: `var(--chart-${(index % 5) + 1})` }));

export function KnowledgeMapPreview() {
  return (
    <section id="knowledge-map" className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              A living map of AI.
            </h2>
            <p className="mt-3 max-w-lg text-muted-foreground">
              From what a model even is, to building with LLMs and shipping to
              production — the map keeps growing as AI does.
            </p>
            <div className="mt-10 overflow-x-auto pb-2">
              <ol className="flex min-w-max gap-3 lg:grid lg:min-w-0 lg:grid-cols-3">
                {levels.map((level) => (
                  <li
                    key={level.index}
                    className="flex w-44 flex-col gap-3 rounded-xl border border-border bg-card p-4 lg:w-auto"
                  >
                    <span
                      className="flex size-8 items-center justify-center rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: level.theme }}
                    >
                      {level.index}
                    </span>
                    <span className="text-sm font-medium leading-snug">{level.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <KnowledgeMapVisual />
        </div>
      </div>
    </section>
  );
}
