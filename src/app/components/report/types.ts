export type Step = "config" | "data-loaded" | "indicators" | "generating" | "review" | "export";
export type ToneOption = "ejecutivo" | "tecnico" | "mixto";
export type AudienceOption = "presidencia" | "comite" | "directores";
export type VersionType = "corta" | "completa";
export type ContentSource = "ai" | "human" | "base";

export interface ReportSection {
  id: string;
  label: string;
  enabled: boolean;
  required: boolean;
  content: string;
  editedContent: string;
  source: ContentSource;
  approved: boolean;
  dataSource: string;
  coherenceOk: boolean | null;
  coherenceNote?: string;
}

export const TONES: Record<ToneOption, { label: string; desc: string }> = {
  ejecutivo: { label: "Ejecutivo", desc: "Lenguaje directo, orientado a resultados y decisiones. Sin tecnicismos." },
  tecnico: { label: "Técnico", desc: "Detalle operativo de indicadores, causas y métricas. Para equipos PMO." },
  mixto: { label: "Mixto", desc: "Balance entre narrativa ejecutiva y rigor técnico. Recomendado para comités." },
};

export const AUDIENCES: Record<AudienceOption, { label: string; icon: string }> = {
  presidencia: { label: "Presidencia", icon: "🏛️" },
  comite: { label: "Comité Directivo", icon: "👥" },
  directores: { label: "Directores de Proyecto", icon: "📋" },
};
