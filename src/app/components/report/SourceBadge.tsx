import { Cpu, UserCheck, FileText } from "lucide-react";
import { COLOR } from "../../shared/tokens";
import type { ContentSource } from "./types";

const META: Record<ContentSource, { label: string; color: string; bg: string; Icon: typeof Cpu }> = {
  ai:    { label: "IA Generado",    color: COLOR.info,     bg: COLOR.infoBg,    Icon: Cpu },
  human: { label: "Editado Humano", color: COLOR.primary,  bg: COLOR.primaryBg, Icon: UserCheck },
  base:  { label: "Datos Base",     color: COLOR.inkMuted, bg: COLOR.surface,   Icon: FileText },
};

export function SourceBadge({ source }: { source: ContentSource }) {
  const m = META[source];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      fontSize: 10, color: m.color, background: m.bg,
      padding: "2px 8px", borderRadius: 20, fontWeight: 600,
      border: `1px solid ${m.color}30`,
    }}>
      <m.Icon size={9} />
      {m.label}
    </span>
  );
}
