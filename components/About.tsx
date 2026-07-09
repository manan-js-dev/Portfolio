import { stats, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="bg-base py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
              <span className="section-num text-amber">01</span>
              <span className="h-px w-8 bg-teal/60" />
              About
            </p>
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              A developer who ships, not just prototypes.
            </h2>
          </div>
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Profile card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg border border-base-border bg-base-panel p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-amber/30 bg-amber/10 font-display text-2xl font-semibold text-amber">
                MP
              </div>
              <p className="font-display text-xl text-ink">{profile.name}</p>
              <p className="eyebrow mt-1 text-xs text-ink-muted">
                {profile.role} · {profile.location}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-base-border pt-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-3xl font-semibold text-amber">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-ink-muted">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-lg border border-teal/20" />
          </div>

          {/* Copy */}
          <div className="flex flex-col justify-center">
            <p className="text-[15px] leading-relaxed text-ink-muted">
              {profile.summaryLong}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-muted">
              I&apos;ve migrated a legacy PHP signage platform to a fully
              typed TypeScript stack, redesigned schemas that cut API
              latency by nearly a third, and shipped an OpenAI-powered
              assistant that changed how users interact with a real estate
              product. I care about clean architecture as much as the
              feature actually working in production.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Node.js", "React.js", "Next.js", "TypeScript", "MongoDB", "MySQL"].map(
                (t) => (
                  <span
                    key={t}
                    className="eyebrow rounded-full border border-base-border px-3.5 py-1.5 text-xs text-ink-muted"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
