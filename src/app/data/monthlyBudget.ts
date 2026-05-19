export interface MonthlyBudgetData {
  month: string;
  estrategicoPlanned: number;
  estrategicoExecuted: number;
  empresasPlanned: number;
  empresasExecuted: number;
}

export const monthlyBudgetHistory: MonthlyBudgetData[] = [
  { month: "Dic 24", estrategicoPlanned: 1200, estrategicoExecuted: 1080, empresasPlanned: 520, empresasExecuted: 468 },
  { month: "Ene 25", estrategicoPlanned: 1350, estrategicoExecuted: 1215, empresasPlanned: 580, empresasExecuted: 507 },
  { month: "Feb 25", estrategicoPlanned: 1480, estrategicoExecuted: 1406, empresasPlanned: 620, empresasExecuted: 527 },
  { month: "Mar 25", estrategicoPlanned: 1600, estrategicoExecuted: 1520, empresasPlanned: 680, empresasExecuted: 571 },
  { month: "Abr 25", estrategicoPlanned: 1720, estrategicoExecuted: 1651, empresasPlanned: 730, empresasExecuted: 620 },
  { month: "May 25", estrategicoPlanned: 1850, estrategicoExecuted: 1795, empresasPlanned: 780, empresasExecuted: 663 },
];

export interface ReportVersion {
  id: string;
  period: string;
  createdAt: string;
  approvedAt: string | null;
  approvedBy: string | null;
  status: "draft" | "review" | "approved" | "published";
  sections: number;
  health: number;
  notes: string;
}

export const reportVersionHistory: ReportVersion[] = [
  {
    id: "RPT-2025-05",
    period: "Mayo 2025",
    createdAt: "2025-05-15 09:00",
    approvedAt: null,
    approvedBy: null,
    status: "review",
    sections: 10,
    health: 82,
    notes: "En revisión — pendiente aprobación Jefe PMO.",
  },
  {
    id: "RPT-2025-04",
    period: "Abril 2025",
    createdAt: "2025-04-14 08:30",
    approvedAt: "2025-04-16 14:20",
    approvedBy: "Jefe PMO",
    status: "published",
    sections: 10,
    health: 82,
    notes: "Aprobado y socializado con comité directivo.",
  },
  {
    id: "RPT-2025-03",
    period: "Marzo 2025",
    createdAt: "2025-03-13 09:15",
    approvedAt: "2025-03-15 11:00",
    approvedBy: "Jefe PMO",
    status: "published",
    sections: 9,
    health: 83,
    notes: "Aprobado. Se incorporaron observaciones del comité de febrero.",
  },
  {
    id: "RPT-2025-02",
    period: "Febrero 2025",
    createdAt: "2025-02-12 08:00",
    approvedAt: "2025-02-14 15:30",
    approvedBy: "Jefe PMO",
    status: "published",
    sections: 9,
    health: 81,
    notes: "Aprobado sin observaciones.",
  },
  {
    id: "RPT-2025-01",
    period: "Enero 2025",
    createdAt: "2025-01-13 09:00",
    approvedAt: "2025-01-15 10:45",
    approvedBy: "Jefe PMO",
    status: "published",
    sections: 8,
    health: 81,
    notes: "Primera versión del año. Ajuste de metodología de ponderación.",
  },
];

export interface CommitteeObservation {
  id: string;
  reportId: string;
  section: string;
  author: string;
  role: string;
  observation: string;
  date: string;
  status: "pending" | "incorporated" | "dismissed";
  aiSuggestion?: string;
}

export const committeeObservations: CommitteeObservation[] = [
  {
    id: "OBS-001",
    reportId: "RPT-2025-04",
    section: "Análisis Portafolio Empresas",
    author: "Presidente",
    role: "Presidencia",
    observation: "Solicita mayor detalle sobre las causas del deterioro en el portafolio de empresas. El porcentaje de salud baja sin suficiente explicación ejecutiva.",
    date: "2025-04-17 10:30",
    status: "incorporated",
    aiSuggestion: "Ampliar párrafo de causas con análisis de proveedor y dependencia tecnológica.",
  },
  {
    id: "OBS-002",
    reportId: "RPT-2025-04",
    section: "Riesgos y Novedades",
    author: "Director de Tecnología",
    role: "Dirección TI",
    observation: "Se debe mencionar explícitamente el riesgo de continuidad del proveedor de Seguros Digitales en la sección de riesgos críticos, no solo en el análisis del proyecto.",
    date: "2025-04-17 11:15",
    status: "incorporated",
    aiSuggestion: "Elevar riesgo de proveedor al bloque de riesgos críticos del resumen ejecutivo.",
  },
  {
    id: "OBS-003",
    reportId: "RPT-2025-03",
    section: "Conclusión Ejecutiva",
    author: "Director Financiero",
    role: "Dirección Financiera",
    observation: "La conclusión no menciona el impacto presupuestal acumulado de los proyectos con sobrecosto. Solicita incluir cifra consolidada.",
    date: "2025-03-16 09:00",
    status: "incorporated",
    aiSuggestion: "Incluir cifra de variación presupuestal acumulada en conclusión.",
  },
  {
    id: "OBS-004",
    reportId: "RPT-2025-05",
    section: "Análisis Portafolio Estratégico",
    author: "Jefe PMO",
    role: "PMO",
    observation: "Revisar coherencia entre el porcentaje de hitos y el avance narrativo del proyecto de Core Bancario.",
    date: "2025-05-16 14:00",
    status: "pending",
    aiSuggestion: "Verificar que el texto narrativo refleje el 85% de cumplimiento de hitos reportado.",
  },
];
