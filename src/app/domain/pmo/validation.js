import { PHASES, PORTFOLIOS, REQUIRED_VALIDATION_FIELDS } from "./schema.js";
import { isNaValue } from "./normalize.js";

export function validateProjects(projects) {
  const issues = [];

  projects.forEach((project) => {
    REQUIRED_VALIDATION_FIELDS.forEach((field) => {
      const value = project[field.key];
      const na = value === null || isNaValue(value);
      const missing = value === undefined || value === "";

      if (missing || na) {
        issues.push(buildMissingIssue(project, field, na));
      }
    });

    if (!PORTFOLIOS.includes(project.portfolio)) {
      issues.push(buildIssue(project, "portfolio", "error", `Portafolio no permitido: ${project.portfolio}`));
    }

    if (!PHASES.includes(project.phase)) {
      issues.push(buildIssue(project, "phase", "error", `Fase no permitida: ${project.phase}`));
    }
  });

  return {
    issues,
    hasBlockingErrors: issues.some((issue) => issue.severity === "error"),
    byProject: groupByProject(issues),
    summary: {
      totalProjects: projects.length,
      completeProjects: projects.length - new Set(issues.map((issue) => issue.projectId)).size,
      errors: issues.filter((issue) => issue.severity === "error").length,
      warnings: issues.filter((issue) => issue.severity === "warning").length,
      info: issues.filter((issue) => issue.severity === "info").length,
    },
  };
}

export function canGenerateReport(validationResult) {
  return !validationResult.hasBlockingErrors;
}

function buildMissingIssue(project, field, isNa) {
  const naAllowed = field.indicator && ["Inicio", "Planeación"].includes(project.phase);
  if (naAllowed) {
    return buildIssue(project, field.key, "info", `${field.label} en N/A admitido para fase ${project.phase}`);
  }
  return buildIssue(
    project,
    field.key,
    isNa ? "warning" : "error",
    `${field.label} ${isNa ? "reporta N/A y requiere revisión" : "es obligatorio"}`,
  );
}

function buildIssue(project, field, severity, message) {
  return {
    id: `${project.id || project.sourceRow}-${field}-${severity}`,
    projectId: project.id,
    projectName: project.name || `Fila ${project.sourceRow}`,
    sourceRow: project.sourceRow ?? null,
    phase: project.phase,
    field,
    severity,
    message,
  };
}

function groupByProject(issues) {
  return issues.reduce((acc, issue) => {
    if (!acc[issue.projectId]) acc[issue.projectId] = [];
    acc[issue.projectId].push(issue);
    return acc;
  }, {});
}
