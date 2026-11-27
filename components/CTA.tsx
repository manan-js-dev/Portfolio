import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/lib/data";
import Reveal from "@/components/motion/reveal";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-base-panel py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-amber/10 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center justify-center gap-3 text-sm text-teal">
            <span className="h-px w-8 bg-teal/60" />
            Get in touch
            <span className="h-px w-8 bg-teal/60" />
          </p>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-5xl">
            Have a project in mind?
            <br />
            <span className="text-amber">Let&apos;s build it.</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto mt-6 max-w-md text-[15px] text-ink-muted">
            I build full-stack and AI-powered applications with Python, Node.js,
            React, TypeScript, RAG, and LangGraph. Get in touch to discuss a
            role or project.
          </p>
        </Reveal>
        <Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-sm bg-amber px-7 py-3.5 text-sm font-semibold text-base transition-transform hover:-translate-y-0.5 hover:bg-[#00c32a]"
            >
              Say hello
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="rounded-sm border border-base-border px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-amber/50 hover:text-amber"
            >
              Download resume
            </a>
          </div>
        </Reveal>
        <Reveal>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-base-border pt-10 text-sm text-ink-muted">
            <span className="flex items-center gap-2">
              <Phone size={15} className="text-amber" /> {profile.phone}
            </span>
            <span className="flex items-center gap-2">
              <Mail size={15} className="text-amber" /> {profile.email}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={15} className="text-amber" /> {profile.location}
            </span>
          </div>{" "}
        </Reveal>
      </div>
    </section>
  );
}
