"use client";

import { useEffect, useState } from "react";

export function SplashCurtain() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => setPhase("done"), 150);
      return () => window.clearTimeout(quickTimer);
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 950);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1500);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-neutral-950 text-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exiting"
          ? "-translate-y-full pointer-events-none"
          : "translate-y-0"
      }`}
    >
      {/* Editorial Dashed Inner Frame */}
      <div className="relative mx-4 w-full max-w-md border border-dashed border-neutral-700 px-8 py-12 text-center">
        {/* Corner ticks */}
        <span className="absolute -top-1 -left-1 h-2 w-2 bg-white" />
        <span className="absolute -top-1 -right-1 h-2 w-2 bg-white" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-white" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-white" />

        {/* Mother & Baby Line-Art Mark */}
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center border border-dashed border-neutral-600 animate-[fadeInUp_0.5s_ease-out_both]">
          <svg
            width="36"
            height="36"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="24" cy="22" r="5.5" stroke="#FFFFFF" strokeWidth="2.4" />
            <circle cx="40" cy="29" r="4" stroke="#FFFFFF" strokeWidth="2.4" />
            <path
              d="M15 47C15 38.5 19.5 33 25.5 33C29.5 33 32 35.2 33.5 38.5"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M32 47C32 40.5 35.5 37 40 37C44.5 37 48 40.5 48 47"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M21 43.5C25.5 46.5 31.5 46.5 36 42.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Brand Wordmark */}
        <p className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white animate-[fadeInUp_0.55s_ease-out_0.1s_both]">
          Voi&apos;s Little Corner
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-neutral-400 animate-[fadeInUp_0.55s_ease-out_0.2s_both]">
          by Gia Đình Trang Sỹ · Review Mẹ &amp; Bé
        </p>

        {/* Editorial Progress Line */}
        <div className="mx-auto mt-7 h-[1px] w-44 overflow-hidden bg-neutral-800">
          <div className="h-full w-full origin-left bg-white animate-[splashProgress_0.9s_cubic-bezier(0.22,1,0.36,1)_both]" />
        </div>
      </div>
    </div>
  );
}
