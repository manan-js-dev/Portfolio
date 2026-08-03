"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";

type VideoPlayerProps = {
  type: "youtube" | "hosted";
  src: string;
  thumbnail: string;
  label?: string;
};

export default function VideoPlayer({
  type,
  src,
  thumbnail,
  label = "Watch Demo",
}: VideoPlayerProps) {
  const [open, setOpen] = useState(false);
  const [hovering, setHovering] = useState(false);

  const previewSrc =
    type === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${src}?autoplay=1&mute=1&controls=0&loop=1&playlist=${src}&modestbranding=1&showinfo=0&rel=0`
      : null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-base-border bg-base-raised"
      >
        {/* Static thumbnail — always present underneath */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail}
          alt={`${label} thumbnail`}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Live muted preview — only mounted while hovering, fades in on top */}
        {hovering && type === "youtube" && (
          <iframe
            src={previewSrc!}
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.35]"
            allow="autoplay; encrypted-media"
            title={`${label} preview`}
          />
        )}

        {/* Darkening scrim, lighter on hover so the preview reads clearly */}
        <div
          className={`absolute inset-0 bg-base/50 transition-opacity duration-300 ${
            hovering ? "opacity-0" : "opacity-100 group-hover:opacity-30"
          }`}
        />

        {/* Play button */}
        <span
          className={`relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-300 ${
            hovering
              ? "scale-90 opacity-80"
              : "scale-100 opacity-100 group-hover:scale-110"
          }`}
        >
          <span className="absolute inset-0 rounded-full bg-amber/20 blur-md" />
          <Play
            size={22}
            className="relative ml-1 text-white"
            fill="currentColor"
          />
        </span>

        <span className="absolute bottom-4 left-4 rounded-full bg-base/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {label}
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(false)}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close video"
            className="absolute right-5 top-5 text-white/80 transition-colors hover:text-white"
          >
            <X size={28} />
          </button>

          <div
            className="aspect-video w-full max-w-4xl overflow-hidden rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {type === "youtube" ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0`}
                title={label}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video className="h-full w-full" src={src} controls autoPlay />
            )}
          </div>
        </div>
      )}
    </>
  );
}
