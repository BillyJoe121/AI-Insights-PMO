import { isExecutiveIncluded } from "./normalize.js";

export function calculatePortfolioSummary(projects, portfolio) {
  const filtered = projects.filter((project) => project.portfolio === portfolio);
  const executive = filtered.filter(isExecutiveIncluded);
  const measurable = executive.filter((project) => project.health !== null);
  const phases = { Inicio: 0, Planeación: 0, Ejecución: 0, Cierre: 0 };

  filtered.forEach((project) => {
    if (project.phase in phases) phases[project.phase] += 1;
  });

  return {
    name: portfolio,
    totalProjects: filtered.length,
    publishedProjects: filtered.filter((project) => project.published).length,
    monitoredProjects: filtered.filter((project) => project.monitored).length,
    executiveProjects: executive.length,
    budgetYear: sum(filtered, "budgetCash"),
    budgetTotal: sum(filtered, "budgetTotal"),
    avgTimeCompliance: avg(measurable.map((project) => project.timeCompliance)),
    avgCostCompliance: avg(measurable.map((project) => project.costCompliance)),
    avgMilestonesCompliance: avg(measurable.map((project) => project.milestonesCompliance)),
    avgHealth: avg(measurable.map((project) => project.health)),
    phases,
  };
}

export function calculatePortfolioSummaries(projects) {
  return {
    estratégico: calculatePortfolioSummary(projects, "Estratégico"),
    empresas: calculatePortfolioSummary(projects, "Empresas"),
  };
}

export function calculatePeriodSnapshot(period, projects, uploadedAt = new Date().toISOString()) {
  const ejecutivo = projects.filter(isExecutiveIncluded);
  const medibles = ejecutivo.filter((project) => project.health !== null);
  const estrategico = calculatePortfolioSummary(projects, "Estratégico");
  const empresas = calculatePortfolioSummary(projects, "Empresas");

  return {
    period,
    uploadedAt,
    totalProjects: projects.length,
    authorizedProjects: projects.filter((project) => project.authorized).length,
    publishedProjects: projects.filter((project) => project.published).length,
    monitoredProjects: projects.filter((project) => project.monitored).length,
    executiveProjects: ejecutivo.length,
    budgetCash: sum(projects, "budgetCash"),
    budgetTotal: sum(projects, "budgetTotal"),
    totalHealth: avg(medibles.map((project) => project.health)),
    estrategicoHealth: estrategico.avgHealth,
    empresasHealth: empresas.avgHealth,
    avgTimeCompliance: avg(medibles.map((project) => project.timeCompliance)),
    avgCostCompliance: avg(medibles.map((project) => project.costCompliance)),
    avgMilestonesCompliance: avg(medibles.map((project) => project.milestonesCompliance)),
  };
}

export function compareWithPrevious(history, currentPeriod) {
  const sorted = [...history].sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt));
  const currentIndex = sorted.findIndex((snapshot) => snapshot.period === currentPeriod);
  if (currentIndex <= 0) return null;
  const current = sorted[currentIndex];
  const previous = sorted[currentIndex - 1];
  return {
    previousPeriod: previous.period,
    healthDelta: current.totalHealth - previous.totalHealth,
    timeDelta: current.avgTimeCompliance - previous.avgTimeCompliance,
    costDelta: current.avgCostCompliance - previous.avgCostCompliance,
    milestonesDelta: current.avgMilestonesCompliance - previous.avgMilestonesCompliance,
  };
}

export function calculateYearToDate(history, year) {
  const snapshots = history.filter((snapshot) => snapshot.period.includes(String(year)));
  if (snapshots.length === 0) return null;
  return {
    year,
    periods: snapshots.length,
    avgHealth: avg(snapshots.map((snapshot) => snapshot.totalHealth)),
    avgTimeCompliance: avg(snapshots.map((snapshot) => snapshot.avgTimeCompliance)),
    avgCostCompliance: avg(snapshots.map((snapshot) => snapshot.avgCostCompliance)),
    avgMilestonesCompliance: avg(snapshots.map((snapshot) => snapshot.avgMilestonesCompliance)),
  };
}

function sum(projects, key) {
  return projects.reduce((total, project) => total + Number(project[key] ?? 0), 0);
}

function avg(values) {
  const numeric = values.filter((value) => typeof value === "number" && Number.isFinite(value));
  return numeric.length ? Math.round(numeric.reduce((a, b) => a + b, 0) / numeric.length) : 0;
}
