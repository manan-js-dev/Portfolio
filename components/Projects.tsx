import { projects } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

const accentText: Record<string, string> = {
  amber: "text-amber",
  teal: "text-teal",
  ink: "text-ink",
};
const accentBorder: Record<string, string> = {
  amber: "group-hover:border-amber/40",
  teal: "group-hover:border-teal/40",
  ink: "group-hover:border-ink-faint/40",
};
const accentGlow: Record<string, string> = {
  amber: "group-hover:shadow-amber/10",
  teal: "group-hover:shadow-teal/10",
  ink: "group-hover:shadow-black/20",
};

export default function Projects() {
  return (
    <section id="work" className="bg-base-panel py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
            <span className="section-num text-amber">03</span>
            <span className="h-px w-8 bg-teal/60" />
            Featured Work
          </p>
        </Reveal>
        <Reveal>
          <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Four production builds, four different problems.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div
                key={p.id}
                className={`group rounded-lg border border-base-border bg-base p-8 shadow-lg shadow-transparent transition-all duration-300 ${accentBorder[p.accent]} ${accentGlow[p.accent]} ${
                  p.size === "lg" ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {p.name}
                    </h3>
                    <p
                      className={`eyebrow mt-1 text-xs ${accentText[p.accent]}`}
                    >
                      {p.category}
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-ink-muted">
                  {p.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-muted"
                    >
                      <span
                        className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accentText[p.accent]} bg-current`}
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-base-border pt-5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="eyebrow rounded-sm bg-base-raised px-2.5 py-1 text-[11px] text-ink-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
