"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function PhotoFrame({
  className = "max-w-md",
}: {
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const { theme } = useTheme();
  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden ${className}`}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={theme === "dark" ? "./dark.png" : "./light.png"}
          alt="Portrait"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-base-border bg-base-panel text-center">
          <User size={32} className="text-ink-faint" strokeWidth={1.25} />
          <p className="eyebrow px-4 text-[10px] leading-relaxed text-ink-faint">
            Add your photo at
            <br />
            <span className="text-amber">public/profile.jpg</span>
          </p>
        </div>
      )}
    </div>
  );
}
