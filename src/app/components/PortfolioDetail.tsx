import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import { TrendingUp, TrendingDown, Minus, AlertCircle } from "lucide-react";
import {
  getHealthColor,
  getHealthBg,
  formatCurrency,
  type Portfolio,
} from "../data/mockData";
import { calculatePortfolioSummary } from "../domain/pmo/consolidation.js";
import { usePmoStore } from "../domain/pmo/store";

interface PortfolioDetailProps {
  portfolio: Portfolio;
}

export function PortfolioDetail({ portfolio }: PortfolioDetailProps) {
  const { projects } = usePmoStore();
  const currentPortfolio = normalizePortfolio(portfolio);
  const summary = calculatePortfolioSummary(projects, currentPortfolio);
  const portfolioProjects = projects.filter((p: any) => p.portfolio === currentPortfolio && p.published);
  const measureable = portfolioProjects.filter((p) => p.health !== null);

  const primaryColor = currentPortfolio === "Estratégico" ? "#008A4E" : "#3498DB";
  const secondaryColor = currentPortfolio === "Estratégico" ? "#81BD01" : "#3498DB88";

  const budgetData = portfolioProjects.map((p) => ({
    name: p.name.split(" ").slice(0, 2).join(" "),
    planeado: Math.round(p.budgetPlanned / 1_000_000),
    ejecutado: Math.round(p.budgetExecuted / 1_000_000),
  }));

  const healthData = measureable.map((p) => ({
    name: p.name.split(" ").slice(0, 2).join(" "),
    salud: p.health!,
    color: getHealthColor(p.healthStatus),
  }));

  const radarData = [
    { dimension: "Tiempo", value: summary.avgTimeCompliance },
    { dimension: "Costo", value: summary.avgCostCompliance },
    { dimension: "Hitos", value: summary.avgMilestonesCompliance },
    { dimension: "Salud", value: summary.avgHealth },
  ];

  const phaseColors: Record<string, string> = {
    Inicio: "#3498DB",
    Planeación: "#F39C12",
    Ejecución: "#008A4E",
    Cierre: "#81BD01",
  };

  const criticalProjects = portfolioProjects.filter((p) => p.healthStatus === "rojo" || p.healthStatus === "amarillo");

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1400, margin: "0 auto" }}>
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${currentPortfolio === "Estratégico" ? "#006E3E" : "#2980B9"} 100%)`,
          borderRadius: 16,
          padding: "28px 32px",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -40,
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 60,
            bottom: -60,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Portafolio
          </div>
          <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, margin: "0 0 20px" }}>
            {currentPortfolio === "Estratégico" ? "Portafolio Estratégico" : "Portafolio Empresas"}
          </h1>
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
            {[
              { label: "Proyectos Totales", value: String(summary.totalProjects) },
              { label: "Publicados", value: String(summary.publishedProjects) },
              { label: "Presupuesto Año", value: formatCurrency(summary.budgetYear) },
              { label: "Salud Promedio", value: `${summary.avgHealth}%` },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{ fontSize: 11, opacity: 0.75, marginBottom: 2 }}>{stat.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "Montserrat, sans-serif" }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {[
          { label: "Cumplimiento Tiempo", value: summary.avgTimeCompliance, weight: "40%" },
          { label: "Cumplimiento Costo", value: summary.avgCostCompliance, weight: "30%" },
          { label: "Cumplimiento Hitos", value: summary.avgMilestonesCompliance, weight: "30%" },
          { label: "Índice de Salud", value: summary.avgHealth, weight: "Ponderado" },
        ].map((kpi) => {
          const color = kpi.value >= 85 ? "#008A4E" : kpi.value >= 70 ? "#F39C12" : "#E74C3C";
          const bg = kpi.value >= 85 ? "#E8F5EE" : kpi.value >= 70 ? "#FEF3E2" : "#FDEDEC";
          return (
            <div
              key={kpi.label}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "20px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ fontSize: 12, color: "#5C6F82", marginBottom: 8 }}>{kpi.label}</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginBottom: 10 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: "Montserrat, sans-serif", lineHeight: 1 }}>
                  {kpi.value}%
                </div>
                <div style={{ fontSize: 11, color: "#5C6F82", marginBottom: 2 }}>Pond. {kpi.weight}</div>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: "#E2E8F0", overflow: "hidden" }}>
                <div style={{ width: `${kpi.value}%`, height: "100%", background: color, borderRadius: 3 }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* Budget Chart */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
            Ejecución Presupuestal por Proyecto (en millones COP)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={budgetData} barSize={18} margin={{ left: 0 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis key="xaxis" dataKey="name" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <YAxis key="yaxis" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <Tooltip
                key="tooltip"
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}
                formatter={(v: number) => [`$${v}M`]}
              />
              <Bar key="bar-plan" dataKey="planeado" name="Planeado" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
              <Bar key="bar-exec" dataKey="ejecutado" name="Ejecutado" fill={primaryColor} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
            Perfil de Desempeño
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid key="pgrid" stroke="#E2E8F0" />
              <PolarAngleAxis key="pangle" dataKey="dimension" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <PolarRadiusAxis key="pradius" domain={[0, 100]} tick={{ fontSize: 9, fill: "#5C6F82" }} />
              <Radar key="radar" name="Indicadores" dataKey="value" stroke={primaryColor} fill={primaryColor} fillOpacity={0.2} />
              <Tooltip key="tooltip" formatter={(v: number) => [`${v}%`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Projects List and Phases */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* Health per project */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
            Índice de Salud por Proyecto
          </h3>
          <ResponsiveContainer width="100%" height={Math.max(160, healthData.length * 40)}>
            <BarChart data={healthData} layout="vertical" barSize={16} margin={{ left: 4 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis key="xaxis" type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#5C6F82" }} unit="%" />
              <YAxis key="yaxis" type="category" dataKey="name" tick={{ fontSize: 11, fill: "#5C6F82" }} width={120} />
              <Tooltip
                key="tooltip"
                formatter={(v: number) => [`${v}%`]}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}
              />
              <Bar key="bar-salud" dataKey="salud" name="Salud" radius={[0, 4, 4, 0]}
                fill="#008A4E"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Phase distribution & critical */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Phases */}
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 20,
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 14px" }}>
              Distribución por Fase
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {(Object.entries(summary.phases) as [string, number][]).map(([phase, count]) => (
                <div key={phase} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 2,
                      background: phaseColors[phase],
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 12, color: "#5C6F82", flex: 1 }}>{phase}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div
                      style={{
                        width: 60,
                        height: 4,
                        borderRadius: 2,
                        background: "#E2E8F0",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${(count / summary.totalProjects) * 100}%`,
                          height: "100%",
                          background: phaseColors[phase],
                          borderRadius: 2,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#2C3E50", minWidth: 16 }}>{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Critical Alerts */}
          {criticalProjects.length > 0 && (
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 20,
                border: "1px solid #F39C12",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <AlertCircle size={16} color="#F39C12" />
                <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0 }}>
                  Alertas Activas
                </h3>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {criticalProjects.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 8,
                      background: getHealthBg(p.healthStatus),
                      border: `1px solid ${getHealthColor(p.healthStatus)}30`,
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50", marginBottom: 2 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "#5C6F82" }}>
                      Salud:{" "}
                      <span style={{ color: getHealthColor(p.healthStatus), fontWeight: 700 }}>{p.health}%</span>
                      {" · "}
                      {p.healthStatus === "rojo" ? "Crítico" : "En riesgo"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Project List */}
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #E2E8F0" }}>
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0 }}>
            Novedades del Período — Proyectos Publicados
          </h3>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {portfolioProjects.map((p, idx) => {
            const healthColor = getHealthColor(p.healthStatus);
            const healthBg = getHealthBg(p.healthStatus);
            const trend =
              p.health !== null && p.previousHealth !== null
                ? p.health > p.previousHealth
                  ? "up"
                  : p.health < p.previousHealth
                  ? "down"
                  : "neutral"
                : null;
            const TrendIcon =
              trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
            const trendColor = trend === "up" ? "#008A4E" : trend === "down" ? "#E74C3C" : "#5C6F82";

            return (
              <div
                key={p.id}
                style={{
                  padding: "16px 24px",
                  borderBottom: idx < portfolioProjects.length - 1 ? "1px solid #E2E8F0" : "none",
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    background: healthBg,
                    border: `2px solid ${healthColor}50`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {p.health !== null ? (
                    <span style={{ fontSize: 13, fontWeight: 700, color: healthColor, fontFamily: "Montserrat, sans-serif" }}>
                      {p.health}%
                    </span>
                  ) : (
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#5C6F82" }}>N/A</span>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{p.name}</span>
                    <span
                      style={{
                        fontSize: 11,
                        color: "#5C6F82",
                        background: "#F4F6F8",
                        padding: "1px 7px",
                        borderRadius: 4,
                      }}
                    >
                      {p.phase}
                    </span>
                    {trend && (
                      <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <TrendIcon size={13} color={trendColor} />
                        <span style={{ fontSize: 11, color: trendColor }}>
                          {p.health! - p.previousHealth!}% vs mes anterior
                        </span>
                      </div>
                    )}
                  </div>
                  <p style={{ fontSize: 12, color: "#5C6F82", margin: 0, lineHeight: 1.6 }}>{p.novedad}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function normalizePortfolio(portfolio: Portfolio): "Estratégico" | "Empresas" {
  return String(portfolio).toLowerCase().includes("empresa") ? "Empresas" : "Estratégico";
}
