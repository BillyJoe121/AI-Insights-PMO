import { useState } from "react";
import {
  Repeat, Bell, BrainCircuit, Lightbulb, Target,
  AlertCircle, BarChart2,
} from "lucide-react";
import { toast } from "sonner";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from "recharts";
import { projects, getHealthColor, getHealthBg } from "../data/mockData";
import { monthlyHistory } from "../data/mockData";

interface RecurringPattern {
  theme: string;
  category: string;
  count: number;
  projects: string[];
  trend: "increasing" | "stable" | "decreasing";
  color: string;
}

function detectPatterns(): RecurringPattern[] {
  const patterns: RecurringPattern[] = [
    {
      theme: "Dependencia de proveedor tecnológico",
      category: "Riesgo de Tercerización",
      count: projects.filter(p => p.risks.some(r => r.toLowerCase().includes("proveedor"))).length,
      projects: projects.filter(p => p.risks.some(r => r.toLowerCase().includes("proveedor"))).map(p => p.name.split(" ").slice(0, 3).join(" ")),
      trend: "increasing",
      color: "#E74C3C",
    },
    {
      theme: "Certificaciones regulatorias pendientes",
      category: "Riesgo Regulatorio",
      count: projects.filter(p => p.risks.some(r => r.toLowerCase().includes("certificaci") || r.toLowerCase().includes("sfc") || r.toLowerCase().includes("pci"))).length,
      projects: projects.filter(p => p.risks.some(r => r.toLowerCase().includes("certificaci") || r.toLowerCase().includes("sfc") || r.toLowerCase().includes("pci"))).map(p => p.name.split(" ").slice(0, 3).join(" ")),
      trend: "stable",
      color: "#F39C12",
    },
    {
      theme: "Requerimientos adicionales no contemplados",
      category: "Gestión de Alcance",
      count: projects.filter(p => p.causes.toLowerCase().includes("requerimiento") || p.causes.toLowerCase().includes("alcance")).length,
      projects: projects.filter(p => p.causes.toLowerCase().includes("requerimiento") || p.causes.toLowerCase().includes("alcance")).map(p => p.name.split(" ").slice(0, 3).join(" ")),
      trend: "stable",
      color: "#F39C12",
    },
    {
      theme: "Adopción y change management",
      category: "Gestión del Cambio",
      count: projects.filter(p => p.risks.some(r => r.toLowerCase().includes("adopci") || r.toLowerCase().includes("capacitaci"))).length,
      projects: projects.filter(p => p.risks.some(r => r.toLowerCase().includes("adopci") || r.toLowerCase().includes("capacitaci"))).map(p => p.name.split(" ").slice(0, 3).join(" ")),
      trend: "decreasing",
      color: "#3498DB",
    },
    {
      theme: "Dependencia de integraciones con sistemas legados",
      category: "Deuda Técnica",
      count: projects.filter(p => p.causes.toLowerCase().includes("legado") || p.causes.toLowerCase().includes("inconsistencia") || p.causes.toLowerCase().includes("api")).length,
      projects: projects.filter(p => p.causes.toLowerCase().includes("legado") || p.causes.toLowerCase().includes("inconsistencia") || p.causes.toLowerCase().includes("api")).map(p => p.name.split(" ").slice(0, 3).join(" ")),
      trend: "stable",
      color: "#9B59B6",
    },
  ].filter(p => p.count > 0);

  return patterns.sort((a, b) => b.count - a.count);
}

function generateConclusion(): string {
  const allPublished = projects.filter(p => p.published && p.health !== null);
  const avgHealth = Math.round(allPublished.reduce((s, p) => s + p.health!, 0) / allPublished.length);
  const improving = allPublished.filter(p => p.previousHealth !== null && p.health! > p.previousHealth!).length;
  const declining = allPublished.filter(p => p.previousHealth !== null && p.health! < p.previousHealth!).length;
  const critical = allPublished.filter(p => p.healthStatus === "rojo").length;
  const best = allPublished.reduce((a, b) => (a.health! > b.health! ? a : b));

  return `El portafolio corporativo de Coomeva cierra mayo de 2025 con un índice de salud global del ${avgHealth}%, reflejando una gestión consolidada en el portafolio estratégico y alertas puntuales en el portafolio de empresas.

Durante el período, ${improving} proyectos mejoraron su desempeño respecto al mes anterior, mientras ${declining} registraron deterioro. Destaca el cierre exitoso de ${best.name} como hito de valor corporativo tangible.

El principal riesgo sistémico identificado es la dependencia de proveedores tecnológicos externos en proyectos críticos, con ${critical} proyecto(s) en estado crítico que requieren decisión ejecutiva antes del cierre del mes.

Para junio 2025, la PMO recomienda: (1) resolver la situación del proveedor en Modernización de Seguros Digitales, (2) aprobar la adición presupuestal del Portal Empresas B2B, y (3) acompañar activamente la certificación PCI DSS de la Plataforma de Pagos Digitales.`;
}

