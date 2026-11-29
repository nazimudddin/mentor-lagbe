import {
  BookOpen,
  GraduationCap,
  Handshake,
  Users,
} from "lucide-react";

import { getPublicStats, type PublicStats } from "@/lib/action";

const emptyStats: PublicStats = {
  approvedTuitions: 0,
  tutors: 0,
  students: 0,
  successfulMatches: 0,
};

export default async function StatsStripSection({
  stats: providedStats,
}: {
  stats?: PublicStats;
}) {
  let stats = providedStats ?? emptyStats;

  if (!providedStats) {
    try {
      stats = await getPublicStats();
    } catch {
      stats = emptyStats;
    }
  }

  const items = [
    {
      label: "Approved Tuitions",
      value: stats.approvedTuitions,
      icon: BookOpen,
    },
    {
      label: "Verified Tutors",
      value: stats.tutors,
      icon: Users,
    },
    {
      label: "Students",
      value: stats.students,
      icon: GraduationCap,
    },
    {
      label: "Successful Matches",
      value: stats.successfulMatches,
      icon: Handshake,
    },
  ];

  return (
    <section className="bg-slate-900 py-14 text-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-indigo-300">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  {item.value.toLocaleString()}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400 sm:text-sm">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
