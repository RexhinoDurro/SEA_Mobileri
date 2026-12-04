"use client";

import { useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";

/** WCAG 2.2.2: moving content that runs more than 5 seconds needs a pause control. */
export function MarqueeToggle({ pauseLabel, playLabel }: { pauseLabel: string; playLabel: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={(e) => {
        const next = !paused;
        setPaused(next);
        e.currentTarget.closest(".marquee")?.toggleAttribute("data-paused", next);
      }}
      className="absolute top-1/2 right-3 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg text-ink transition-colors duration-150 hover:border-ink motion-reduce:hidden md:right-6"
    >
      {paused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
      <span className="sr-only">{paused ? playLabel : pauseLabel}</span>
    </button>
  );
}
