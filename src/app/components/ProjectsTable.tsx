import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Eye } from "lucide-react";
import {
  formatCurrency,
  type Project, type Portfolio, type ProjectPhase, type HealthStatus,
} from "../data/mockData";
import { usePmoStore } from "../domain/pmo/store";
import { COLOR, FONT_HEAD, SHADOW_CARD } from "../shared/tokens";
import { Avatar, HealthDot, ProgressBar, PortfolioTag, EmptyState } from "../shared/ui";
import { ProjectsFilterBar } from "./projects/ProjectsFilterBar";
import { ProjectDetailModal } from "./projects/ProjectDetailModal";

type SortField = "health" | "name" | null;

function applyFilters(
  list: Project[],
  search: string,
  portfolio: Portfolio | "Todos",
  phase: ProjectPhase | "Todas",
  health: HealthStatus | "Todos",
) {
  const q = search.toLowerCase();
  return list.filter((p) => {
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.manager.toLowerCase().includes(q);
    const matchPortfolio = portfolio === "Todos" || p.portfolio === portfolio;
    const matchPhase = phase === "Todas" || p.phase === phase;
    const matchHealth = health === "Todos" || p.healthStatus === health;
    return matchSearch && matchPortfolio && matchPhase && matchHealth;
  });
}

function applySort(list: Project[], field: SortField, dir: "asc" | "desc") {
  if (!field) return list;
  return [...list].sort((a, b) => {
    if (field === "health") {
      const va = a.health ?? -1, vb = b.health ?? -1;
      return dir === "asc" ? va - vb : vb - va;
    }
    return dir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
  });
}

const COLUMNS: Array<{ label: string; sortField?: Exclude<SortField, null>; width?: number; flex?: boolean }> = [
  { label: "ID", width: 60 },
  { label: "Proyecto", sortField: "name", flex: true },
  { label: "Portafolio", width: 120 },
  { label: "Fase", width: 100 },
  { label: "Gerente", width: 140 },
  { label: "Tiempo", width: 120 },
  { label: "Costo", width: 120 },
  { label: "Hitos", width: 120 },
  { label: "Salud", sortField: "health", width: 100 },
  { label: "", width: 40 },
];

export function ProjectsTable() {
  const store = usePmoStore();
  const projects = store.projects as Project[];
  const [search, setSearch] = useState("");
  const [portfolioFilter, setPortfolioFilter] = useState<Portfolio | "Todos">("Todos");
  const [phaseFilter, setPhaseFilter] = useState<ProjectPhase | "Todas">("Todas");
  const [healthFilter, setHealthFilter] = useState<HealthStatus | "Todos">("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const filtered = useMemo(
    () => applySort(applyFilters(projects, search, portfolioFilter, phaseFilter, healthFilter), sortField, sortDir),
    [search, portfolioFilter, phaseFilter, healthFilter, sortField, sortDir],
  );

  const toggleSort = (field: Exclude<SortField, null>) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const sortIcon = (field: Exclude<SortField, null>) =>
    sortField !== field
      ? <ChevronDown size={12} color={COLOR.inkMuted} />
      : sortDir === "asc"
        ? <ChevronUp size={12} color={COLOR.primary} />
        : <ChevronDown size={12} color={COLOR.primary} />;

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20, maxWidth: 1400, margin: "0 auto" }}>
      <div>
        <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, color: COLOR.ink, margin: 0 }}>
          Proyectos del Portafolio
        </h1>
        <p style={{ fontSize: 13, color: COLOR.inkMuted, margin: "4px 0 0" }}>
          {projects.filter((p: any) => p.authorized).length} proyectos autorizados · {projects.filter((p) => p.published).length} publicados · {store.currentPeriod}
        </p>
      </div>

      <ProjectsFilterBar
        search={search} onSearch={setSearch}
        portfolioFilter={portfolioFilter} onPortfolioChange={setPortfolioFilter}
        phaseFilter={phaseFilter} onPhaseChange={setPhaseFilter}
        healthFilter={healthFilter} onHealthChange={setHealthFilter}
        resultsCount={filtered.length}
      />

      <div style={{
        background: "#fff", borderRadius: 12, border: `1px solid ${COLOR.border}`,
        boxShadow: SHADOW_CARD, overflow: "hidden",
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLOR.surface, borderBottom: `1px solid ${COLOR.border}` }}>
              {COLUMNS.map((col, i) => (
                <th
                  key={i}
                  onClick={col.sortField ? () => toggleSort(col.sortField!) : undefined}
                  style={{
                    padding: "12px 14px", textAlign: "left", fontSize: 11,
                    fontWeight: 600, color: COLOR.inkMuted, textTransform: "uppercase",
                    letterSpacing: "0.05em", width: col.width,
                    cursor: col.sortField ? "pointer" : "default",
                    userSelect: "none", whiteSpace: "nowrap",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    {col.label}
                    {col.sortField && sortIcon(col.sortField)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((project, idx) => (
              <tr
                key={project.id}
                style={{
                  borderBottom: idx < filtered.length - 1 ? `1px solid ${COLOR.border}` : "none",
                  transition: "background 0.1s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = COLOR.surfaceSoft)}
                onMouseLeave={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = "transparent")}
              >
                <td style={{ padding: "12px 14px", fontSize: 11, color: COLOR.inkMuted, fontWeight: 500 }}>{project.id}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLOR.ink, marginBottom: 2 }}>{project.name}</div>
                  <div style={{ fontSize: 11, color: COLOR.inkMuted }}>
                    {formatCurrency(project.budgetExecuted)} / {formatCurrency(project.budgetPlanned)}
                  </div>
                </td>
                <td style={{ padding: "12px 14px" }}><PortfolioTag portfolio={project.portfolio} /></td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ fontSize: 12, color: COLOR.inkMuted }}>{project.phase}</span>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Avatar name={project.manager} />
                    <span style={{ fontSize: 12, color: COLOR.inkMuted }}>
                      {project.manager.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px" }}><ProgressBar value={project.timeCompliance} /></td>
                <td style={{ padding: "12px 14px" }}><ProgressBar value={project.costCompliance} /></td>
                <td style={{ padding: "12px 14px" }}><ProgressBar value={project.milestonesCompliance} /></td>
                <td style={{ padding: "12px 14px" }}><HealthDot status={project.healthStatus} /></td>
                <td style={{ padding: "12px 14px" }}>
                  <button
                    onClick={() => setSelectedProject(project)}
                    style={{
                      background: "transparent", border: "none", cursor: "pointer",
                      color: COLOR.inkMuted, display: "flex", alignItems: "center", padding: 4, borderRadius: 4,
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = COLOR.primary)}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = COLOR.inkMuted)}
                  >
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <EmptyState>No se encontraron proyectos con los filtros aplicados.</EmptyState>
        )}
      </div>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
