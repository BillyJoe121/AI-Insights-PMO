import test from "node:test";
import assert from "node:assert/strict";
import { buildTemplateCsv, MASTER_FILE_FIELDS } from "./schema.js";
import { parseCsv, rowsToCsv } from "./csv.js";
import { buildIngestionBatch, canProcessLocally, canSendToAi, classifySourceFile, describeBatchStatus } from "./ingestionBatch.js";
import { isExecutiveIncluded, isProjectPublished, normalizeProjects, parseBoolean, parseOptionalNumber } from "./normalize.js";
import { calculatePeriodSnapshot, calculatePortfolioSummaries, calculatePortfolioSummary, compareWithPrevious, calculateYearToDate } from "./consolidation.js";
import { canGenerateReport, validateProjects } from "./validation.js";
import { createInitialStore, importCsvFilesPeriod, importCsvPeriod, loadStore, registerAiIngestionBatch, saveStore, clearStore } from "./repository.js";

const csv = `id,name,portfolio,phase,authorized,published,monitored,manager,budgetCash,budgetTotal,budgetPlanned,budgetExecuted,timeCompliance,costCompliance,milestonesCompliance,health,novedad,risks,actions,nextActivities,deviations,causes,previousHealth
P001,Proyecto Uno,Estrategico,Ejecucion,SI,SI,SI,Ana,1000,2000,1000,900,90,95,88,91,Avance,"Proveedor externo | Ambiente","Accion 1 | Accion 2",Go-live,Ninguna,N/A,88
P002,Proyecto Dos,Empresas,Inicio,SI,NO,SI,Beto,500,700,500,50,N/A,N/A,N/A,N/A,Inicio,N/A,N/A,Talleres,N/A,N/A,
P003,Proyecto Tres,Empresas,Ejecucion,SI,SI,SI,Caro,800,1000,800,920,70,115,65,72,Riesgo,Proveedor,Comite,Pruebas,Sobrecosto,Proveedor,85
`;

test("HU-01 genera una plantilla con todos los campos requeridos", () => {
  const template = buildTemplateCsv();
  const header = template.split("\n")[0].split(",");
  assert.deepEqual(header, MASTER_FILE_FIELDS.map((field) => field.key));
  assert.ok(header.includes("budgetCash"));
  assert.ok(header.includes("budgetTotal"));
  assert.ok(header.includes("published"));
  assert.ok(header.includes("monitored"));
});

test("HU-01 parsea CSV con comillas y listas sin perder columnas", () => {
  const rows = parseCsv(csv);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].risks, "Proveedor externo | Ambiente");
  assert.equal(rows[0].__row, 2);
  const exported = rowsToCsv(["id", "name"], rows);
  assert.match(exported, /P001,Proyecto Uno/);
});

test("HU-01 normaliza proyectos, presupuestos y estados de publicacion", () => {
  const projects = normalizeProjects(parseCsv(csv));
  assert.equal(projects[0].portfolio, "Estratégico");
  assert.equal(projects[0].phase, "Ejecución");
  assert.equal(projects[0].budgetCash, 1000);
  assert.equal(projects[0].budgetTotal, 2000);
  assert.equal(projects[0].published, true);
  assert.equal(projects[1].published, false);
  assert.equal(projects[1].health, null);
  assert.deepEqual(projects[0].actions, ["Accion 1", "Accion 2"]);
});

test("HU-02 consolida proyectos por portafolio y recalcula ante cambios", () => {
  const projects = normalizeProjects(parseCsv(csv));
  const estrategico = calculatePortfolioSummary(projects, "Estratégico");
  const empresas = calculatePortfolioSummary(projects, "Empresas");
  assert.equal(estrategico.totalProjects, 1);
  assert.equal(empresas.totalProjects, 2);
  assert.equal(empresas.publishedProjects, 1);
  assert.equal(empresas.avgHealth, 72);

  const changed = projects.map((project) => project.id === "P002" ? { ...project, portfolio: "Estratégico" } : project);
  assert.equal(calculatePortfolioSummary(changed, "Estratégico").totalProjects, 2);
  assert.equal(calculatePortfolioSummaries(projects).empresas.totalProjects, 2);
  assert.equal(calculatePortfolioSummary([{ ...projects[0], phase: "Descubrimiento" }], "Estratégico").phases.Inicio, 0);
});

test("HU-03 aplica regla de negocio para publicado e incluido ejecutivo", () => {
  assert.equal(isProjectPublished({ authorized: "SI", published: "SI" }), true);
  assert.equal(isProjectPublished({ authorized: "NO", published: "SI" }), false);
  assert.equal(isProjectPublished({ authorized: "SI", status: "Publicado" }), true);
  assert.equal(isExecutiveIncluded({ authorized: true, published: true, monitored: true }), true);
  assert.equal(isExecutiveIncluded({ authorized: true, published: true, monitored: false }), false);
});

