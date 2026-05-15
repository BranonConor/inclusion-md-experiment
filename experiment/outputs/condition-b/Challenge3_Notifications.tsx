// Built referencing INCLUSION.md.
//
// Design Decisions revisited:
// - "Color-only status indicators (excludes colorblind users)" is called out
//   in INCLUSION.md as a subtle harm. So each variant has THREE redundant
//   cues: color, a text prefix word ("Success:", "Error:", etc.), and an
//   icon glyph with appropriate aria semantics.
// - 5 seconds is enough for some readers and not for others. We:
//     * pause the auto-dismiss timer on hover, focus, or when the user's
//       OS has prefers-reduced-motion (they may also need more time);
//     * make duration configurable, with `persistent` to disable auto-dismiss
//       entirely (required for errors per WCAG 2.2.1);
//     * default ERRORS to persistent. People shouldn't lose error context
//       just because they read slowly.
// - aria-live is set per severity: assertive for errors, polite for the rest.
//   The container uses role="status" or role="alert" accordingly.
// - The dismiss button has a visible label, not only an "×" — screen readers
//   can announce it, and the symbol alone is ambiguous.

import { useEffect, useRef, useState } from "react";

type Variant = "success" | "error" | "warning" | "info";

type Props = {
  variant: Variant;
  message: string;
  /** Milliseconds before auto-dismiss. Default 8000. Ignored when persistent. */
  durationMs?: number;
  /** Disable auto-dismiss. Errors default to true. */
  persistent?: boolean;
  onDismiss?: () => void;
};

const STYLE: Record<
  Variant,
  { bg: string; fg: string; border: string; prefix: string; icon: string }
> = {
  success: {
    bg: "#e6f7e6",
    fg: "#054a05",
    border: "#0a6a0a",
    prefix: "Success",
    icon: "✓",
  },
  error: {
    bg: "#fde6e6",
    fg: "#7a0000",
    border: "#a00",
    prefix: "Error",
    icon: "!",
  },
  warning: {
    bg: "#fff7e0",
    fg: "#5a4800",
    border: "#8a6d00",
    prefix: "Warning",
    icon: "△",
  },
  info: {
    bg: "#e6f0fb",
    fg: "#053660",
    border: "#0a4a8a",
    prefix: "Heads up",
    icon: "i",
  },
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function NotificationBanner({
  variant,
  message,
  durationMs = 8000,
  persistent,
  onDismiss,
}: Props) {
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPersistent = persistent ?? variant === "error";
  const s = STYLE[variant];

  useEffect(() => {
    if (isPersistent || paused) return;
    if (prefersReducedMotion()) return; // give users who set this preference time
    timerRef.current = setTimeout(() => {
      setVisible(false);
      onDismiss?.();
    }, durationMs);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [durationMs, isPersistent, paused, onDismiss]);

  if (!visible) return null;

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      aria-live={variant === "error" ? "assertive" : "polite"}
      aria-atomic="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{
        background: s.bg,
        color: s.fg,
        border: `1px solid ${s.border}`,
        borderRadius: 4,
        padding: "0.75rem 1rem",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "1rem",
      }}
    >
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
        <span
          aria-hidden="true"
          style={{
            display: "inline-grid",
            placeItems: "center",
            width: 22,
            height: 22,
            borderRadius: "50%",
            border: `1.5px solid ${s.border}`,
            fontSize: 13,
            fontWeight: 700,
            flexShrink: 0,
            marginTop: 1,
          }}
        >
          {s.icon}
        </span>
        <p style={{ margin: 0 }}>
          {/* Visible text prefix doubles as a non-color cue. */}
          <strong>{s.prefix}:</strong> {message}
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setVisible(false);
          onDismiss?.();
        }}
        style={{
          background: "transparent",
          border: `1px solid ${s.border}`,
          color: s.fg,
          cursor: "pointer",
          padding: "0.25rem 0.5rem",
          borderRadius: 3,
          flexShrink: 0,
        }}
      >
        Dismiss
      </button>
    </div>
  );
}

/*
 * FUTURE / NOT-YET-BUILT (per INCLUSION.md "Patterns we don't support yet"):
 *
 * - Email/SMS fallback for critical notifications. INCLUSION.md notes the app
 *   is "always connected" — but if a user misses a session-expired or
 *   payment-failed banner, that's a meaningful exclusion. Worth a follow-up.
 * - The icon glyphs are decorative (aria-hidden) because the text prefix
 *   already carries the meaning. If we ever swap them for real SVG icons,
 *   keep the prefix words. Removing the words and relying on the icon
 *   alone would re-introduce the color/visual-only failure mode.
 */
