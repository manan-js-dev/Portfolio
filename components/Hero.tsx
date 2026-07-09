"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import PhotoFrame from "@/components/PhotoFrame";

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
        <div className="relative order-1 flex justify-center animate-fadeUp lg:order-2 lg:justify-center [animation-delay:150ms]">
          {/* <svg
            className="pointer-events-none absolute -right-4 -top-6 -z-10 h-[115%] w-[115%] text-base-raised lg:-right-6 lg:-top-10"
            viewBox="0 0 500 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M120 40C200 10 320 0 380 60C440 120 400 180 430 250C460 320 500 360 460 430C420 500 320 480 250 520C180 560 100 590 60 530C20 470 60 420 40 350C20 280 -20 230 20 160C60 90 60 65 120 40Z"
              fill="currentColor"
            />
          </svg> */}
          <PhotoFrame className="max-w-[190px] sm:max-w-[260px] lg:max-w-md" />
        </div>

        {/* Copy: shown second on mobile, first on desktop */}
        <div className="order-2 animate-fadeUp text-center lg:order-1 lg:text-left">
          <p className="eyebrow mb-6 flex items-center justify-center gap-3 text-xs font-semibold text-ink-muted lg:justify-start">
            <span className="h-px w-8 bg-ink-faint" />
            HELLO
          </p>

          <h1 className="font-display text-[2.25rem] font-bold leading-[1.05] text-ink sm:text-5xl lg:text-[4.2rem]">
            I&apos;m <span className="text-amber">Manan</span> Patel
          </h1>

          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink-muted lg:mx-0">
            This is <span className="text-ink">Manan Patel</span>, Software
            Engineer and Full-Stack Web Developer specializing in Node.js,
            React &amp; Next.js, based in Ahmedabad, India — open to
            opportunities anywhere in the world.
          </p>

          <div className="mt-8 lg:mt-10">
            <a
              href="/resume.pdf"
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-base-border text-ink-faint transition-colors hover:border-amber/50 hover:text-amber"
            >
              <Linkedin size={15} />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-base-border text-ink-faint transition-colors hover:border-amber/50 hover:text-amber"
            >
              <Mail size={15} />
            </a>

            <a
              href="#"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-base-border text-ink-faint transition-colors hover:border-amber/50 hover:text-amber"
            >
              <Github size={15} />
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