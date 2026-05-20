import { calculatePeriodSnapshot } from "./consolidation.js";
import { buildIngestionBatch } from "./ingestionBatch.js";
import { normalizeProjects } from "./normalize.js";
import { parseCsv } from "./csv.js";
import { validateProjects } from "./validation.js";

const STORAGE_KEY = "pmo.periodStore.v1";

export function createInitialStore(seedProjects, seedHistory = []) {
  const normalized = normalizeProjects(seedProjects);
  const currentPeriod = "Mayo 2025";
  const snapshot = calculatePeriodSnapshot(currentPeriod, normalized, "2025-05-31T08:14:00.000Z");
  const history = mergeHistory(
    seedHistory.map((item) => ({
      period: item.month ?? item.period,
      uploadedAt: historyDate(item.month ?? item.period),
      totalProjects: normalized.length,
      publishedProjects: normalized.filter((project) => project.published).length,
      monitoredProjects: normalized.filter((project) => project.monitored).length,
      executiveProjects: normalized.filter((project) => project.published && project.monitored).length,
      budgetCash: normalized.reduce((sum, project) => sum + project.budgetCash, 0),
      budgetTotal: normalized.reduce((sum, project) => sum + project.budgetTotal, 0),
      totalHealth: item.totalHealth,
      estrategicoHealth: item.estrategicoHealth,
      empresasHealth: item.empresasHealth,
      avgTimeCompliance: snapshot.avgTimeCompliance,
      avgCostCompliance: snapshot.avgCostCompliance,
      avgMilestonesCompliance: snapshot.avgMilestonesCompliance,
    })),
    snapshot,
  );

  return {
    currentPeriod,
    projects: normalized,
    history,
    uploads: [
      {
        id: "seed-mayo-2025",
        period: currentPeriod,
        projects: normalized.length,
        uploadedAt: snapshot.uploadedAt,
        by: "Datos demo PMO",
        status: "Publicado",
        validation: validateProjects(normalized).summary,
      },
    ],
    validation: validateProjects(normalized),
    ingestionBatches: [],
  };
}

export function importCsvPeriod(currentStore, period, csvText, fileName = "periodo.csv") {
  return importCsvFilesPeriod(currentStore, period, [{ fileName, csvText }]);
}

export function importCsvFilesPeriod(currentStore, period, csvFiles) {
  const rows = csvFiles.flatMap((file) => (
    parseCsv(file.csvText).map((row) => ({ ...row, __sourceFile: file.fileName }))
  ));
  const projects = normalizeProjects(rows);
  const validation = validateProjects(projects);
  const uploadedAt = new Date().toISOString();
  const snapshot = calculatePeriodSnapshot(period, projects, uploadedAt);
  const fileName = csvFiles.length === 1 ? csvFiles[0].fileName : `${csvFiles.length} archivos CSV`;
  const sourceFiles = csvFiles.map((file) => ({
    fileName: file.fileName,
    format: "csv",
    rows: parseCsv(file.csvText).length,
  }));
  const upload = {
    id: `${period}-${uploadedAt}`,
    period,
    fileName,
    projects: projects.length,
    uploadedAt,
    by: "Analista PMO",
    status: validation.hasBlockingErrors ? "Con errores" : "Procesado",
    validation: validation.summary,
    extractionMode: csvFiles.length === 1 ? "csv_direct" : "csv_direct_multi",
    sourceFiles,
  };

  return {
    ...currentStore,
    currentPeriod: period,
    projects,
    validation,
    history: mergeHistory(currentStore.history, snapshot),
    uploads: [upload, ...currentStore.uploads.filter((item) => item.period !== period)],
  };
}

export function registerAiIngestionBatch(currentStore, period, files, uploadedAt = new Date().toISOString()) {
  const batch = buildIngestionBatch(period, files, uploadedAt);
  const upload = {
    id: batch.id,
    period,
    fileName: `${batch.summary.fileCount} archivos`,
    projects: currentStore.projects.length,
    uploadedAt,
    by: "Analista PMO",
    status: batch.status === "needs_review" ? "Requiere revision" : "Pendiente IA",
    validation: currentStore.validation.summary,
    extractionMode: batch.processingMode,
    batchId: batch.id,
    sourceFiles: batch.sourceFiles,
  };

  return {
    ...currentStore,
    currentPeriod: period,
    ingestionBatches: [batch, ...(currentStore.ingestionBatches ?? [])],
    uploads: [upload, ...currentStore.uploads],
  };
}

export function loadStore(storage, fallbackStore) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return fallbackStore;
    return reviveStore(JSON.parse(raw), fallbackStore);
  } catch {
    return fallbackStore;
  }
}

export function saveStore(storage, store) {
  storage?.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function clearStore(storage) {
  storage?.removeItem(STORAGE_KEY);
}

function reviveStore(value, fallbackStore) {
  if (!value || !Array.isArray(value.projects) || !Array.isArray(value.history)) {
    return fallbackStore;
  }
  const validation = validateProjects(value.projects);
  return { ...fallbackStore, ...value, validation, ingestionBatches: value.ingestionBatches ?? [] };
}

function mergeHistory(history, snapshot) {
  return [
    ...history.filter((item) => item.period !== snapshot.period),
    snapshot,
  ].sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt));
}

function historyDate(period) {
  const monthMap = {
    "Dic": "2024-12-31",
    "Ene": "2025-01-31",
    "Feb": "2025-02-28",
    "Mar": "2025-03-31",
    "Abr": "2025-04-30",
    "May": "2025-05-31",
  };
  const [month, year] = String(period).split(" ");
  return `${monthMap[month] ?? `${year}-01-01`}T08:00:00.000Z`;
}