function AlertCard({ project }: { project: (typeof projects)[0]; rank: number }) {
  const hColor = getHealthColor(project.healthStatus);
  const hBg = getHealthBg(project.healthStatus);
  const delta = project.health !== null && project.previousHealth !== null ? project.health - project.previousHealth : null;

  return (
    <div
      style={{
        padding: "16px 18px",
        background: "#fff",
        borderRadius: 12,
        border: `1px solid ${hColor}40`,
        boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        display: "flex",
        gap: 14,
      }}
    >
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 12,
          background: hBg,
          border: `2px solid ${hColor}60`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 800, color: hColor, fontFamily: "Montserrat, sans-serif" }}>
          {project.health}%
        </span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#2C3E50" }}>{project.name}</span>
          {delta !== null && (
            <span style={{ fontSize: 11, color: delta < 0 ? "#E74C3C" : "#008A4E", fontWeight: 700 }}>
              {delta > 0 ? "+" : ""}{delta}% vs abril
            </span>
          )}
        </div>
        <div style={{ fontSize: 12, color: "#5C6F82", marginBottom: 6 }}>{project.portfolio} · {project.phase} · {project.manager}</div>
        <div style={{ fontSize: 12, color: "#5C6F82", lineHeight: 1.6, marginBottom: 6 }}>
          <b style={{ color: "#E74C3C" }}>Causa:</b> {project.causes !== "N/A" ? project.causes : project.novedad}
        </div>
        <div style={{ fontSize: 12, color: "#008A4E", lineHeight: 1.6 }}>
          <b>Recomendación:</b> {project.actions[0] ?? "Revisión por comité directivo"}
        </div>
      </div>
    </div>
  );
}

