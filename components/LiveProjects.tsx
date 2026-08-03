"use client";

import { ExternalLink, Github, Radio, Copy, Check } from "lucide-react";
import { liveProjects } from "@/lib/data";
import Reveal from "@/components/motion/reveal";
import VideoPlayer from "@/components/motion/VideoPlayer";
import { useState } from "react";

function CopyField({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex w-full items-center justify-between gap-2 text-left"
    >
      <span>{value}</span>
      {copied ? (
        <Check size={12} className="shrink-0 text-teal" />
      ) : (
        <Copy size={12} className="shrink-0 text-ink-faint" />
      )}
    </button>
  );
}

export default function LiveProjects() {
  return (
    <section className="bg-base-panel py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-3 flex items-center gap-3 text-sm text-teal">
            <span className="h-px w-8 bg-teal/60" />
            Live &amp; Open Source
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-14 max-w-xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Two things I built end-to-end, on my own time.
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {liveProjects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12}>
              <div className="flex h-full flex-col rounded-lg border border-base-border bg-base p-8">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow text-xs text-amber">{p.nativeName}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                      {p.name}
                    </h3>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-teal/30 bg-teal/10 px-2.5 py-1 text-[11px] font-medium text-teal">
                    <Radio size={11} className="animate-pulse" />
                    Live
                  </span>
                </div>

                <p className="eyebrow mt-3 text-xs text-ink-muted">
                  {p.tagline}
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-ink-muted">
                  {p.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber" />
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
                {p.note && (
                  <p className="mt-5 rounded-sm border border-amber/20 bg-amber/5 px-3.5 py-2.5 text-[12px] leading-relaxed text-ink-muted">
                    {p.note}
                  </p>
                )}

                {p.demoAccounts && (
                  <div className="mt-5 rounded-sm border border-teal/20 bg-teal/5 px-4 py-3.5">
                    <p className="eyebrow mb-2.5 text-[11px] font-semibold text-teal">
                      Try it live — demo accounts, no sign-up needed
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {p.demoAccounts.map((acc) => (
                        <div
                          key={acc.email}
                          className="rounded-sm bg-base px-3 py-2 font-mono text-[12px] leading-relaxed text-ink-muted"
                        >
                          <p className="text-[10px] uppercase tracking-wide text-ink-faint">
                            {acc.label}
                          </p>
                          <CopyField value={acc.email} />
                          <CopyField value={acc.password} />
                        </div>
                      ))}
                    </div>
                    <p className="mt-2.5 text-[11px] leading-relaxed text-ink-faint">
                      Open both in separate windows (use Incognito for one) to
                      see real-time messaging live.
                    </p>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-amber px-4 py-2.5 text-xs font-semibold text-base transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink size={13} />
                    Live Demo
                  </a>

                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-sm border border-base-border px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-amber/50 hover:text-amber"
                  >
                    <Github size={13} />
                    Code
                  </a>
                </div>
                {p.videoSrc && (
                  <div className="mt-4 w-full">
                    <VideoPlayer
                      type={p.videoType}
                      src={p.videoSrc}
                      thumbnail={p.videoThumbnail}
                    />
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
