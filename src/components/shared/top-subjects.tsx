import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  Dna,
  FlaskConical,
  Languages,
  Monitor,
  PenLine,
} from "lucide-react";

import { getApprovedTuitions } from "@/lib/action";

const subjectIcons: Record<string, typeof BookOpen> = {
  mathematics: Calculator,
  math: Calculator,
  english: Languages,
  physics: Atom,
  chemistry: FlaskConical,
  biology: Dna,
  ict: Monitor,
  bangla: PenLine,
  "computer science": Monitor,
  programming: Monitor,
};

const fallbackSubjects = [
  "Mathematics",
  "English",
  "Physics",
  "Chemistry",
  "Biology",
  "ICT",
];

function iconFor(subject: string) {
  return subjectIcons[subject.trim().toLowerCase()] ?? BookOpen;
}

export default async function TopSubjectsSection() {
  let subjects: { name: string; count: number }[] = [];

  try {
    const tuitions = await getApprovedTuitions();
    const counts = new Map<string, number>();

    for (const tuition of tuitions) {
      const name = tuition.subject?.trim();
      if (!name) continue;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }

    subjects = [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 8);
  } catch {
    subjects = [];
  }

  if (subjects.length === 0) {
    subjects = fallbackSubjects.map((name) => ({ name, count: 0 }));
  }

  return (
    <section className="border-t border-slate-100 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Popular Subjects
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Explore Top Subjects
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Find tuition and mentorship batches in the subjects students
              search for most.
            </p>
          </div>

          <Link
            href="/tuitions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            <span>Browse all tuitions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map(({ name, count }) => {
            const Icon = iconFor(name);

            return (
              <Link
                key={name}
                href={`/tuitions?subject=${encodeURIComponent(name)}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900 dark:text-white">
                      {name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {count > 0
                        ? `${count} tuition${count === 1 ? "" : "s"}`
                        : "Explore tuitions"}
                    </p>
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
