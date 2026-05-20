import type React from "react";

export const SEV = {
  high: { bg: "#FEECEB", fg: "#C0392B", border: "#E74C3C", label: "Alta" },
  medium: { bg: "#FEF6E7", fg: "#A86A00", border: "#F1C40F", label: "Media" },
  low: { bg: "#EAF7EE", fg: "#1F7A3D", border: "#27AE60", label: "Baja" },
};

export const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #E2E8F0",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
};

export const h2: React.CSSProperties = {
  fontFamily: "Montserrat, sans-serif",
  fontWeight: 700,
  fontSize: 14,
  color: "#2C3E50",
  margin: "0 0 12px",
  display: "flex",
  alignItems: "center",
  gap: 8,
};

export function HuTag({ code }: { code: string }) {
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, color: "#008A4E", background: "#E8F5EE",
      border: "1px solid #008A4E30", borderRadius: 4, padding: "1px 6px",
    }}>{code}</span>
  );
}

export function Pill({ tone, children }: { tone: keyof typeof SEV; children: React.ReactNode }) {
  const s = SEV[tone];
  return (
    <span style={{
      background: s.bg, color: s.fg, border: `1px solid ${s.border}40`,
      padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700,
    }}>{children}</span>
  );
}
