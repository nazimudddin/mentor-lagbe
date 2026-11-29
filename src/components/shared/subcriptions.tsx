"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { createProCheckout } from "@/lib/mutation";

type PlanRole = "student" | "tutor";

interface PricingProps {
  user?: {
    email?: string;
    name?: string;
    role?: string;
    plan?: string;
  } | null;
}

export default function PricingSection({ user }: PricingProps) {
  const [activeTab, setActiveTab] = useState<PlanRole>("student");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { data: session, isPending: sessionPending } = authClient.useSession();
  const sessionUser = session?.user as PricingProps["user"];
  const currentUser = sessionUser ?? user ?? null;

  const handleSubscribe = async (targetRole: PlanRole) => {
    if (sessionPending) return;

    if (!currentUser) {
      toast.error("Please sign in first to upgrade your plan");
      router.push("/sign-in?next=/");
      return;
    }

    if (currentUser.role !== targetRole) {
      toast.error(`This plan is only available for ${targetRole}s`);
      return;
    }

    setLoading(true);
    try {
      const { url } = await createProCheckout(
        targetRole === "student" ? "student_pro" : "tutor_pro"
      );

      if (url) {
        window.location.href = url;
      } else {
        toast.error("Failed to initiate Stripe checkout");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong with payment"
      );
    } finally {
      setLoading(false);
    }
  };

  const plans = {
    student: {
      free: {
        name: "Student Free",
        price: 0,
        features: [
          "Browse & filter all approved tuitions",
          "Apply to tuition batches & 1-on-1 sessions",
          "Cancel pending applications anytime",
          "Save up to 5 tuition bookmarks",
        ],
      },
      pro: {
        name: "Student Pro",
        price: 10,
        features: [
          "Everything in Student Free",
          "Unlimited tuition bookmarks",
          "Priority booking on tuition applications",
          "Verified Pro Student profile badge",
        ],
      },
    },
    tutor: {
      free: {
        name: "Tutor Free",
        price: 0,
        features: [
          "Post up to 2 tuition listings",
          "Manage incoming student applicants",
          "Standard listing visibility",
          "Basic tutor profile",
        ],
      },
      pro: {
        name: "Tutor Pro",
        price: 15,
        features: [
          "Everything in Tutor Free",
          "Post unlimited tuition batches",
          "Verified Pro Tutor badge on listings",
          "Higher priority in search results",
        ],
      },
    },
  };

  const currentPlans = plans[activeTab];
  const isProUser = currentUser?.role === activeTab && currentUser?.plan === "pro";
  const isRoleMismatch = Boolean(currentUser && currentUser.role !== activeTab);

  return (
    <section className="border-t border-slate-100 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Upgrade Your Learning &amp; Teaching Experience
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Start for free or unlock unlimited potential with MentorLagbe Pro.
          </p>

          {/* Role Toggle Tabs */}
          <div className="mt-6 inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveTab("student")}
              className={`rounded-lg px-6 py-2 text-sm font-medium transition ${
                activeTab === "student"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
              }`}
            >
              For Students
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tutor")}
              className={`rounded-lg px-6 py-2 text-sm font-medium transition ${
                activeTab === "tutor"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
              }`}
            >
              For Tutors
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {/* Free Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {currentPlans.free.name}
              </h3>
              <div className="my-4">
                <span className="text-4xl font-bold text-slate-900 dark:text-white">
                  ${currentPlans.free.price}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {" "}
                  / lifetime
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {currentPlans.free.features.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              disabled
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
            >
              {currentUser?.role === activeTab && currentUser?.plan === "free"
                ? "Current Plan"
                : "Default Free Tier"}
            </button>
          </div>

          {/* Pro Card */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-indigo-600 bg-white p-8 shadow-lg dark:bg-slate-900">
            <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
              <Sparkles className="h-3 w-3" /> Recommended
            </span>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {currentPlans.pro.name}
              </h3>
              <div className="my-4">
                <span className="text-4xl font-bold text-slate-900 dark:text-white">
                  ${currentPlans.pro.price}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {" "}
                  / one-time
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {currentPlans.pro.features.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <Check className="h-4 w-4 shrink-0 text-indigo-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              disabled={loading || sessionPending || isProUser || isRoleMismatch}
              onClick={() => void handleSubscribe(activeTab)}
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isProUser
                ? "Active Pro Plan"
                : loading
                ? "Redirecting..."
                : sessionPending
                ? "Checking plan..."
                : "Subscribe with Stripe"}
            </button>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            <span>Compare all Free and Pro plans</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
