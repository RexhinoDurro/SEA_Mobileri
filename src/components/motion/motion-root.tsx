"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Turns on reveal motion (html.motion) only when JavaScript runs and the visitor has not asked
 * for reduced motion, then marks [data-reveal] and [data-stagger] blocks with data-in as they
 * enter the viewport. Without JS everything is simply visible.
 */
export function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("motion");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    document.querySelectorAll("[data-reveal]:not([data-in]), [data-stagger]:not([data-in])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