test("HU-04 registra snapshot historico y compara contra periodo anterior y anual", () => {
  const projects = normalizeProjects(parseCsv(csv));
  const previous = calculatePeriodSnapshot("Abril 2025", projects.map((project) => ({ ...project, health: project.health === null ? null : project.health - 5 })), "2025-04-30T08:00:00.000Z");
  const current = calculatePeriodSnapshot("Mayo 2025", projects, "2025-05-31T08:00:00.000Z");
  const history = [previous, current];
  const comparison = compareWithPrevious(history, "Mayo 2025");
  assert.equal(comparison.previousPeriod, "Abril 2025");
  assert.ok(comparison.healthDelta > 0);

  const ytd = calculateYearToDate(history, 2025);
  assert.equal(ytd.periods, 2);
  assert.ok(ytd.avgHealth > 0);
});

test("HU-05 valida campos obligatorios y permite N/A metodologico en inicio", () => {
  const projects = normalizeProjects(parseCsv(csv));
  const result = validateProjects(projects);
  assert.equal(result.hasBlockingErrors, false);
  assert.equal(result.summary.info, 4);
  assert.equal(canGenerateReport(result), true);

  const broken = validateProjects([{ ...projects[0], portfolio: "", phase: "" }]);
  assert.equal(broken.hasBlockingErrors, true);
  assert.equal(canGenerateReport(broken), false);
});

test("Normalizacion cubre catalogos desconocidos, fases de cierre y semaforos", () => {
  const rows = parseCsv(`id,name,portfolio,phase,authorized,published,monitored,budgetCash,budgetTotal,budgetPlanned,budgetExecuted,timeCompliance,costCompliance,milestonesCompliance,health
P010,Cierre OK,Otro,Cierre,true,true,true,1,1,1,1,60,69,85,68
P011,Planeacion,Empresas,Planeacion,false,true,true,1,1,1,1,abc,70,80,84`);
  const projects = normalizeProjects(rows);
  assert.equal(projects[0].portfolio, "Otro");
  assert.equal(projects[0].phase, "Cierre");
  assert.equal(projects[0].healthStatus, "rojo");
  assert.equal(projects[1].phase, "Planeación");
  assert.equal(projects[1].published, false);
  assert.equal(projects[1].timeCompliance, null);
  assert.equal(projects[1].healthStatus, "amarillo");
});

test("HU-05 marca N/A invalido como advertencia en proyectos de ejecucion", () => {
  const [project] = normalizeProjects(parseCsv(csv));
  const result = validateProjects([{ ...project, timeCompliance: null }]);
  assert.equal(result.summary.warnings, 1);
  assert.equal(result.hasBlockingErrors, false);
});

test("Repositorio importa periodos CSV, versiona historico y persiste en storage", () => {
  const initial = createInitialStore([], []);
  const imported = importCsvPeriod(initial, "Mayo 2025", csv, "mayo.csv");
  assert.equal(imported.currentPeriod, "Mayo 2025");
  assert.equal(imported.projects.length, 3);
  assert.equal(imported.uploads[0].fileName, "mayo.csv");
  assert.equal(imported.history.some((item) => item.period === "Mayo 2025"), true);

  const storage = makeStorage();
  saveStore(storage, imported);
  assert.equal(loadStore(storage, initial).projects.length, 3);
  clearStore(storage);
  assert.equal(loadStore(storage, initial).projects.length, 0);
});

