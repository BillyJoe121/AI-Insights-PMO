import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ComposedChart, Line, Legend, PieChart, Pie, Cell,
} from "recharts";
import { DollarSign, TrendingUp, Percent, Layers } from "lucide-react";
import { projects, calcPortfolioSummary, formatCurrency } from "../data/mockData";
import { monthlyBudgetHistory } from "../data/monthlyBudget";
import { downloadBlob, generateCsvFromRows } from "../shared/download";
import { toast } from "sonner";

function StatCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: "18px 22px",
        border: "1px solid #E2E8F0",
        boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        flex: 1,
      }}
    >
      <div style={{ fontSize: 12, color: "#5C6F82", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "Montserrat, sans-serif" }}>{value}</div>
      <div style={{ fontSize: 11, color: "#5C6F82", marginTop: 4 }}>{sub}</div>
    </div>
  );
}

type ChartFilter = "Acumulado" | "Estratégico" | "Empresas";

export function BudgetCharts() {
  const [chartFilter, setChartFilter] = useState<ChartFilter>("Acumulado");
  const estrategico = calcPortfolioSummary("Estratégico");
  const empresas = calcPortfolioSummary("Empresas");
  const totalPlanned = projects.reduce((s, p) => s + p.budgetPlanned, 0);
  const totalExecuted = projects.reduce((s, p) => s + p.budgetExecuted, 0);
  const execPct = Math.round((totalExecuted / totalPlanned) * 100);

  // Budget by portfolio bar
  const portfolioData = [
    {
      name: "Estratégico",
      planeado: Math.round(estrategico.budgetYear / 1_000_000),
      ejecutado: Math.round(projects.filter(p => p.portfolio === "Estratégico").reduce((s, p) => s + p.budgetExecuted, 0) / 1_000_000),
    },
    {
      name: "Empresas",
      planeado: Math.round(empresas.budgetYear / 1_000_000),
      ejecutado: Math.round(projects.filter(p => p.portfolio === "Empresas").reduce((s, p) => s + p.budgetExecuted, 0) / 1_000_000),
    },
  ];

  // Monthly series with execution percentage — filtered by chartFilter
  const allMonthlyData = monthlyBudgetHistory.map((m) => ({
    month: m.month,
    "Estratégico Plan": m.estrategicoPlanned,
    "Estratégico Ejec": m.estrategicoExecuted,
    "Empresas Plan": m.empresasPlanned,
    "Empresas Ejec": m.empresasExecuted,
    "% Ejec Global": Math.round(((m.estrategicoExecuted + m.empresasExecuted) / (m.estrategicoPlanned + m.empresasPlanned)) * 100),
  }));
  const monthlyData = chartFilter === "Estratégico"
    ? allMonthlyData.map((m) => ({ month: m.month, "Plan": m["Estratégico Plan"], "Ejecutado": m["Estratégico Ejec"], "% Ejec Global": m["% Ejec Global"] }))
    : chartFilter === "Empresas"
    ? allMonthlyData.map((m) => ({ month: m.month, "Plan": m["Empresas Plan"], "Ejecutado": m["Empresas Ejec"], "% Ejec Global": m["% Ejec Global"] }))
    : allMonthlyData;

  // Project budget table data
  const projectBudgetData = projects
    .filter((p) => p.published)
    .sort((a, b) => b.budgetPlanned - a.budgetPlanned)
    .map((p) => ({
      name: p.name.split(" ").slice(0, 3).join(" "),
      full: p.name,
      planeado: Math.round(p.budgetPlanned / 1_000_000),
      ejecutado: Math.round(p.budgetExecuted / 1_000_000),
      pct: Math.round((p.budgetExecuted / p.budgetPlanned) * 100),
      overspend: p.budgetExecuted > p.budgetPlanned,
    }));

  // Phase distribution pie
  const phases = ["Inicio", "Planeación", "Ejecución", "Cierre"] as const;
  const phaseColors = ["#3498DB", "#F39C12", "#008A4E", "#81BD01"];
  const phaseData = phases.map((ph, i) => ({
    name: ph,
    value: projects.filter((p) => p.phase === ph).length,
    color: phaseColors[i],
  }));

  const exportCsv = () => {
    const headers = ["Proyecto", "Presupuesto Planeado (M COP)", "Presupuesto Ejecutado (M COP)", "% Ejecución", "Estado"];
    const rows = projectBudgetData.map((r) => [
      r.full, r.planeado, r.ejecutado, `${r.pct}%`,
      r.overspend ? "Sobrecosto" : r.pct >= 85 ? "En rango" : "Sub-ejecución",
    ]);
    downloadBlob(generateCsvFromRows(headers, rows), "presupuesto-pmo-mayo2025.csv", "text/csv;charset=utf-8");
    toast.success("CSV exportado correctamente (HU-35)");
    // TODO: also available via GET /api/budget/export?format=csv&period=2025-05
  };

  const exportPdf = () => {
    const lines = [
      "INFORME PRESUPUESTAL PMO — COOMEVA",
      "Período: Mayo 2025",
      "",
      ...projectBudgetData.map((r) => `${r.full}: $${r.planeado}M plan / $${r.ejecutado}M ejec (${r.pct}%)`),
      "",
      `TODO: conectar a backend → GET /api/budget/export?format=pdf&period=2025-05`,
    ];
    downloadBlob(lines.join("\n"), "presupuesto-pmo-mayo2025.pdf", "text/plain;charset=utf-8");
    toast.success("PDF exportado correctamente (HU-35)");
  };

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1400, margin: "0 auto" }}>
      {/* Header */}
      <div>
        <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", margin: 0 }}>
          Visualizaciones Presupuestales y de Portafolio
        </h1>
        <p style={{ fontSize: 13, color: "#5C6F82", margin: "4px 0 0" }}>
          Gráficos de ejecución, distribución por fases y tablas ejecutivas — HU-32 a HU-35
        </p>
      </div>

      {/* Stats Row (HU-32) */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard
          label="Presupuesto Caja (Año)"
          value={formatCurrency(totalPlanned)}
          sub={`${projects.length} proyectos autorizados`}
          color="#2C3E50"
        />
        <StatCard
          label="Presupuesto Ejecutado a Corte"
          value={formatCurrency(totalExecuted)}
          sub={`${execPct}% de ejecución acumulada`}
          color={execPct > 100 ? "#E74C3C" : execPct >= 85 ? "#008A4E" : "#F39C12"}
        />
        <StatCard
          label="Presupuesto Estratégico"
          value={formatCurrency(estrategico.budgetYear)}
          sub={`${estrategico.totalProjects} proyectos`}
          color="#008A4E"
        />
        <StatCard
          label="Presupuesto Empresas"
          value={formatCurrency(empresas.budgetYear)}
          sub={`${empresas.totalProjects} proyectos`}
          color="#3498DB"
        />
      </div>

      {/* Monthly Evolution (HU-33) */}
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
            <TrendingUp size={16} color="#008A4E" />
            Evolución Presupuestal Mensual (HU-33) — en millones COP
          </h3>
          <div style={{ display: "flex", gap: 8 }}>
            {(["Acumulado", "Estratégico", "Empresas"] as ChartFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setChartFilter(f)}
                style={{
                  padding: "4px 10px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                  border: `1px solid ${chartFilter === f ? "#008A4E" : "#E2E8F0"}`,
                  background: chartFilter === f ? "#E8F5EE" : "#fff",
                  color: chartFilter === f ? "#008A4E" : "#5C6F82",
                  fontWeight: chartFilter === f ? 700 : 400,
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={monthlyData}>
            <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis key="xaxis" dataKey="month" tick={{ fontSize: 11, fill: "#5C6F82" }} />
            <YAxis key="yleft" yAxisId="left" tick={{ fontSize: 11, fill: "#5C6F82" }} />
            <YAxis key="yright" yAxisId="right" orientation="right" domain={[80, 100]} unit="%" tick={{ fontSize: 11, fill: "#5C6F82" }} />
            <Tooltip key="tooltip" contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} formatter={(v: number, name: string) => name.includes("%") ? [`${v}%`] : [`$${v}M`]} />
            <Legend key="legend" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            {chartFilter === "Acumulado" && <>
              <Bar key="b-ep" yAxisId="left" dataKey="Estratégico Plan" fill="#E2E8F0" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar key="b-ee" yAxisId="left" dataKey="Estratégico Ejec" fill="#008A4E" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar key="b-mp" yAxisId="left" dataKey="Empresas Plan" fill="#EBF5FB" radius={[3, 3, 0, 0]} barSize={14} />
              <Bar key="b-me" yAxisId="left" dataKey="Empresas Ejec" fill="#3498DB" radius={[3, 3, 0, 0]} barSize={14} />
            </>}
            {chartFilter !== "Acumulado" && <>
              <Bar key="b-plan" yAxisId="left" dataKey="Plan" fill="#E2E8F0" radius={[3, 3, 0, 0]} barSize={20} />
              <Bar key="b-exec" yAxisId="left" dataKey="Ejecutado" fill={chartFilter === "Estratégico" ? "#008A4E" : "#3498DB"} radius={[3, 3, 0, 0]} barSize={20} />
            </>}
            <Line key="line-pct" yAxisId="right" type="monotone" dataKey="% Ejec Global" stroke="#81BD01" strokeWidth={2} dot={{ r: 4 }} strokeDasharray="5 3" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20 }}>
        {/* Budget by Portfolio Bar (HU-32) */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <DollarSign size={16} color="#5C6F82" />
            Comparativo Planeado vs Ejecutado por Portafolio (HU-32)
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={portfolioData} barSize={32}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis key="xaxis" dataKey="name" tick={{ fontSize: 12, fill: "#5C6F82" }} />
              <YAxis key="yaxis" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <Tooltip key="tooltip" contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v: number) => [`$${v}M`]} />
              <Legend key="legend" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar key="bar-plan" dataKey="planeado" name="Planeado" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
              <Bar key="bar-exec" dataKey="ejecutado" name="Ejecutado" fill="#008A4E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Phase Distribution (HU-34) */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <Layers size={16} color="#5C6F82" />
            Distribución por Fase (HU-34)
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <PieChart width={120} height={120}>
              <Pie key="pie" data={phaseData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value" paddingAngle={3}>
                {phaseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip key="tooltip" formatter={(v: number) => [`${v} proyectos`]} contentStyle={{ fontSize: 11, borderRadius: 6 }} />
            </PieChart>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              {phaseData.map((item) => (
                <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: item.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "#5C6F82", flex: 1 }}>{item.name}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#2C3E50", fontFamily: "Montserrat, sans-serif" }}>{item.value}</span>
                  <span style={{ fontSize: 11, color: "#5C6F82" }}>({Math.round((item.value / projects.length) * 100)}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Executive Summary Table (HU-35) */}
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "14px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
            <Percent size={16} color="#5C6F82" />
            Tabla Resumen Ejecutiva — Ejecución por Proyecto (HU-35)
          </h3>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={exportCsv}
              style={{ padding: "5px 12px", border: "1px solid #E2E8F0", borderRadius: 6, background: "#fff", fontSize: 11, cursor: "pointer", color: "#5C6F82" }}
            >
              📥 Exportar CSV
            </button>
            <button
              onClick={exportPdf}
              style={{ padding: "5px 12px", border: "1px solid #E2E8F0", borderRadius: 6, background: "#fff", fontSize: 11, cursor: "pointer", color: "#5C6F82" }}
            >
              📄 Exportar PDF
            </button>
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F4F6F8", borderBottom: "1px solid #E2E8F0" }}>
              {["Proyecto", "Presupuesto Planeado", "Presupuesto Ejecutado", "% Ejecución", "Variación", "Estado"].map((col) => (
                <th key={col} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projectBudgetData.map((row, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #E2E8F0" }}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{row.full}</div>
                </td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: "#5C6F82" }}>${row.planeado}M</td>
                <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: row.overspend ? "#E74C3C" : "#2C3E50" }}>
                  ${row.ejecutado}M
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 80, height: 6, borderRadius: 3, background: "#E2E8F0", overflow: "hidden" }}>
                      <div style={{ width: `${Math.min(row.pct, 100)}%`, height: "100%", background: row.pct > 100 ? "#E74C3C" : row.pct >= 85 ? "#008A4E" : "#F39C12", borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: row.pct > 100 ? "#E74C3C" : row.pct >= 85 ? "#008A4E" : "#F39C12" }}>{row.pct}%</span>
                  </div>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ fontSize: 12, color: row.overspend ? "#E74C3C" : "#008A4E", fontWeight: 600 }}>
                    {row.overspend ? `▲ $${row.ejecutado - row.planeado}M` : `▼ $${row.planeado - row.ejecutado}M`}
                  </span>
                </td>
                <td style={{ padding: "12px 16px" }}>
                  {row.overspend ? (
                    <span style={{ fontSize: 11, color: "#E74C3C", background: "#FDEDEC", padding: "2px 10px", borderRadius: 20, fontWeight: 600 }}>Sobrecosto</span>
                  ) : row.pct >= 85 ? (
                    <span style={{ fontSize: 11, color: "#008A4E", background: "#E8F5EE", padding: "2px 10px", borderRadius: 20, fontWeight: 600 }}>En rango</span>
                  ) : (
                    <span style={{ fontSize: 11, color: "#F39C12", background: "#FEF3E2", padding: "2px 10px", borderRadius: 20, fontWeight: 600 }}>Sub-ejecución</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background: "#F4F6F8", borderTop: "2px solid #E2E8F0" }}>
              <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, color: "#2C3E50" }}>TOTAL PORTAFOLIO</td>
              <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, color: "#2C3E50" }}>{formatCurrency(totalPlanned)}</td>
              <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, color: "#2C3E50" }}>{formatCurrency(totalExecuted)}</td>
              <td style={{ padding: "12px 16px" }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: "#008A4E", fontFamily: "Montserrat, sans-serif" }}>{execPct}%</span>
              </td>
              <td colSpan={2} style={{ padding: "12px 16px", fontSize: 12, color: "#5C6F82" }}>
                Diferencia: {formatCurrency(Math.abs(totalPlanned - totalExecuted))} {totalExecuted > totalPlanned ? "sobrecosto" : "saldo disponible"}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
