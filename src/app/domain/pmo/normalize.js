import { PHASES, PORTFOLIOS } from "./schema.js";

const TRUE_VALUES = new Set(["si", "sí", "s", "yes", "y", "true", "1", "publicado", "autorizado", "monitoreado"]);
const FALSE_VALUES = new Set(["no", "n", "false", "0", "pendiente", "preparacion", "preparación"]);
const NA_VALUES = new Set(["", "na", "n/a", "no aplica", "null", "-"]);

export function normalizeProjects(rows) {
  return rows.map((row) => normalizeProject(row));
}

export function normalizeProject(row) {
  const phase = normalizePhase(row.phase);
  const portfolio = normalizePortfolio(row.portfolio);
  const timeCompliance = parseOptionalNumber(row.timeCompliance);
  const costCompliance = parseOptionalNumber(row.costCompliance);
  const milestonesCompliance = parseOptionalNumber(row.milestonesCompliance);
  const health = parseOptionalNumber(row.health);

  return {
    id: cleanText(row.id),
    name: cleanText(row.name),
    portfolio,
    phase,
    authorized: parseBoolean(row.authorized, true),
    published: isProjectPublished(row),
    monitored: parseBoolean(row.monitored, true),
    manager: cleanText(row.manager) || "Sin responsable",
    budgetCash: parseRequiredNumber(row.budgetCash ?? row.budgetPlanned),
    budgetTotal: parseRequiredNumber(row.budgetTotal ?? row.budgetPlanned),
    budgetPlanned: parseRequiredNumber(row.budgetPlanned ?? row.budgetCash),
    budgetExecuted: parseRequiredNumber(row.budgetExecuted),
    timeCompliance,
    costCompliance,
    milestonesCompliance,
    health,
    healthStatus: healthToStatus(health),
    novedad: cleanText(row.novedad),
    risks: splitList(row.risks),
    actions: splitList(row.actions),
    nextActivities: splitList(row.nextActivities),
    deviations: cleanText(row.deviations) || "N/A",
    causes: cleanText(row.causes) || "N/A",
    previousHealth: parseOptionalNumber(row.previousHealth),
    sourceRow: row.__row ?? null,
  };
}

export function isProjectPublished(rowOrProject) {
  const authorized = parseBoolean(rowOrProject.authorized, true);
  const explicitPublished = parseBoolean(rowOrProject.published, false);
  const status = cleanText(rowOrProject.status).toLowerCase();
  return authorized && (explicitPublished || status.includes("public"));
}

export function isExecutiveIncluded(project) {
  return Boolean(project.authorized && project.published && project.monitored);
}

export function parseBoolean(value, fallback = false) {
  if (typeof value === "boolean") return value;
  const normalized = cleanText(value).toLowerCase();
  if (TRUE_VALUES.has(normalized)) return true;
  if (FALSE_VALUES.has(normalized)) return false;
  return fallback;
}

export function parseOptionalNumber(value) {
  const text = cleanText(value).toLowerCase();
  if (NA_VALUES.has(text)) return null;
  const parsed = Number(text.replaceAll(".", "").replace(",", ".").replace("%", ""));
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseRequiredNumber(value) {
  return parseOptionalNumber(value) ?? 0;
}

export function isNaValue(value) {
  return NA_VALUES.has(cleanText(value).toLowerCase());
}

export function cleanText(value) {
  return String(value ?? "").trim();
}

export function splitList(value) {
  const text = cleanText(value);
  if (!text || isNaValue(text)) return [];
  return text.split("|").map((item) => item.trim()).filter(Boolean);
}

function normalizePortfolio(value) {
  const text = removeAccents(cleanText(value)).toLowerCase();
  if (text.includes("empresa")) return "Empresas";
  if (text.includes("estrateg")) return "Estratégico";
  return normalizeCatalog(value, PORTFOLIOS);
}

function normalizePhase(value) {
  const text = removeAccents(cleanText(value)).toLowerCase();
  if (text.includes("inicio")) return "Inicio";
  if (text.includes("planeaci")) return "Planeación";
  if (text.includes("ejecuci")) return "Ejecución";
  if (text.includes("cierre")) return "Cierre";
  return normalizeCatalog(value, PHASES);
}

function normalizeCatalog(value, options) {
  const normalized = removeAccents(cleanText(value)).toLowerCase();
  const match = options.find((option) => removeAccents(option).toLowerCase() === normalized);
  return match ?? cleanText(value);
}

function removeAccents(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function healthToStatus(value) {
  if (value === null) return "na";
  if (value >= 85) return "verde";
  if (value >= 70) return "amarillo";
  return "rojo";
}
