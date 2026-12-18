import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { Award, ChevronDown, Hammer, Search } from "lucide-react";
import { auth } from "@/lib/auth";
import { getCurriculum } from "@/lib/queries/content";
import { LevelBadge } from "@/components/concept/level-badge";
import { ConceptCard } from "@/components/concept/concept-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import type { ProgressStatus } from "@/lib/constants";

export const metadata: Metadata = { title: "Learn" };

type Level = Awaited<ReturnType<typeof getCurriculum>>[number];
type Lesson = Level["concepts"][number];

const isDone = (c: Lesson) => c.progress.some((p) => p.status === "COMPLETED");

function groupBySection(concepts: Lesson[]) {
  const groups = new Map<string, Lesson[]>();
  for (const c of concepts) groups.set(c.section, [...(groups.get(c.section) ?? []), c]);
  return [...groups].map(([title, lessons]) => ({ title, lessons }));
}

/** Lessons and projects whose module, section, title, summary or tags contain every word typed. */
function search(levels: Level[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return levels
    .map((level) => ({
      ...level,
      concepts: level.concepts.filter((c) => {
        const text = [level.title, c.section, c.title, c.cardLabel, c.oneLiner, c.tags].join(" ").toLowerCase();
        return words.every((w) => text.includes(w));
      }),
    }))
    .filter((level) => level.concepts.length > 0);
}

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const session = await auth();
  const levels = await getCurriculum(session?.user?.id);
  const results = query ? search(levels, query) : null;
  const found = results?.reduce((n, l) => n + l.concepts.length, 0) ?? 0;
  const current = levels.find((l) => l.concepts.some((c) => c.published && !isDone(c)));

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-semibold">Your AI Engineer course</h1>
        <p className="mt-1 text-muted-foreground">
          {levels.length} modules. Work through them in order, or open whatever you&apos;re curious about.
        </p>
      </div>

      <Form action="/learn" role="search" className="mb-6 flex gap-2">
        <Input
          key={query}
          type="search"
          name="q"
          defaultValue={query}
          aria-label="Search lessons and projects"
          placeholder="Search, e.g. loops or chatbot"
          className="h-10"
        />
        <Button type="submit" className="h-10">
          <Search className="size-4" /> Search
        </Button>
      </Form>

      {results ? (
        <>
          <p className="mb-6 text-sm text-muted-foreground">
            {found === 0 ? "Nothing found" : `${found} ${found === 1 ? "result" : "results"}`} for &ldquo;{query}&rdquo;.{" "}
            <Link href="/learn" className="font-medium text-foreground underline underline-offset-4">
              Show all modules
            </Link>
          </p>
          <div className="space-y-10">
            {results.map((level) => (
              <div key={level.id}>
                <div className="mb-3">
                  <LevelBadge index={level.index} title={level.title} theme={level.colorTheme} />
                </div>
                <SectionBlock title="" lessons={level.concepts} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-3">
          {levels.map((level) => (
            <ModulePanel key={level.id} level={level} open={level.id === current?.id} />
          ))}
        </div>
      )}
    </div>
  );
}

function ModulePanel({ level, open }: { level: Level; open: boolean }) {
  const ready = level.concepts.filter((c) => c.published);
  const completed = ready.filter(isDone).length;
  const projects = level.concepts.filter((c) => c.projectSlug).length;

  return (
    <details open={open} className="group rounded-xl border border-border bg-card">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-6 gap-y-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1 basis-72">
          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge index={level.index} title={level.title} theme={level.colorTheme} />
            {level.badgeTitle && level.completions.length > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                <Award className="size-3.5" /> {level.badgeTitle}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{level.description}</p>
        </div>
        <div className="flex items-center gap-3">
          {ready.length > 0 ? (
            <>
              <Progress value={(completed / ready.length) * 100} className="w-24" />
              <span className="text-xs text-muted-foreground">
                {completed}/{ready.length}
              </span>
            </>
          ) : (
            <span className="text-xs text-muted-foreground">
              {projects > 0 ? `${projects} ${projects === 1 ? "project" : "projects"}` : "Coming soon"}
            </span>
          )}
          <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
        </div>
      </summary>

      <div className="space-y-8 border-t border-border p-4 sm:p-5">
        {groupBySection(level.concepts).map(({ title, lessons }) => (
          <SectionBlock key={title} title={title} lessons={lessons} />
        ))}
      </div>
    </details>
  );
}

function SectionBlock({ title, lessons }: { title: string; lessons: Lesson[] }) {
  const ready = lessons.filter((c) => c.published);
  const planned = lessons.filter((c) => !c.published && c.kind !== "PROJECT");
  const projects = lessons.filter((c) => !c.published && c.kind === "PROJECT");

  return (
    <section>
      {title && <h2 className="mb-3 font-heading text-base font-semibold">{title}</h2>}

      <div className="space-y-4">
        {ready.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ready.map((c) => (
              <ConceptCard
                key={c.id}
                slug={c.slug}
                cardLabel={c.cardLabel || c.title}
                oneLiner={c.oneLiner}
                estimatedMinutes={c.estimatedMinutes}
                status={(c.progress[0]?.status ?? "NOT_STARTED") as ProgressStatus}
              />
            ))}
          </div>
        )}

        {planned.length > 0 && (
          <div>
            <p className="mb-2 text-xs text-muted-foreground">Coming soon</p>
            <ul className="flex flex-wrap gap-2">
              {planned.map((c) => (
                <li
                  key={c.id}
                  className="rounded-lg border border-dashed border-border px-3 py-1.5 text-sm text-muted-foreground"
                >
                  {c.title}
                </li>
              ))}
            </ul>
          </div>
        )}

        {projects.length > 0 && (
          <ul className="grid gap-2 sm:grid-cols-2">
            {projects.map((c) => (
              <li key={c.id}>
                <ProjectRow title={c.title} slug={c.projectSlug} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function ProjectRow({ title, slug }: { title: string; slug: string | null }) {
  const content = (
    <>
      <Hammer className="size-4 shrink-0 text-primary" />
      <span className="flex-1 font-medium">{title}</span>
      <span className="text-xs text-muted-foreground">{slug ? "Open project" : "Coming soon"}</span>
    </>
  );
  const base = "flex items-center gap-3 rounded-lg border border-border px-3.5 py-2.5 text-sm";
  return slug ? (
    <Link href={`/projects/${slug}`} className={`${base} hover:border-primary/40 hover:bg-muted/40`}>
      {content}
    </Link>
  ) : (
    <div className={base}>{content}</div>
  );
}
