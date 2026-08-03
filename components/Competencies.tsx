import { CheckCircle2 } from "lucide-react";
import { competencies } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function Competencies() {
  return (
    <section className="bg-base-panel py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
            <span className="h-px w-8 bg-teal/60" />
            How I work
          </p>
        </Reveal>
        <Reveal>
          <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Core competencies, not buzzwords.
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {competencies.map((c, i) => (
            <Reveal key={c} delay={i * 0.1}>
              <div
                className="flex items-start gap-3 rounded-lg border border-base-border bg-base p-5"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber" />
                <p className="text-sm leading-relaxed text-ink-muted">{c}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}