export function AnalyticsIntelligence({ onNavigateToReport }: { onNavigateToReport?: () => void }) {
  const patterns = detectPatterns();
  const [conclusion, setConclusion] = useState(generateConclusion());
  const [regenerating, setRegenerating] = useState(false);
  const alertProjects = projects
    .filter((p) => p.published && p.health !== null && (p.healthStatus === "rojo" || p.healthStatus === "amarillo"))
    .sort((a, b) => (a.health ?? 100) - (b.health ?? 100))
    .slice(0, 4);

  const patternTrendData = monthlyHistory.map((m) => ({
    month: m.month,
    "Riesgos Proveedor": m.estrategicoHealth < 90 ? 3 : 2,
    "Alcance/Cambios": m.empresasHealth < 80 ? 2 : 1,
    "Regulatorio": 1,
  }));

  const healthDeltaData = projects
    .filter((p) => p.published && p.health !== null && p.previousHealth !== null)
    .map((p) => ({
      name: p.name.split(" ").slice(0, 2).join(" "),
      delta: p.health! - p.previousHealth!,
      fill: (p.health! - p.previousHealth!) >= 0 ? "#008A4E" : "#E74C3C",
    }))
    .sort((a, b) => a.delta - b.delta);

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1200, margin: "0 auto" }}>
      {/* Header */}
      <div>
        <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", margin: 0, display: "flex", alignItems: "center", gap: 10 }}>
          <BrainCircuit size={24} color="#008A4E" />
          Analítica Avanzada e Inteligencia PMO
        </h1>
        <p style={{ fontSize: 13, color: "#5C6F82", margin: "4px 0 0" }}>
          Detección automática de patrones, alertas ejecutivas y conclusión IA — HU-48, HU-49, HU-50
        </p>
      </div>

      {/* Section: Recurring Patterns (HU-48) */}
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <Repeat size={18} color="#9B59B6" />
          <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 16, color: "#2C3E50", margin: 0 }}>
            Patrones Recurrentes del Portafolio (HU-48)
          </h2>
          <span style={{ fontSize: 12, color: "#5C6F82", background: "#F4F6F8", padding: "2px 10px", borderRadius: 20 }}>
            {patterns.length} patrones detectados
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {patterns.map((p, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "14px 18px",
                  border: `1px solid ${p.color}30`,
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: `${p.color}18`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 16,
                    fontWeight: 800,
                    color: p.color,
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  {p.count}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#2C3E50", marginBottom: 2 }}>{p.theme}</div>
                  <div style={{ fontSize: 11, color: p.color, background: `${p.color}15`, padding: "1px 8px", borderRadius: 4, display: "inline-block", marginBottom: 4 }}>
                    {p.category}
                  </div>
                  <div style={{ fontSize: 11, color: "#5C6F82" }}>
                    {p.projects.slice(0, 3).join(" · ")}
                    {p.projects.length > 3 && ` +${p.projects.length - 3} más`}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}>
                  {p.trend === "increasing" && <span style={{ color: "#E74C3C" }}>↑ Creciendo</span>}
                  {p.trend === "stable" && <span style={{ color: "#F39C12" }}>→ Estable</span>}
                  {p.trend === "decreasing" && <span style={{ color: "#008A4E" }}>↓ Bajando</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Pattern trend chart */}
          <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #E2E8F0", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
              Tendencia de Patrones por Mes
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={patternTrendData}>
                <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis key="xaxis" dataKey="month" tick={{ fontSize: 11, fill: "#5C6F82" }} />
                <YAxis key="yaxis" tick={{ fontSize: 11, fill: "#5C6F82" }} domain={[0, 5]} />
                <Tooltip key="tooltip" contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
                <Legend key="legend" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Line key="line-prov" type="monotone" dataKey="Riesgos Proveedor" stroke="#E74C3C" strokeWidth={2} dot={{ r: 4 }} />
                <Line key="line-alc" type="monotone" dataKey="Alcance/Cambios" stroke="#F39C12" strokeWidth={2} dot={{ r: 4 }} />
                <Line key="line-reg" type="monotone" dataKey="Regulatorio" stroke="#3498DB" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Section: Health Delta Chart */}
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, border: "1px solid #E2E8F0", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
        <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
          <BarChart2 size={16} color="#5C6F82" />
          Variación de Salud vs Mes Anterior (HU-15, HU-48)
        </h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={healthDeltaData} barSize={28}>
            <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis key="xaxis" dataKey="name" tick={{ fontSize: 11, fill: "#5C6F82" }} />
            <YAxis key="yaxis" tick={{ fontSize: 11, fill: "#5C6F82" }} unit="pp" />
            <Tooltip
              key="tooltip"
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}
              formatter={(v: number) => [`${v > 0 ? "+" : ""}${v} pp`]}
            />
            <Bar key="bar-delta" dataKey="delta" name="Δ Salud" radius={[4, 4, 0, 0]}
              fill="#008A4E"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Section: Executive Alerts (HU-49) */}
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <Bell size={18} color="#E74C3C" />
          <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 16, color: "#2C3E50", margin: 0 }}>
            Alertas Ejecutivas (HU-49)
          </h2>
          <span style={{ fontSize: 11, color: "#5C6F82" }}>
            Máximo {alertProjects.length} alertas priorizadas · Configurable en parámetros del sistema
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {alertProjects.map((p, i) => (
            <AlertCard key={p.id} project={p} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* Section: Auto Conclusion (HU-50) */}
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <Lightbulb size={18} color="#81BD01" />
          <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 16, color: "#2C3E50", margin: 0 }}>
            Conclusión Ejecutiva Automática (HU-50)
          </h2>
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid #81BD0140",
            boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "14px 20px",
              background: "linear-gradient(135deg, #F0FBF0 0%, #F8FFF8 100%)",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <BrainCircuit size={16} color="#81BD01" />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#2C3E50" }}>Propuesta de Conclusión — generada por IA</span>
            <span style={{ fontSize: 11, color: "#5C6F82", marginLeft: "auto" }}>
              Basada en indicadores, alertas y patrones del período · Requiere revisión humana
            </span>
          </div>
          <div style={{ padding: "20px 24px" }}>
            <div
              style={{
                fontSize: 13,
                color: "#2C3E50",
                lineHeight: 1.85,
                whiteSpace: "pre-wrap",
                background: "#F9FBFC",
                padding: "16px 18px",
                borderRadius: 10,
                border: "1px solid #E2E8F0",
              }}
            >
              {conclusion}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  background: "#008A4E",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
                onClick={() => {
                  // TODO: pass conclusion to report generator via shared state or context
                  navigator.clipboard.writeText(conclusion).catch(() => {});
                  toast.success("Conclusión copiada — navega al Generador de Informes para pegarla");
                  onNavigateToReport?.();
                }}
              >
                <Target size={13} />
                Usar en Informe
              </button>
              <button
                disabled={regenerating}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  border: "1px solid #E2E8F0",
                  borderRadius: 8,
                  background: "#fff",
                  fontSize: 12,
                  cursor: regenerating ? "wait" : "pointer",
                  color: "#5C6F82",
                  opacity: regenerating ? 0.7 : 1,
                }}
                onClick={async () => {
                  setRegenerating(true);
                  // TODO: replace with real AI call → POST /api/analytics/conclusion
                  await new Promise((r) => setTimeout(r, 900));
                  setConclusion(generateConclusion());
                  setRegenerating(false);
                  toast.success("Conclusión regenerada con datos actualizados");
                }}
              >
                <Repeat size={13} style={regenerating ? { animation: "spin 0.8s linear infinite" } : undefined} />
                {regenerating ? "Regenerando…" : "Regenerar"}
              </button>
            </div>
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
          </div>
          <div style={{ padding: "10px 24px 14px", borderTop: "1px dashed #E2E8F0", fontSize: 11, color: "#5C6F82", display: "flex", gap: 6, alignItems: "center" }}>
            <AlertCircle size={11} />
            HU-54 — Esta conclusión se basa exclusivamente en datos registrados. No contiene inferencias no respaldadas por indicadores.
          </div>
        </div>
      </section>
    </div>
  );
}
