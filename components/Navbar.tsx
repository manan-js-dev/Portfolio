"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { nav } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-base/90 backdrop-blur-md border-b border-base-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#home" className="font-display text-2xl font-bold tracking-tight text-ink">
          Manan<span className="text-amber">.</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="eyebrow text-[12px] font-semibold text-ink-muted transition-colors hover:text-ink"
              >
                {item.label.toUpperCase()}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <ThemeToggle />
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-[12px] font-semibold text-base transition-transform hover:-translate-y-0.5"
          >
            <Download size={13} />
            RESUME
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            className="text-ink"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-base-border bg-base px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-5">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="eyebrow text-sm font-semibold text-ink-muted"
                >
                  {item.label.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/resume.pdf"
            download
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-4 py-3 text-sm font-semibold text-base"
          >
            <Download size={14} />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
