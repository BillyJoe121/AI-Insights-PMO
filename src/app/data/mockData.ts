export type HealthStatus = "verde" | "amarillo" | "rojo" | "na";
export type ProjectPhase = "Inicio" | "Planeación" | "Ejecución" | "Cierre";
export type Portfolio = "Estratégico" | "Empresas";

export interface Project {
  id: string;
  name: string;
  portfolio: Portfolio;
  phase: ProjectPhase;
  published: boolean;
  manager: string;
  budgetPlanned: number;
  budgetExecuted: number;
  timeCompliance: number | null;
  costCompliance: number | null;
  milestonesCompliance: number | null;
  health: number | null;
  healthStatus: HealthStatus;
  novedad: string;
  risks: string[];
  actions: string[];
  nextActivities: string[];
  deviations: string;
  causes: string;
  previousHealth: number | null;
}

export interface PortfolioSummary {
  name: Portfolio;
  totalProjects: number;
  publishedProjects: number;
  budgetYear: number;
  budgetTotal: number;
  avgTimeCompliance: number;
  avgCostCompliance: number;
  avgMilestonesCompliance: number;
  avgHealth: number;
  phases: Record<ProjectPhase, number>;
}

export interface MonthlySnapshot {
  month: string;
  estrategicoHealth: number;
  empresasHealth: number;
  totalHealth: number;
}

