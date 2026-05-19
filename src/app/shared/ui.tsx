import type { CSSProperties, ReactNode } from "react";
import { COLOR, FONT_HEAD, SHADOW_CARD, SEV, thresholdColor, thresholdBg, type Severity } from "./tokens";
import type { HealthStatus, ProjectPhase } from "../data/mockData";
import { getHealthColor, getHealthBg } from "../data/mockData";
import { Layers } from "lucide-react";

// ---------- Card ----------
interface CardProps {
  children: ReactNode;
  padding?: number | string;
  style?: CSSProperties;
  soft?: boolean;
}
export function Card({ children, padding = 20, style, soft = false }: CardProps) {
  return (
    <div
      style={{
        background: COLOR.surfaceCard,
        borderRadius: 12,
        padding,
        border: `1px solid ${COLOR.border}`,
        boxShadow: soft ? "0 2px 6px rgba(0,0,0,0.04)" : SHADOW_CARD,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ---------- Section Title ----------
interface SectionTitleProps {
  children: ReactNode;
  size?: number;
  icon?: ReactNode;
  as?: "h1" | "h2" | "h3";
  style?: CSSProperties;
}
export function SectionTitle({ children, size = 14, icon, as = "h3", style }: SectionTitleProps) {
  const Tag = as as keyof JSX.IntrinsicElements;
  return (
    <Tag
      style={{
        fontFamily: FONT_HEAD,
        fontWeight: 700,
        fontSize: size,
        color: COLOR.ink,
        margin: "0 0 12px",
        display: icon ? "flex" : undefined,
        alignItems: icon ? "center" : undefined,
        gap: icon ? 8 : undefined,
        ...style,
      }}
    >
      {icon}
      {children}
    </Tag>
  );
}

// ---------- HU Tag ----------
export function HuTag({ code }: { code: string }) {
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, color: COLOR.primary, background: COLOR.primaryBg,
      border: `1px solid ${COLOR.primaryBorder}`, borderRadius: 4, padding: "1px 6px",
    }}>{code}</span>
  );
}

// ---------- Severity Pill ----------
export function Pill({ tone, children }: { tone: Severity; children: ReactNode }) {
  const s = SEV[tone];
  return (
    <span style={{
      background: s.bg, color: s.fg, border: `1px solid ${s.border}40`,
      padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700,
    }}>{children}</span>
  );
}

// ---------- Health Dot ----------
export function HealthDot({ status }: { status: HealthStatus }) {
  const color = getHealthColor(status);
  const bg = getHealthBg(status);
  const label = status === "na" ? "N/A" : status === "verde" ? "Verde" : status === "amarillo" ? "Amarillo" : "Rojo";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "3px 10px", borderRadius: 20, background: bg,
      border: `1px solid ${color}30`, fontSize: 11, fontWeight: 600, color,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, display: "inline-block" }} />
      {label}
    </span>
  );
}

// ---------- Progress Bar ----------
export function ProgressBar({ value }: { value: number | null }) {
  if (value === null) return <span style={{ fontSize: 12, color: COLOR.inkMuted }}>N/A</span>;
  const c = thresholdColor(value);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, borderRadius: 3, background: COLOR.border, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(value, 100)}%`, height: "100%", background: c, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 600, color: c, minWidth: 36 }}>{value}%</span>
    </div>
  );
}

// ---------- Indicator Chip (T/C/H small badge) ----------
export function IndicatorChip({ label, value, title }: { label: string; value: number | null; title?: string }) {
  const c = thresholdColor(value);
  const bg = thresholdBg(value);
  return (
    <div title={title} style={{ textAlign: "center" }}>
      <div style={{
        width: 36, height: 36, borderRadius: 8, background: bg,
        border: `1px solid ${c}40`, display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{value ?? "—"}%</span>
      </div>
      <div style={{ fontSize: 9, color: COLOR.inkMuted, marginTop: 2 }}>{label}</div>
    </div>
  );
}

// ---------- Avatar ----------
export function Avatar({ name, size = 30 }: { name: string; size?: number }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("");
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: COLOR.primaryBg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: Math.round(size * 0.37), fontWeight: 700, color: COLOR.primary, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

// ---------- Portfolio Tag ----------
export function PortfolioTag({ portfolio }: { portfolio: "Estratégico" | "Empresas" }) {
  const isEstr = portfolio === "Estratégico";
  return (
    <span style={{
      fontSize: 11,
      color: isEstr ? COLOR.primary : COLOR.info,
      background: isEstr ? COLOR.primaryBg : COLOR.infoBg,
      padding: "2px 8px", borderRadius: 4, fontWeight: 500,
    }}>
      {portfolio}
    </span>
  );
}

// ---------- Phase Tag ----------
const PHASE_THEME: Record<ProjectPhase, { color: string; bg: string }> = {
  Inicio:     { color: COLOR.info,        bg: COLOR.infoBg },
  Planeación: { color: COLOR.warn,        bg: "#FEF9E7" },
  Ejecución:  { color: COLOR.primary,     bg: COLOR.primaryBg },
  Cierre:     { color: COLOR.primaryLime, bg: "#F0FBF0" },
};
export function PhaseTag({ phase }: { phase: ProjectPhase }) {
  const meta = PHASE_THEME[phase];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 20, background: meta.bg,
      border: `1px solid ${meta.color}40`, fontSize: 11, fontWeight: 600, color: meta.color,
    }}>
      <Layers size={10} />
      {phase}
    </span>
  );
}
export { PHASE_THEME };

// ---------- FilterPill ----------
interface FilterPillProps {
  active: boolean;
  onClick: () => void;
  color?: string;
  bg?: string;
  children: ReactNode;
}
export function FilterPill({ active, onClick, color = COLOR.primary, bg = COLOR.primaryBg, children }: FilterPillProps) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "5px 12px", borderRadius: 20, border: "1px solid",
        borderColor: active ? color : COLOR.border,
        background: active ? bg : "transparent",
        color: active ? color : COLOR.inkMuted,
        fontSize: 12, fontWeight: active ? 600 : 400, cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

// ---------- Empty State (table) ----------
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 0", color: COLOR.inkMuted, fontSize: 14 }}>
      {children}
    </div>
  );
}
