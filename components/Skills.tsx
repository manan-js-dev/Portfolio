import { skills } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function Skills() {
  return (
    <section id="skills" className="bg-base-panel py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
            <span className="section-num text-amber">02</span>
            <span className="h-px w-8 bg-teal/60" />
            Skills
          </p>
        </Reveal>
        <Reveal>
          <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Technologies I work with.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-base-border bg-base p-7"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {group.category}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="eyebrow rounded-full border border-base-border px-3.5 py-1.5 text-xs text-ink-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
