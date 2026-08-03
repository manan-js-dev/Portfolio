import { expertise } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function Expertise() {
  return (
    <section className="bg-base py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
            <span className="h-px w-8 bg-teal/60" />
            What I do
          </p>
        </Reveal>
        <Reveal>
          <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Four areas I keep coming back to.
          </h2>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-lg border border-base-border bg-base-border sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="group relative bg-base-panel p-7 transition-colors hover:bg-base-raised"
            >
              <span className="section-num text-xs text-ink-faint">
                {item.tag}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">
                {item.description}
              </p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-amber transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
