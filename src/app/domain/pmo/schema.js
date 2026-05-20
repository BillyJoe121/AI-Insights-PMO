export const PORTFOLIOS = ["Estratégico", "Empresas"];
export const PHASES = ["Inicio", "Planeación", "Ejecución", "Cierre"];

export const MASTER_FILE_FIELDS = [
  { key: "id", label: "ID Proyecto", sample: "P001", required: true },
  { key: "name", label: "Nombre del proyecto", sample: "Transformación Digital", required: true },
  { key: "portfolio", label: "Portafolio", sample: "Estratégico", required: true },
  { key: "phase", label: "Fase", sample: "Ejecución", required: true },
  { key: "authorized", label: "Autorizado", sample: "SI", required: true },
  { key: "published", label: "Publicado", sample: "SI", required: true },
  { key: "monitored", label: "Monitoreado", sample: "SI", required: true },
  { key: "manager", label: "Gerente", sample: "Ana Torres", required: false },
  { key: "budgetCash", label: "Presupuesto en caja", sample: "1800000000", required: true },
  { key: "budgetTotal", label: "Presupuesto total", sample: "2200000000", required: true },
  { key: "budgetPlanned", label: "Presupuesto planeado", sample: "2000000000", required: true },
  { key: "budgetExecuted", label: "Presupuesto ejecutado", sample: "1600000000", required: true },
  { key: "timeCompliance", label: "Cumplimiento tiempo", sample: "92", required: true },
  { key: "costCompliance", label: "Cumplimiento costo", sample: "88", required: true },
  { key: "milestonesCompliance", label: "Cumplimiento hitos", sample: "90", required: true },
  { key: "health", label: "Salud", sample: "90", required: true },
  { key: "novedad", label: "Novedad del periodo", sample: "Módulo en producción", required: false },
  { key: "risks", label: "Riesgos", sample: "Riesgo proveedor | Riesgo ambiente", required: false },
  { key: "actions", label: "Acciones", sample: "Mesa técnica | Plan de mitigación", required: false },
  { key: "nextActivities", label: "Próximas actividades", sample: "UAT | Go-live", required: false },
  { key: "deviations", label: "Desviaciones", sample: "Ninguna", required: false },
  { key: "causes", label: "Causas", sample: "N/A", required: false },
  { key: "previousHealth", label: "Salud mes anterior", sample: "87", required: false },
];

export const REQUIRED_VALIDATION_FIELDS = [
  { key: "timeCompliance", label: "Tiempo", indicator: true },
  { key: "costCompliance", label: "Costo", indicator: true },
  { key: "milestonesCompliance", label: "Hitos", indicator: true },
  { key: "health", label: "Salud", indicator: true },
  { key: "phase", label: "Fase" },
  { key: "portfolio", label: "Portafolio" },
];

export function buildTemplateCsv() {
  const headers = MASTER_FILE_FIELDS.map((field) => field.key);
  const row = MASTER_FILE_FIELDS.map((field) => field.sample);
  return `${headers.join(",")}\n${row.map(escapeCsvCell).join(",")}\n`;
}

function escapeCsvCell(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}
