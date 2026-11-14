import { useId, useState } from "react";
import { cn } from "@/lib/utils";

// One loop of the animation in index.css; keep the two in step
const CYCLE_MS = 3000;

const SIZES = {
  sm: { className: "size-8", px: 32 },
  md: { className: "size-12", px: 48 },
  lg: { className: "size-16", px: 64 },
  xl: { className: "size-24", px: 96 },
};
// The full-page loader is a little larger on wider screens
const PAGE_SIZE = { className: "size-16 sm:size-20", px: 64 };

/*
 * index.html shows this same animation as a boot splash until React's first
 * render replaces #root. A full-page loader rendered at that moment carries
 * on from the splash's current frame, so the swap is invisible. 0 means start
 * fresh: no splash (it is gone after the first render) or no animation
 * running (reduced motion).
 */
function bootSplashPhase() {
  if (typeof document === "undefined") return 0;
  const art = document.getElementById("camp-boot-loader")?.querySelector(".camp-loader__art");
  const time = art?.getAnimations?.()[0]?.currentTime;
  return typeof time === "number" && time > 0 ? -(time % CYCLE_MS) : 0;
}

/**
 * The CAMP loading animation: the C draws itself around three task columns,
 * then a check, in a seamless loop (see index.css). Pure CSS: no timers, and
 * nothing re-renders while it runs.
 *
 * - `variant`: "inline" (default) sits in a card or panel; "page" fills the
 *   screen for app-level waits and continues the boot splash's animation.
 * - `size`: "sm" (32px), "md" (48px, default), "lg" (64px), "xl" (96px), or
 *   a number of pixels. The page variant defaults to 64px, 80px from sm up.
 * - `text`: an optional line under the mark; it is also what screen readers
 *   hear. Without it, `label` (default "Loading") is read but not shown.
 */
export function CampLoader({ variant = "inline", size, text, label = "Loading", className }) {
  const page = variant === "page";
  const preset = typeof size === "number" ? { px: size } : (SIZES[size] ?? (page ? PAGE_SIZE : SIZES.md));
  // Unique per instance, so several loaders on one page never share a gradient
  const gradientId = `camp-loader-c${useId().replace(/[^\w-]/g, "")}`;
  // Read once, on the first render
  const [phase] = useState(() => (page ? bootSplashPhase() : 0));

  const mark = (
    <svg
      viewBox="0 0 200 200"
      width={preset.px}
      height={preset.px}
      aria-hidden="true"
      focusable="false"
      className={cn("block shrink-0", preset.className)}
      style={phase ? { "--camp-loader-phase": `${phase}ms` } : undefined}
    >
      <defs>
        <linearGradient id={gradientId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#BAE6FD" />
          <stop offset="70%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" rx="36" fill="#0A162B" />
      <g className="camp-loader__art">
        <path
          className="camp-loader__c"
          d="M 148 58 A 62 62 0 1 0 148 142"
          pathLength="100"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="14"
          strokeLinecap="round"
        />
        <g className="camp-loader__col camp-loader__col--1">
          <rect x="53" y="66" width="22" height="68" rx="6" fill="#3B82F6" />
          <rect x="57" y="74" width="14" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />
          <rect x="57" y="86" width="14" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />
          <rect x="57" y="98" width="10" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />
        </g>
        <g className="camp-loader__col camp-loader__col--2">
          <rect x="85" y="66" width="22" height="68" rx="6" fill="#F59E0B" />
          <rect x="89" y="74" width="14" height="6" rx="3" fill="#FFFFFF" opacity="0.6" />
          <rect x="89" y="86" width="10" height="6" rx="3" fill="#FFFFFF" opacity="0.6" />
        </g>
        <g className="camp-loader__col camp-loader__col--3">
          <rect x="117" y="66" width="22" height="68" rx="6" fill="#10B981" />
          <rect x="121" y="74" width="14" height="6" rx="3" fill="#FFFFFF" opacity="0.6" />
          <path
            className="camp-loader__check"
            d="M 122 106 L 126 110 L 135 99"
            pathLength="100"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );

  const caption = text && (
    <p
      className={cn(
        "camp-loader__text text-sm text-muted-foreground",
        // below the mark without moving it, so the mark stays exactly centred
        page && "absolute top-full left-1/2 mt-4 w-max max-w-[80vw] -translate-x-1/2 text-center",
      )}
    >
      {text}
    </p>
  );

  return (
    <div
      role="status"
      className={cn(page ? "grid min-h-dvh place-items-center" : "inline-flex flex-col items-center gap-3", className)}
    >
      {page ? (
        <div className="relative">
          {mark}
          {caption}
        </div>
      ) : (
        <>
          {mark}
          {caption}
        </>
      )}
      {!text && <span className="sr-only">{label}</span>}
    </div>
  );
}
