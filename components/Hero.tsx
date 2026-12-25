"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import PhotoFrame from "@/components/PhotoFrame";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextRoll } from "@/components/motion-primitives/text-roll";
import { Tilt } from "@/components/motion-primitives/tilt";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-base pb-16 pt-28 lg:pb-20 lg:pt-28"
    >
      {/* faint column guides, like the reference */}
      <div className="pointer-events-none absolute inset-0 bg-grid-lines opacity-60" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-10 lg:px-10">
        {/* Photo: shown first on mobile (small, contained), second on desktop */}
        <div className="relative order-1 flex justify-center animate-fade-up lg:order-2 lg:justify-center ">
          <Tilt rotationFactor={8} isRevese>
            <PhotoFrame className="max-w-[190px] sm:max-w-[260px] lg:max-w-md" />
          </Tilt>
          {/* <PhotoFrame className="max-w-[190px] sm:max-w-[260px] lg:max-w-md" /> */}
        </div>

        {/* Copy: shown second on mobile, first on desktop */}
        <div className="order-2 animate-fade-up text-center lg:order-1 lg:text-left">
          <p className="eyebrow mb-6 flex items-center justify-center gap-3 text-xs font-semibold text-ink-muted lg:justify-start">
            <span className="h-px w-8 bg-ink-faint" />
            <TextRoll>HELLO</TextRoll>
          </p>

          <h1 className="font-display text-[2.25rem] font-bold leading-[1.05] text-ink sm:text-5xl lg:text-[4.2rem]">
            <TextEffect
              per="char"
              preset="fade"
              as="span"
              speedReveal={0.2}
              speedSegment={1.2}
            >
              {"I'm "}
            </TextEffect>
            <TextEffect
              per="char"
              preset="slide"
              as="span"
              className="text-amber"
              speedReveal={0.2}
              speedSegment={1.2}
            >
              Manan
            </TextEffect>{" "}
            <TextEffect
              per="char"
              preset="fade"
              as="span"
              speedReveal={0.2}
              speedSegment={1.2}
            >
              Patel
            </TextEffect>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink-muted lg:mx-0">
            <TextEffect
              per="word"
              as="span"
              segmentWrapperClassName="overflow-hidden inline-block"
              variants={{
                container: {
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.03 },
                  },
                },
                item: {
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35 },
                  },
                },
              }}
            >
              {
                "Full-Stack Engineer with 3+ years of experience building high-performance web applications using Node.js, React, Next.js, and AI integrations. Focused on clean architecture, API design, and scalable web solutions available globally."
              }
            </TextEffect>
          </p>

          <div className="mt-8 lg:mt-10">
            <a
              href="/Manan_04_08_2026.pdf"
              download
              className="inline-block rounded-sm bg-ink px-7 py-4 text-[13px] font-bold tracking-wide text-base transition-transform hover:-translate-y-0.5"
            >
              DOWNLOAD CV
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-5 lg:mt-14 lg:justify-start">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-base-border text-ink-faint transition-colors hover:border-amber/50 hover:text-amber"
            >
              <Linkedin size={20} />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-base-border text-ink-faint transition-colors hover:border-amber/50 hover:text-amber"
            >
              <Mail size={20} />
            </a>

            <a
              href={profile.githubUrl}
              aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-base-border text-ink-faint transition-colors hover:border-amber/50 hover:text-amber"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* vertical scroll marker, right edge */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="group absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 lg:right-10 lg:flex"
      >
        <span
          className="eyebrow text-[11px] font-semibold tracking-[0.3em] text-ink-faint"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL DOWN
        </span>
        <span className="h-16 w-px bg-ink-faint/50 transition-colors group-hover:bg-amber" />
      </a>
    </section>
  );
}