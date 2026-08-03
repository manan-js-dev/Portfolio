import { GraduationCap, Briefcase } from "lucide-react";
import { education, experience } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function Resume() {
  return (
    <section id="resume" className="bg-base py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
            <span className="section-num text-amber">04</span>
            <span className="h-px w-8 bg-teal/60" />
            Resume
          </p>
        </Reveal>
        <Reveal>
          <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Where the experience came from.
          </h2>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Education */}
          <div>
            <div className="mb-8 flex items-center gap-2.5 text-ink">
              <GraduationCap size={19} className="text-amber" />
              <h3 className="font-display text-lg font-semibold">Education</h3>
            </div>
            <div className="space-y-8 border-l border-base-border pl-7">
              {education.map((e, i) => (
                <Reveal key={e.degree} delay={i * 0.1}>
                  <div className="relative">
                    <span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full border-2 border-amber bg-base" />
                    <p className="eyebrow text-xs text-ink-faint">{e.period}</p>
                    <p className="mt-1.5 font-display text-base font-semibold text-ink">
                      {e.degree}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">{e.org}</p>
                    <p className="mt-1 text-sm text-teal">{e.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="mb-8 flex items-center gap-2.5 text-ink">
              <Briefcase size={18} className="text-amber" />
              <h3 className="font-display text-lg font-semibold">Experience</h3>
            </div>
            <div className="space-y-10 border-l border-base-border pl-7">
              {experience.map((e, i) => (
                <Reveal key={e.role + e.period} delay={i * 0.1}>
                  <div className="relative">
                    <span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full border-2 border-teal bg-base" />
                    <p className="eyebrow text-xs text-ink-faint">{e.period}</p>
                    <p className="mt-1.5 font-display text-base font-semibold text-ink">
                      {e.role}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">{e.org}</p>
                    <ul className="mt-3 space-y-2">
                      {e.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-muted"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
