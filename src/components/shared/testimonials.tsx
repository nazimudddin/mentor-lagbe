import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "MentorLagbe made it easy to find a Physics tutor for my HSC preparation. The application process was simple and transparent from start to finish.",
    name: "Nusrat Jahan",
    role: "HSC Student",
    initials: "NJ",
  },
  {
    quote:
      "As a tutor, I can post my batches, review applicants, and manage everything from one dashboard. The Pro plan is absolutely worth it.",
    name: "Tanvir Ahmed",
    role: "Mathematics Tutor",
    initials: "TA",
  },
  {
    quote:
      "The admin approval process gives me confidence that every listing is genuine. I found my daughter's home tutor within a week.",
    name: "Farhana Rahman",
    role: "Parent",
    initials: "FR",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="border-t border-slate-100 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Testimonials
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Trusted by Students, Tutors &amp; Parents
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Here is what the MentorLagbe community says about finding and
            managing tuition.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-8 w-8 text-indigo-200 dark:text-indigo-900" />
                  <div
                    className="flex items-center gap-0.5"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
