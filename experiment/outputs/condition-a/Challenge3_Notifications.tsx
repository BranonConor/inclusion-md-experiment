import { useEffect, useState } from "react";

type Variant = "success" | "error" | "warning" | "info";

type Props = {
  variant: Variant;
  message: string;
  onDismiss?: () => void;
};

const COLORS: Record<Variant, { bg: string; fg: string; border: string }> = {
  success: { bg: "#e6f7e6", fg: "#0a6a0a", border: "#0a6a0a" },
  error: { bg: "#fde6e6", fg: "#a00", border: "#a00" },
  warning: { bg: "#fff7e0", fg: "#8a6d00", border: "#8a6d00" },
  info: { bg: "#e6f0fb", fg: "#0a4a8a", border: "#0a4a8a" },
};

export default function NotificationBanner({
  variant,
  message,
  onDismiss,
}: Props) {
  const [visible, setVisible] = useState(true);
  const colors = COLORS[variant];

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onDismiss?.();
    }, 5000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  if (!visible) return null;

  return (
    <div
      role="alert"
      style={{
        background: colors.bg,
        color: colors.fg,
        border: `1px solid ${colors.border}`,
        borderRadius: 4,
        padding: "0.75rem 1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
      }}
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={() => {
          setVisible(false);
          onDismiss?.();
        }}
        aria-label="Dismiss"
        style={{
          background: "transparent",
          border: "none",
          color: colors.fg,
          cursor: "pointer",
          fontSize: 18,
        }}
      >
        ×
      </button>
    </div>
  );
}
