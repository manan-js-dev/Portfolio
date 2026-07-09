import { techStack } from "@/lib/data";

export default function TechStack() {
  const loop = [...techStack, ...techStack];
  return (
    <section className="overflow-hidden border-y border-base-border bg-base py-10">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-10">
        {loop.map((t, i) => (
          <span
            key={t + i}
            className="eyebrow whitespace-nowrap text-sm text-ink-faint"
          >
            {t}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
