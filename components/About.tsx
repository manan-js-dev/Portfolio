import { stats, profile } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function About() {
  return (
    <section id="about" className="bg-base py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
                <span className="section-num text-amber">01</span>
                <span className="h-px w-8 bg-teal/60" />
                About
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                A developer who ships, not just prototypes.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Profile card */}
          <Reveal delay={0.15} className="relative">
            {/* <div className="relative overflow-hidden rounded-lg border border-base-border bg-base-panel p-8">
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
            <div className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-lg border border-teal/20" /> */}
            <div className="relative overflow-hidden rounded-lg border border-base-border bg-base-panel p-8">
              <p className="font-display text-xl text-ink">{profile.name}</p>
              <p className="eyebrow mt-1 text-xs text-ink-muted">
                {profile.role} · {profile.location}
              </p>

              {/* Recruiter Quick-View List */}
              <div className="mt-6 border-t border-base-border pt-6 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Experience</span>
                  <span className="font-semibold text-amber">3.5+ Years</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Core Stack</span>
                  <span className="text-ink font-medium">
                    Node.js, React.js, Next.js, TS
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Methodology</span>
                  <span className="text-ink font-medium">
                    Agile / Scrum & SDLC
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Education</span>
                  <span className="text-ink font-medium">M.Sc. CA & IT</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Availability</span>
                  <span className="text-amber font-medium">
                    Open to Opportunities
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Notice Period</span>
                  <span className="text-ink font-medium">
                    Available to Join Immediately
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-base-border pt-4">
                <p className="text-[10px] uppercase tracking-wider text-ink-muted mb-2 font-mono">
                  Specialties
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded bg-amber/10 px-2 py-0.5 text-[11px] text-amber border border-amber/20">
                    REST APIs
                  </span>
                  <span className="rounded bg-amber/10 px-2 py-0.5 text-[11px] text-amber border border-amber/20">
                    Firebase
                  </span>
                  <span className="rounded bg-amber/10 px-2 py-0.5 text-[11px] text-amber border border-amber/20">
                    Agora SDK
                  </span>
                  <span className="rounded bg-amber/10 px-2 py-0.5 text-[11px] text-amber border border-amber/20">
                    Jest Testing
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="flex flex-col justify-center">
            <Reveal delay={0.2}>
              <p className="text-[15px] text-justify leading-relaxed text-ink-muted">
                {profile.summaryLong}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="mt-5 text-[15px] text-justify leading-relaxed text-ink-muted">
                {profile.summaryLonger}
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Node.js",
                  "TypeScript",
                  "Next.js",
                  "React.js",
                  "Express.js",
                  "MongoDB",
                  "MySQL",
                ].map((t) => (
                  <span
                    key={t}
                    className="eyebrow rounded-full border border-base-border px-3.5 py-1.5 text-xs text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
