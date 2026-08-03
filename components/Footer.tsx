import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-base-border bg-base py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="font-display text-sm text-ink-muted">
          manan<span className="text-amber">.</span>dev
        </p>
        <p className="eyebrow text-xs text-ink-faint">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js
          &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-ink-faint transition-colors hover:text-amber"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-ink-faint transition-colors hover:text-amber"
          >
            <Mail size={16} />
          </a>
          <a
            href={profile.githubUrl}
            aria-label="GitHub"
            className="text-ink-faint transition-colors hover:text-amber"
          >
            <Github size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
