import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { usePmoStore } from "../../domain/pmo/store";
import { card, h2, HuTag, Pill, SEV } from "./qualityStyles";

type AnomalyStatus = "pending" | "resolved" | "ignored" | "review";

export function AnomaliesTab({ onPendingChange }: { onPendingChange: (value: number) => void }) {
  const { projects } = usePmoStore();
  const initial = useMemo(() => detectAnomalies(projects), [projects]);
  const [items, setItems] = useState(initial);
  const pending = items.filter((item) => item.status === "pending");
  const closed = items.filter((item) => item.status !== "pending");

  const setStatus = (id: string, status: AnomalyStatus) => {
    setItems((prev) => {
      const next = prev.map((item) => item.id === id ? { ...item, status } : item);
      onPendingChange(next.filter((item) => item.status === "pending").length);
      return next;
    });
  };

  return (
    <div style={card}>
      <h3 style={h2}><ShieldAlert size={14} color="#008A4E" /> Detección Automática de Anomalías <HuTag code="HU-06" /></h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 16px" }}>
        Reglas locales detectan sobrecostos, deterioros e inconsistencias entre salud y dimensiones para revisión humana.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <Pill tone="high">{pending.filter((item) => item.sev === "high").length} Alta</Pill>
        <Pill tone="medium">{pending.filter((item) => item.sev === "medium").length} Media</Pill>
        <Pill tone="low">{pending.filter((item) => item.sev === "low").length} Baja</Pill>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#5C6F82", fontWeight: 600 }}>
          {pending.length} pendientes · {closed.length} cerradas
        </span>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {pending.map((item) => (
          <div key={item.id} style={{
            border: `1px solid ${SEV[item.sev].border}40`, background: `${SEV[item.sev].bg}55`,
            borderRadius: 8, padding: 12, display: "flex", gap: 12, alignItems: "flex-start",
          }}>
            <AlertTriangle size={16} color={SEV[item.sev].fg} style={{ marginTop: 2, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: "#2C3E50" }}>{item.type} · {item.project}</div>
                <Pill tone={item.sev}>{SEV[item.sev].label}</Pill>
              </div>
              <div style={{ fontSize: 12, color: "#5C6F82" }}>{item.detail}</div>
              <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                <Action onClick={() => setStatus(item.id, "resolved")} primary><CheckCircle2 size={12} /> Resolver</Action>
                <Action onClick={() => setStatus(item.id, "ignored")}><XCircle size={12} /> Ignorar</Action>
                <Action onClick={() => setStatus(item.id, "review")}>Marcar revisión humana</Action>
              </div>
            </div>
          </div>
        ))}
        {pending.length === 0 && (
          <div style={{ padding: 16, textAlign: "center", color: "#1F7A3D", fontWeight: 600, background: "#EAF7EE", borderRadius: 8 }}>
            Todas las anomalías están resueltas o ignoradas.
          </div>
        )}
      </div>
    </div>
  );
}

function detectAnomalies(projects: any[]) {
  return projects.flatMap((project) => {
    const items = [];
    if (project.budgetPlanned > 0 && project.budgetExecuted / project.budgetPlanned > 1.05) {
      items.push(build(project, "Sobrecosto inusual", "high", `Ejecutado al ${Math.round((project.budgetExecuted / project.budgetPlanned) * 100)}% del presupuesto planeado.`));
    }
    if (project.health !== null && project.previousHealth !== null && project.previousHealth - project.health >= 10) {
      items.push(build(project, "Deterioro mensual", "medium", `La salud cayó ${project.previousHealth - project.health} puntos frente al mes anterior.`));
    }
    const dimensions = [project.timeCompliance, project.costCompliance, project.milestonesCompliance].filter((value) => value !== null);
    const avg = dimensions.length ? Math.round(dimensions.reduce((a, b) => a + b, 0) / dimensions.length) : null;
    if (avg !== null && project.health !== null && Math.abs(project.health - avg) > 12) {
      items.push(build(project, "Salud inconsistente", "low", `Salud ${project.health}% vs promedio dimensional ${avg}%.`));
    }
    return items;
  });
}

function build(project: any, type: string, sev: keyof typeof SEV, detail: string) {
  return { id: `${project.id}-${type}`, project: `${project.id} — ${project.name}`, type, detail, sev, status: "pending" as AnomalyStatus };
}

function Action({ children, onClick, primary = false }: { children: React.ReactNode; onClick: () => void; primary?: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontSize: 11, fontWeight: 600, borderRadius: 6, padding: "4px 12px", cursor: "pointer",
        display: "inline-flex", alignItems: "center", gap: 4,
        background: primary ? "#008A4E" : "#fff",
        color: primary ? "#fff" : "#5C6F82",
        border: primary ? "none" : "1px solid #E2E8F0",
      }}
    >
      {children}
    </button>
  );
}
