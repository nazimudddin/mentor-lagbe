import type { Metadata } from "next";

import FeaturedTuitionsSection from "@/components/shared/featured-tutions";
import HeroSection from "@/components/shared/Hero-Banner";
import PricingSection from "@/components/shared/subcriptions";
import StatsStripSection from "@/components/shared/stats";
import TestimonialsSection from "@/components/shared/testimonials";
import TopSubjectsSection from "@/components/shared/top-subjects";
import HowItWorksSection from "@/components/shared/work";
import { getPublicStats, type PublicStats } from "@/lib/action";

// The featured section fetches live tuition data without a cache tag. Allow the
// route to block during prerendering instead of failing the build.
export const instant = false;

export const metadata: Metadata = {
  title: "MentorLagbe | Find Verified Tutors & Tuition Batches",
  description:
    "Browse admin-approved tuitions, connect with verified tutors, and manage applications in one place.",
};

const emptyStats: PublicStats = {
  approvedTuitions: 0,
  tutors: 0,
  students: 0,
  successfulMatches: 0,
};

export default async function Home() {
  let stats = emptyStats;

  try {
    stats = await getPublicStats();
  } catch {
    stats = emptyStats;
  }

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <HeroSection stats={stats} />
      <FeaturedTuitionsSection />
      <PricingSection />
      <HowItWorksSection />
      <TopSubjectsSection />
      <StatsStripSection stats={stats} />
      <TestimonialsSection />
    </div>
  );
}
