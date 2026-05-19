import type { ProjectPhase } from "../../data/mockData";

export interface PhaseTheme {
  headline: string;
  focus: string;
  color: string;
  bg: string;
}

export const PHASE_NARRATIVE: Record<ProjectPhase, PhaseTheme> = {
  Inicio: {
    headline: "Alistamiento y Arranque",
    focus: "El proyecto se encuentra en etapa de conformación del equipo, definición del alcance inicial y actividades de kick-off institucional.",
    color: "#3498DB",
    bg: "#EBF5FB",
  },
  Planeación: {
    headline: "Estructuración y Definición",
    focus: "El proyecto está en proceso de estructuración, incluyendo elaboración del plan de trabajo, definición de requerimientos (RFP/RFI), selección de proveedores o diseño de arquitectura.",
    color: "#F39C12",
    bg: "#FEF9E7",
  },
  Ejecución: {
    headline: "Construcción y Entrega",
    focus: "El proyecto está en fase activa de desarrollo y entrega de entregables, con pruebas en curso, integraciones y despliegues parciales hacia producción.",
    color: "#008A4E",
    bg: "#E8F5EE",
  },
  Cierre: {
    headline: "Cierre Formal y Transferencia",
    focus: "El proyecto está en proceso de cierre oficial, consolidando resultados, entregando documentación técnica y realizando la transferencia formal a operaciones.",
    color: "#81BD01",
    bg: "#F0FBF0",
  },
};

const VALUE_KEYWORDS = [
  "producción", "operación", "liberado", "completad", "entregad", "migración", "puesto en", "go-live",
  "automatizad", "reducción", "ahorro", "capacitad", "aprobad", "firmado", "publicado",
];

export function isValueDeliverable(text: string): boolean {
  return VALUE_KEYWORDS.some((kw) => text.toLowerCase().includes(kw));
}

export function buildPhaseNarrative(name: string, phase: ProjectPhase, novedad: string): string {
  if (phase === "Inicio")
    return `El proyecto ${name} inició actividades de conformación del equipo y levantamiento de requerimientos. ${novedad}`;
  if (phase === "Planeación")
    return `El proyecto ${name} avanza en su estructuración y proceso de selección de proveedor. ${novedad}`;
  if (phase === "Cierre")
    return `El proyecto ${name} se encuentra en etapa de cierre formal, consolidando resultados y preparando transferencia a operaciones. ${novedad}`;
  return `El proyecto ${name} avanza en su fase de ejecución. ${novedad}`;
}