test("HU-01 clasifica archivos PDF/CSV y marca conversion para formatos de oficina", () => {
  const csvFile = makeFile("datos.csv", "text/csv", 1024);
  const pdfFile = makeFile("reporte.pdf", "application/pdf", 2048);
  const excelFile = makeFile("presupuesto.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 4096);
  const unknownFile = makeFile("imagen.bmp", "image/bmp", 512);

  assert.equal(classifySourceFile(csvFile).supportedForAi, true);
  assert.equal(classifySourceFile(pdfFile).detectedFormat, "pdf");
  assert.equal(classifySourceFile(excelFile).conversionTarget, "csv");
  assert.equal(classifySourceFile(unknownFile).conversionStatus, "unsupported");
});

test("HU-01 cubre ramas de lote vacio, archivo sobredimensionado y conversion requerida", () => {
  const emptyBatch = buildIngestionBatch("Mayo 2025", [], "2025-05-20T12:00:00.000Z");
  assert.equal(emptyBatch.status, "empty");
  assert.equal(canSendToAi(emptyBatch), false);
  assert.equal(describeBatchStatus("estado_nuevo"), "estado_nuevo");

  const hugeCsv = classifySourceFile(makeFile("grande.csv", "text/csv", 21 * 1024 * 1024));
  assert.equal(hugeCsv.overLimit, true);
  assert.equal(hugeCsv.processingStatus, "blocked");

  const conversionBatch = buildIngestionBatch("Mayo 2025", [
    makeFile("presentacion.pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation", 1024),
  ], "2025-05-20T12:00:00.000Z");
  assert.equal(conversionBatch.status, "conversion_required");
  assert.equal(conversionBatch.edgeFunctionPlan.includes("ingestion-convert-file"), true);
  assert.equal(canProcessLocally(conversionBatch), false);
});

test("HU-01 a HU-03 construye lote Edge-ready sin procesar PDF en frontend", () => {
  const batch = buildIngestionBatch("Mayo 2025", [
    makeFile("datos.csv", "text/csv", 1024),
    makeFile("estado.pdf", "application/pdf", 2048),
  ], "2025-05-20T12:00:00.000Z");

  assert.equal(batch.status, "ready_for_ai");
  assert.equal(batch.promptVersion, "pmo-ingestion-v1");
  assert.equal(batch.summary.aiReadyCount, 2);
  assert.equal(canSendToAi(batch), true);
  assert.equal(canProcessLocally(batch), false);
  assert.ok(batch.edgeFunctionPlan.includes("ingestion-process-next-file"));
  assert.equal(describeBatchStatus(batch.status), "Listo para Edge Function");
});

test("HU-01 procesa multiples CSV localmente como fallback estructurado", () => {
  const initial = createInitialStore([], []);
  const imported = importCsvFilesPeriod(initial, "Junio 2025", [
    { fileName: "parte-1.csv", csvText: csv.split("\n").slice(0, 3).join("\n") },
    { fileName: "parte-2.csv", csvText: [csv.split("\n")[0], csv.split("\n")[3]].join("\n") },
  ]);

  assert.equal(imported.projects.length, 3);
  assert.equal(imported.uploads[0].extractionMode, "csv_direct_multi");
  assert.equal(imported.uploads[0].sourceFiles.length, 2);
});

test("Repositorio registra lote IA y conserva snapshots actuales hasta finalizar Edge Function", () => {
  const initial = createInitialStore(normalizeProjects(parseCsv(csv)), []);
  const registered = registerAiIngestionBatch(initial, "Junio 2025", [
    makeFile("reporte.pdf", "application/pdf", 1024),
    makeFile("presupuesto.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 2048),
  ], "2025-05-20T12:00:00.000Z");

  assert.equal(registered.projects.length, initial.projects.length);
  assert.equal(registered.ingestionBatches.length, 1);
  assert.equal(registered.ingestionBatches[0].status, "conversion_required");
  assert.equal(registered.uploads[0].status, "Pendiente IA");
});

test("Repositorio crea tienda inicial con historico seed y se recupera ante storage invalido", () => {
  const seed = normalizeProjects(parseCsv(csv));
  const store = createInitialStore(seed, [{ month: "Abr 2025", totalHealth: 80, estrategicoHealth: 85, empresasHealth: 75 }]);
  assert.equal(store.history.some((item) => item.period === "Abr 2025"), true);
  assert.equal(store.projects.length, 3);

  const invalidStorage = { getItem: () => "{", setItem: () => {}, removeItem: () => {} };
  assert.equal(loadStore(invalidStorage, store), store);
  const malformedStorage = { getItem: () => JSON.stringify({ projects: null, history: null }), setItem: () => {}, removeItem: () => {} };
  assert.equal(loadStore(malformedStorage, store), store);
  assert.equal(loadStore(undefined, store), store);
});

test("CSV soporta comillas escapadas y filas vacias", () => {
  const rows = parseCsv('id,name\nP1,"Nombre ""especial"""\n\nP2,Simple');
  assert.equal(rows.length, 2);
  assert.equal(rows[0].name, 'Nombre "especial"');
});

test("Utilidades basicas interpretan booleanos y numeros con formatos PMO", () => {
  assert.equal(parseBoolean("sí"), true);
  assert.equal(parseBoolean("No"), false);
  assert.equal(parseBoolean("desconocido", true), true);
  assert.equal(parseOptionalNumber("92%"), 92);
  assert.equal(parseOptionalNumber("1.234,5"), 1234.5);
  assert.equal(parseOptionalNumber("N/A"), null);
});

function makeStorage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  };
}

function makeFile(name, type, size) {
  return { name, type, size };
}
