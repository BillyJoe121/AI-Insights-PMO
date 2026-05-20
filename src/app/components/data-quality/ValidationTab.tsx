import { AlertTriangle, CheckCircle2, FileWarning, Info } from "lucide-react";
import { usePmoStore } from "../../domain/pmo/store";
import { card, h2, HuTag } from "./qualityStyles";

const severityTheme: Record<string, { bg: string; color: string; label: string }> = {
  error: { bg: "#FEECEB", color: "#C0392B", label: "Error" },
  warning: { bg: "#FEF6E7", color: "#A86A00", label: "Advertencia" },
  info: { bg: "#EAF7EE", color: "#1F7A3D", label: "Info" },
};

export function ValidationTab() {
  const store = usePmoStore();
  const { validation } = store;
  const issueMap = validation.byProject;

  return (
    <div style={card}>
      <h3 style={h2}><FileWarning size={14} color="#008A4E" /> Validación de Consistencia <HuTag code="HU-05" /></h3>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <MetricCard color="#1F7A3D" bg="#EAF7EE" value={validation.summary.completeProjects} label="Proyectos completos" />
        <MetricCard color="#C0392B" bg="#FEECEB" value={validation.summary.errors} label="Errores bloqueantes" />
        <MetricCard color="#A86A00" bg="#FEF6E7" value={validation.summary.warnings} label="Advertencias / N/A" />
        <MetricCard color="#008A4E" bg="#E8F5EE" value={validation.summary.totalProjects} label="Total proyectos" />
      </div>

      {validation.hasBlockingErrors && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8, padding: "10px 12px",
          marginBottom: 14, borderRadius: 8, background: "#FEECEB",
          color: "#C0392B", fontSize: 12, fontWeight: 700,
        }}>
          <AlertTriangle size={15} /> La generación del informe queda bloqueada hasta resolver errores obligatorios.
        </div>
      )}

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ background: "#F4F6F8", textAlign: "left", color: "#5C6F82" }}>
            <th style={{ padding: 10 }}>Proyecto</th>
            <th style={{ padding: 10 }}>Fase</th>
            <th style={{ padding: 10 }}>Campos faltantes / N/A</th>
            <th style={{ padding: 10 }}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {store.projects.map((project: any) => {
            const issues = issueMap[project.id] ?? [];
            return (
              <tr key={project.id} style={{ borderTop: "1px solid #F4F6F8" }}>
                <td style={{ padding: 10, fontWeight: 600, color: "#2C3E50" }}>{project.name}</td>
                <td style={{ padding: 10, color: "#5C6F82" }}>{project.phase}</td>
                <td style={{ padding: 10 }}>
                  {issues.length === 0
                    ? <span style={{ color: "#5C6F82" }}>Sin observaciones</span>
                    : issues.map((issue: any) => <IssueBadge key={issue.id} issue={issue} />)}
                </td>
                <td style={{ padding: 10 }}><ProjectStatus issues={issues} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function MetricCard({ color, bg, value, label }: { color: string; bg: string; value: number; label: string }) {
  return (
    <div style={{ flex: 1, background: bg, padding: 12, borderRadius: 8 }}>
      <div style={{ fontSize: 22, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: 11, color: "#5C6F82" }}>{label}</div>
    </div>
  );
}

function IssueBadge({ issue }: { issue: any }) {
  const theme = severityTheme[issue.severity];
  return (
    <span title={issue.message} style={{
      display: "inline-block", marginRight: 6, marginBottom: 4,
      background: theme.bg, color: theme.color, padding: "2px 7px",
      borderRadius: 4, fontSize: 10, fontWeight: 600,
    }}>
      {issue.field}: {theme.label}
    </span>
  );
}

function ProjectStatus({ issues }: { issues: any[] }) {
  if (issues.some((issue) => issue.severity === "error")) {
    return <Status color="#C0392B" icon={<AlertTriangle size={13} />}>Revisar</Status>;
  }
  if (issues.some((issue) => issue.severity === "warning")) {
    return <Status color="#A86A00" icon={<AlertTriangle size={13} />}>Advertencia</Status>;
  }
  if (issues.some((issue) => issue.severity === "info")) {
    return <Status color="#1F7A3D" icon={<Info size={13} />}>N/A admitido</Status>;
  }
  return <Status color="#1F7A3D" icon={<CheckCircle2 size={13} />}>OK</Status>;
}

function Status({ color, icon, children }: { color: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color, fontWeight: 600 }}>
      {icon} {children}
    </span>
  );
}
