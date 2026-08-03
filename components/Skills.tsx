"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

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
            Proficiency, measured in shipped features.
          </h2>
        </Reveal>

        <div ref={ref} className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          {skills.map((skill, i) => (
            <div key={skill.label}>
              <div className="mb-2.5 flex items-baseline justify-between">
                <span className="text-sm font-medium text-ink">
                  {skill.label}
                </span>
                <span className="eyebrow text-xs text-amber">
                  {skill.value}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-base-raised">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal to-amber transition-all duration-[1200ms] ease-out"
                  style={{
                    width: visible ? `${skill.value}%` : "0%",
                    transitionDelay: `${i * 90}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