export const projects: Project[] = [
  {
    id: "P001",
    name: "Transformación Digital Core Bancario",
    portfolio: "Estratégico",
    phase: "Ejecución",
    published: true,
    manager: "Carlos Ramírez",
    budgetPlanned: 4800000000,
    budgetExecuted: 4320000000,
    timeCompliance: 88,
    costCompliance: 90,
    milestonesCompliance: 85,
    health: 88,
    healthStatus: "verde",
    novedad: "Se completó migración del 65% de los módulos al nuevo core. Integración con sistema de pagos PSE finalizada exitosamente.",
    risks: ["Dependencia de proveedor TCS para fases restantes", "Riesgo de disponibilidad de ambientes en enero"],
    actions: ["Reunión quincenal con TCS para seguimiento de compromisos", "Reserva de ambientes confirmada para Q1"],
    nextActivities: ["Migración módulo créditos (semana 3)", "UAT fase 4 (semana 4-5)", "Capacitación usuarios finales"],
    deviations: "Retraso de 2 semanas en módulo hipotecario por reproceso de datos",
    causes: "Inconsistencia en datos maestros del sistema legado",
    previousHealth: 85,
  },
  {
    id: "P002",
    name: "Implementación CRM Salesforce",
    portfolio: "Estratégico",
    phase: "Ejecución",
    published: true,
    manager: "Ana Sofía Torres",
    budgetPlanned: 2100000000,
    budgetExecuted: 1890000000,
    timeCompliance: 92,
    costCompliance: 90,
    milestonesCompliance: 94,
    health: 92,
    healthStatus: "verde",
    novedad: "Módulo de gestión de oportunidades puesto en producción. 850 asesores comerciales capacitados.",
    risks: ["Adopción por parte de la fuerza comercial regional"],
    actions: ["Plan de change management en curso con HR", "Embajadores digitales designados por regional"],
    nextActivities: ["Go-live módulo de servicio al cliente", "Integración con contact center"],
    deviations: "Ninguna desviación significativa registrada",
    causes: "N/A",
    previousHealth: 90,
  },
  {
    id: "P003",
    name: "Plataforma de Pagos Digitales",
    portfolio: "Estratégico",
    phase: "Ejecución",
    published: true,
    manager: "Miguel Ángel Herrera",
    budgetPlanned: 3200000000,
    budgetExecuted: 3104000000,
    timeCompliance: 72,
    costCompliance: 97,
    milestonesCompliance: 68,
    health: 78,
    healthStatus: "amarillo",
    novedad: "Retraso en certificación PCI DSS por observaciones del auditor externo. Hito de go-live en riesgo.",
    risks: ["Certificación PCI DSS pendiente de auditoría externa", "Riesgo regulatorio SFC"],
    actions: ["Contratación de firma consultora especializada en PCI", "Mesa de trabajo con SFC programada para el 25 de mayo"],
    nextActivities: ["Entrega de evidencias PCI DSS (semana 2)", "Pruebas de seguridad penetración", "Revisión con equipo legal"],
    deviations: "Retraso de 6 semanas en certificación de seguridad",
    causes: "Observaciones adicionales del auditor sobre tokenización de datos de tarjetas",
    previousHealth: 82,
  },
  {
    id: "P004",
    name: "Data Warehouse Corporativo",
    portfolio: "Estratégico",
    phase: "Planeación",
    published: true,
    manager: "Laura Jiménez",
    budgetPlanned: 1500000000,
    budgetExecuted: 450000000,
    timeCompliance: null,
    costCompliance: null,
    milestonesCompliance: null,
    health: null,
    healthStatus: "na",
    novedad: "Proyecto en fase de planeación. RFP publicado, evaluación de propuestas en curso.",
    risks: ["Disponibilidad de arquitectos de datos para revisión de propuestas"],
    actions: ["Cronograma de evaluación de propuestas definido"],
    nextActivities: ["Evaluación técnica de propuestas (semana 1-2)", "Selección de proveedor (semana 3)", "Kick-off"],
    deviations: "N/A - Proyecto en planeación",
    causes: "N/A",
    previousHealth: null,
  },
  {
    id: "P005",
    name: "Renovación Infraestructura Cloud",
    portfolio: "Estratégico",
    phase: "Ejecución",
    published: true,
    manager: "Andrés Morales",
    budgetPlanned: 2800000000,
    budgetExecuted: 2688000000,
    timeCompliance: 96,
    costCompliance: 96,
    milestonesCompliance: 97,
    health: 96,
    healthStatus: "verde",
    novedad: "Migración del 80% de servidores on-premise a AWS completada. Reducción de costos operativos del 23% proyectada.",
    risks: ["Conectividad entre datacenter legado y cloud durante período de transición"],
    actions: ["Canal dedicado de 10Gbps habilitado como contingencia"],
    nextActivities: ["Migración servidores restantes BPO", "Descomisionamiento servidores legado fase 1"],
    deviations: "Ninguna",
    causes: "N/A",
    previousHealth: 94,
  },
  {
    id: "P006",
    name: "Sistema de Gestión Documental",
    portfolio: "Empresas",
    phase: "Ejecución",
    published: true,
    manager: "Patricia Gómez",
    budgetPlanned: 980000000,
    budgetExecuted: 862400000,
    timeCompliance: 81,
    costCompliance: 88,
    milestonesCompliance: 79,
    health: 83,
    healthStatus: "verde",
    novedad: "Digitalización de 1.2 millones de documentos históricos completada. Módulo de firma digital en producción.",
    risks: ["Capacidad de almacenamiento para documentos de alta resolución"],
    actions: ["Ampliación de cuota de almacenamiento solicitada a proveedor cloud"],
    nextActivities: ["Integración con sistema de créditos", "Capacitación usuarios operativos"],
    deviations: "Retraso menor en integración con sistema hipotecario",
    causes: "Cambios de API en el sistema de hipotecas",
    previousHealth: 80,
  },
  {
    id: "P007",
    name: "Portal Empresas B2B",
    portfolio: "Empresas",
    phase: "Ejecución",
    published: true,
    manager: "Ricardo Vargas",
    budgetPlanned: 1200000000,
    budgetExecuted: 1320000000,
    timeCompliance: 65,
    costCompliance: 110,
    milestonesCompliance: 58,
    health: 74,
    healthStatus: "amarillo",
    novedad: "Sobrecosto del 10% por requerimientos adicionales solicitados por clientes corporativos en UAT. Retraso en entrega de módulo de facturación electrónica.",
    risks: ["Sobrecosto no aprobado en adición presupuestal", "Dependencia de API DIAN para facturación"],
    actions: ["Comité de cambios para aprobación de adición presupuestal convocado", "Mesa técnica con DIAN programada"],
    nextActivities: ["Aprobación adición presupuestal (semana 1)", "Ajustes módulo facturación electrónica", "Pruebas integrales"],
    deviations: "Sobrecosto del 10% y retraso de 4 semanas en módulo de facturación",
    causes: "Requerimientos funcionales adicionales no contemplados en alcance inicial, complejidad API DIAN",
    previousHealth: 79,
  },
  {
    id: "P008",
    name: "App Móvil Empresas Coomeva",
    portfolio: "Empresas",
    phase: "Inicio",
    published: false,
    manager: "Valentina Castro",
    budgetPlanned: 750000000,
    budgetExecuted: 75000000,
    timeCompliance: null,
    costCompliance: null,
    milestonesCompliance: null,
    health: null,
    healthStatus: "na",
    novedad: "Proyecto recién incorporado al portafolio. Equipo de proyecto conformado. Inicio de levantamiento de requerimientos.",
    risks: ["Definición de alcance aún en proceso"],
    actions: ["Talleres de descubrimiento con áreas de negocio programados"],
    nextActivities: ["Talleres de requerimientos (semana 1-3)", "Design thinking con usuarios", "Definición MVP"],
    deviations: "N/A - Proyecto en fase de inicio",
    causes: "N/A",
    previousHealth: null,
  },
  {
    id: "P009",
    name: "Modernización Seguros Digitales",
    portfolio: "Empresas",
    phase: "Ejecución",
    published: true,
    manager: "Fernando López",
    budgetPlanned: 1650000000,
    budgetExecuted: 1287000000,
    timeCompliance: 55,
    costCompliance: 78,
    milestonesCompliance: 52,
    health: 61,
    healthStatus: "rojo",
    novedad: "Proyecto en estado crítico. Proveedor tecnológico con dificultades financieras ha generado retrasos significativos. Hitos de abril y mayo incumplidos.",
    risks: ["Riesgo de continuidad del proveedor principal", "Pérdida de conocimiento clave del equipo proveedor", "Retraso acumulado de 12 semanas"],
    actions: ["Evaluación de proveedor alternativo en curso", "Contrato de escrow de código fuente activado", "Reunión de directivos con proveedor convocada"],
    nextActivities: ["Decisión sobre continuidad del proveedor (semana 1)", "Plan de contingencia con proveedor alternativo", "Revisión de alcance y fechas con sponsor"],
    deviations: "Retraso crítico de 12 semanas. Costos adicionales proyectados por 20%.",
    causes: "Crisis financiera del proveedor tecnológico que ha impactado la disponibilidad del equipo de desarrollo",
    previousHealth: 68,
  },
  {
    id: "P010",
    name: "Automatización Procesos RPA",
    portfolio: "Estratégico",
    phase: "Cierre",
    published: true,
    manager: "Claudia Mendoza",
    budgetPlanned: 890000000,
    budgetExecuted: 845500000,
    timeCompliance: 98,
    costCompliance: 95,
    milestonesCompliance: 100,
    health: 98,
    healthStatus: "verde",
    novedad: "Proyecto en fase de cierre. 47 procesos automatizados. Ahorro de 12.000 horas/hombre al mes logrado.",
    risks: ["Documentación técnica pendiente de revisión final"],
    actions: ["Equipo de QA revisando documentación final"],
    nextActivities: ["Entrega de documentación técnica", "Acta de cierre", "Transferencia a operaciones"],
    deviations: "Ninguna desviación. Proyecto en excelente desempeño.",
    causes: "N/A",
    previousHealth: 97,
  },
];

