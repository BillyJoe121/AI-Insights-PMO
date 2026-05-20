import type { CSSProperties } from "react";

export const card: CSSProperties = {
  background: "#fff",
  border: "1px solid #E2E8F0",
  borderRadius: 10,
  padding: 20,
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
};

export const h2: CSSProperties = {
  fontFamily: "Montserrat, sans-serif",
  fontWeight: 700,
  fontSize: 14,
  color: "#2C3E50",
  margin: "0 0 12px",
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexWrap: "wrap",
};

export const primaryButton: CSSProperties = {
  background: "#008A4E",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  padding: "8px 18px",
  cursor: "pointer",
  fontSize: 12,
  fontWeight: 600,
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
};

export function secondaryButton(color: string, background: string, border: string): CSSProperties {
  return {
    background,
    color,
    border: `1px solid ${border}`,
    borderRadius: 6,
    padding: "7px 14px",
    cursor: "pointer",
    fontSize: 11,
    fontWeight: 600,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  };
}

export function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function statusTone(status: string) {
  if (status.includes("error") || status.includes("bloque") || status.includes("revision")) {
    return { color: "#A86A00", background: "#FEF6E7", border: "#F1C40F60" };
  }
  if (status.includes("Pendiente") || status.includes("Listo") || status.includes("conversion")) {
    return { color: "#20639B", background: "#EBF5FB", border: "#3498DB50" };
  }
  return { color: "#1F7A3D", background: "#EAF7EE", border: "#008A4E40" };
}
