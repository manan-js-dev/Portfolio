import { CheckCircle2 } from "lucide-react";
import { competencies } from "@/lib/data";

export default function Competencies() {
  return (
    <section className="bg-base-panel py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
          <span className="h-px w-8 bg-teal/60" />
          How I work
        </p>
        <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
          Core competencies, not buzzwords.
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {competencies.map((c) => (
            <div
              key={c}
              className="flex items-start gap-3 rounded-lg border border-base-border bg-base p-5"
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber" />
              <p className="text-sm leading-relaxed text-ink-muted">{c}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