export const monthlyHistory: MonthlySnapshot[] = [
  { month: "Dic 2024", estrategicoHealth: 83, empresasHealth: 79, totalHealth: 81 },
  { month: "Ene 2025", estrategicoHealth: 85, empresasHealth: 77, totalHealth: 81 },
  { month: "Feb 2025", estrategicoHealth: 86, empresasHealth: 80, totalHealth: 83 },
  { month: "Mar 2025", estrategicoHealth: 87, empresasHealth: 78, totalHealth: 82 },
  { month: "Abr 2025", estrategicoHealth: 88, empresasHealth: 76, totalHealth: 82 },
  { month: "May 2025", estrategicoHealth: 90, empresasHealth: 73, totalHealth: 82 },
];

export function calcPortfolioSummary(portfolio: Portfolio): PortfolioSummary {
  const filtered = projects.filter((p) => p.portfolio === portfolio);
  const published = filtered.filter((p) => p.published);
  const withHealth = published.filter((p) => p.health !== null);

  const phases: Record<ProjectPhase, number> = {
    Inicio: 0,
    Planeación: 0,
    Ejecución: 0,
    Cierre: 0,
  };
  filtered.forEach((p) => phases[p.phase]++);

  const avg = (arr: number[]) => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;

  return {
    name: portfolio,
    totalProjects: filtered.length,
    publishedProjects: published.length,
    budgetYear: filtered.reduce((s, p) => s + p.budgetPlanned, 0),
    budgetTotal: filtered.reduce((s, p) => s + p.budgetPlanned * 1.15, 0),
    avgTimeCompliance: avg(withHealth.map((p) => p.timeCompliance!)),
    avgCostCompliance: avg(withHealth.map((p) => p.costCompliance!)),
    avgMilestonesCompliance: avg(withHealth.map((p) => p.milestonesCompliance!)),
    avgHealth: avg(withHealth.map((p) => p.health!)),
    phases,
  };
}

export function getHealthColor(status: HealthStatus): string {
  switch (status) {
    case "verde": return "#008A4E";
    case "amarillo": return "#F39C12";
    case "rojo": return "#E74C3C";
    case "na": return "#5C6F82";
  }
}

export function getHealthBg(status: HealthStatus): string {
  switch (status) {
    case "verde": return "#E8F5EE";
    case "amarillo": return "#FEF3E2";
    case "rojo": return "#FDEDEC";
    case "na": return "#F4F6F8";
  }
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(0)}M`;
  return `$${value.toLocaleString("es-CO")}`;
}
