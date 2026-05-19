export const COLOR = {
  primary: "#008A4E",
  primaryLime: "#81BD01",
  primaryBg: "#E8F5EE",
  primaryBgSoft: "#F0FBF5",
  primaryBorder: "#008A4E30",

  ink: "#2C3E50",
  inkMuted: "#5C6F82",
  border: "#E2E8F0",
  surface: "#F4F6F8",
  surfaceCard: "#fff",
  surfaceSoft: "#F9FBFC",

  info: "#3498DB",
  infoBg: "#EBF5FB",
  warn: "#F39C12",
  warnDark: "#A86A00",
  warnBg: "#FEF3E2",
  warnBgSoft: "#FEF6E7",
  danger: "#E74C3C",
  dangerDark: "#C0392B",
  dangerBg: "#FDEDEC",
  dangerBgSoft: "#FEECEB",
  success: "#1F7A3D",
  successBg: "#EAF7EE",
};

export const FONT_HEAD = "Montserrat, sans-serif";
export const FONT_MONO = "ui-monospace, monospace";

export const SHADOW_CARD = "0 4px 12px rgba(0,0,0,0.04)";
export const SHADOW_CARD_SOFT = "0 2px 6px rgba(0,0,0,0.04)";

export type Severity = "high" | "medium" | "low";

export const SEV: Record<Severity, { bg: string; fg: string; border: string; label: string }> = {
  high:   { bg: COLOR.dangerBgSoft, fg: COLOR.dangerDark, border: COLOR.danger, label: "Alta" },
  medium: { bg: COLOR.warnBgSoft,   fg: COLOR.warnDark,   border: COLOR.warn,   label: "Media" },
  low:    { bg: COLOR.successBg,    fg: COLOR.success,    border: "#27AE60",    label: "Baja" },
};

export function thresholdColor(value: number | null | undefined): string {
  const v = value ?? 0;
  if (v >= 85) return COLOR.primary;
  if (v >= 70) return COLOR.warn;
  return COLOR.danger;
}

export function thresholdBg(value: number | null | undefined): string {
  const v = value ?? 0;
  if (v >= 85) return COLOR.primaryBg;
  if (v >= 70) return COLOR.warnBg;
  return COLOR.dangerBg;
}
