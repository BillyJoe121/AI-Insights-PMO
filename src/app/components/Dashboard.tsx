import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  FolderOpen,
  DollarSign,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { projects, monthlyHistory, calcPortfolioSummary, formatCurrency } from "../data/mockData";
import type { View } from "./Sidebar";

function KpiCard({
  label,
  value,
  sub,
  trend,
  trendValue,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  icon: React.ElementType;
  color: string;
}) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "#008A4E" : trend === "down" ? "#E74C3C" : "#5C6F82";

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: "20px 24px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        border: "1px solid #E2E8F0",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        flex: 1,
        minWidth: 180,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ fontSize: 12, color: "#5C6F82", fontWeight: 500 }}>{label}</div>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: `${color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={18} color={color} />
        </div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, color: "#2C3E50", fontFamily: "Montserrat, sans-serif" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#5C6F82" }}>{sub}</div>}
      {trend && trendValue && (
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <TrendIcon size={14} color={trendColor} />
          <span style={{ fontSize: 12, color: trendColor, fontWeight: 500 }}>{trendValue} vs mes anterior</span>
        </div>
      )}
    </div>
  );
}

function HealthBadge({ value, label }: { value: number; label: string }) {
  const color = value >= 85 ? "#008A4E" : value >= 70 ? "#F39C12" : "#E74C3C";
  const bg = value >= 85 ? "#E8F5EE" : value >= 70 ? "#FEF3E2" : "#FDEDEC";

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: bg,
          border: `3px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 8px",
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700, color, fontFamily: "Montserrat, sans-serif" }}>{value}%</span>
      </div>
      <div style={{ fontSize: 12, color: "#5C6F82", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

export function Dashboard({ onNavigate }: { onNavigate?: (v: View) => void }) {
  const estrategico = calcPortfolioSummary("Estratégico");
  const empresas = calcPortfolioSummary("Empresas");
  const allPublished = projects.filter((p) => p.published && p.health !== null);

  const totalProjects = projects.length;
  const publishedProjects = projects.filter((p) => p.published).length;
  const totalBudget = projects.reduce((s, p) => s + p.budgetPlanned, 0);
  const executedBudget = projects.reduce((s, p) => s + p.budgetExecuted, 0);

  const verde = allPublished.filter((p) => p.healthStatus === "verde").length;
  const amarillo = allPublished.filter((p) => p.healthStatus === "amarillo").length;
  const rojo = allPublished.filter((p) => p.healthStatus === "rojo").length;

  const avgHealth = Math.round(allPublished.reduce((s, p) => s + p.health!, 0) / allPublished.length);
  const prevHealth = 82;

  const phaseData = [
    { name: "Inicio", value: projects.filter((p) => p.phase === "Inicio").length, color: "#3498DB" },
    { name: "Planeación", value: projects.filter((p) => p.phase === "Planeación").length, color: "#F39C12" },
    { name: "Ejecución", value: projects.filter((p) => p.phase === "Ejecución").length, color: "#008A4E" },
    { name: "Cierre", value: projects.filter((p) => p.phase === "Cierre").length, color: "#81BD01" },
  ];

  const comparisonData = [
    { name: "Tiempo", estrategico: estrategico.avgTimeCompliance, empresas: empresas.avgTimeCompliance },
    { name: "Costo", estrategico: estrategico.avgCostCompliance, empresas: empresas.avgCostCompliance },
    { name: "Hitos", estrategico: estrategico.avgMilestonesCompliance, empresas: empresas.avgMilestonesCompliance },
    { name: "Salud", estrategico: estrategico.avgHealth, empresas: empresas.avgHealth },
  ];

  const bestProject = allPublished.reduce((a, b) => (a.health! > b.health! ? a : b));
  const worstProject = allPublished.reduce((a, b) => (a.health! < b.health! ? a : b));

  return (
    <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 24, maxWidth: 1400, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", margin: 0 }}>
            Dashboard de Portafolio PMO
          </h1>
          <p style={{ fontSize: 13, color: "#5C6F82", margin: "4px 0 0" }}>
            Informe de desempeño — Mayo 2025 · Bogotá D.C.
          </p>
        </div>
        <div
          style={{
            background: "#E8F5EE",
            border: "1px solid #008A4E",
            borderRadius: 8,
            padding: "8px 16px",
            fontSize: 12,
            color: "#008A4E",
            fontWeight: 600,
          }}
        >
          Período: Mayo 2025
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ flex: 1, cursor: onNavigate ? "pointer" : "default" }} onClick={() => onNavigate?.("projects")}>
          <KpiCard
            label="Proyectos Autorizados"
            value={String(totalProjects)}
            sub={`${publishedProjects} publicados · ${totalProjects - publishedProjects} en preparación`}
            trend="up"
            trendValue="+1"
            icon={FolderOpen}
            color="#008A4E"
          />
        </div>
        <div style={{ flex: 1, cursor: onNavigate ? "pointer" : "default" }} onClick={() => onNavigate?.("budget")}>
          <KpiCard
            label="Presupuesto en Caja"
            value={formatCurrency(totalBudget)}
            sub={`Ejecutado: ${formatCurrency(executedBudget)} (${Math.round((executedBudget / totalBudget) * 100)}%)`}
            trend="neutral"
            trendValue="Sin variación"
            icon={DollarSign}
            color="#3498DB"
          />
        </div>
        <div style={{ flex: 1, cursor: onNavigate ? "pointer" : "default" }} onClick={() => onNavigate?.("portfolio-estrategico")}>
          <KpiCard
            label="Salud Global del Portafolio"
            value={`${avgHealth}%`}
            sub="Proyectos publicados"
            trend={avgHealth > prevHealth ? "up" : avgHealth < prevHealth ? "down" : "neutral"}
            trendValue={`${avgHealth > prevHealth ? "+" : ""}${avgHealth - prevHealth}%`}
            icon={Activity}
            color={avgHealth >= 85 ? "#008A4E" : avgHealth >= 70 ? "#F39C12" : "#E74C3C"}
          />
        </div>
        <div style={{ flex: 1, cursor: onNavigate ? "pointer" : "default" }} onClick={() => onNavigate?.("risks")}>
          <KpiCard
            label="Proyectos en Alerta"
            value={String(amarillo + rojo)}
            sub={`${amarillo} en riesgo · ${rojo} críticos`}
            trend={amarillo + rojo > 2 ? "down" : "neutral"}
            trendValue={amarillo + rojo > 2 ? "Requiere atención" : "Estable"}
            icon={AlertTriangle}
            color="#F39C12"
          />
        </div>
      </div>

      {/* Middle Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Health Trend Chart */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            border: "1px solid #E2E8F0",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
            Evolución de Salud del Portafolio
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyHistory}>
              <defs key="defs">
                <linearGradient id="gradEst" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#008A4E" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#008A4E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradEmp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#81BD01" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#81BD01" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis key="xaxis" dataKey="month" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <YAxis key="yaxis" domain={[60, 100]} tick={{ fontSize: 11, fill: "#5C6F82" }} unit="%" />
              <Tooltip
                key="tooltip"
                contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 12 }}
                formatter={(value: number) => [`${value}%`]}
              />
              <Legend key="legend" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Area key="area-est" type="monotone" dataKey="estrategicoHealth" name="Estratégico" stroke="#008A4E" fill="url(#gradEst)" strokeWidth={2} />
              <Area key="area-emp" type="monotone" dataKey="empresasHealth" name="Empresas" stroke="#81BD01" fill="url(#gradEmp)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Comparison Bar Chart */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            border: "1px solid #E2E8F0",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
            Indicadores por Portafolio
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={comparisonData} barSize={20}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis key="xaxis" dataKey="name" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <YAxis key="yaxis" domain={[0, 100]} tick={{ fontSize: 11, fill: "#5C6F82" }} unit="%" />
              <Tooltip
                key="tooltip"
                contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 12 }}
                formatter={(value: number) => [`${value}%`]}
              />
              <Legend key="legend" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar key="bar-est" dataKey="estrategico" name="Estratégico" fill="#008A4E" radius={[4, 4, 0, 0]} />
              <Bar key="bar-emp" dataKey="empresas" name="Empresas" fill="#81BD01" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        {/* Phase Distribution */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            border: "1px solid #E2E8F0",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>
            Distribución por Fase
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={phaseData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={2}>
                  {phaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`${value} proyectos`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {phaseData.map((item) => (
              <div key={item.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: item.color }} />
                  <span style={{ fontSize: 12, color: "#5C6F82" }}>{item.name}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Light Summary */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            border: "1px solid #E2E8F0",
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 20px" }}>
            Semáforo de Proyectos
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "En buen desempeño", count: verde, icon: CheckCircle2, color: "#008A4E", bg: "#E8F5EE" },
              { label: "Con riesgo / desviación", count: amarillo, icon: Clock, color: "#F39C12", bg: "#FEF3E2" },
              { label: "En estado crítico", count: rojo, icon: XCircle, color: "#E74C3C", bg: "#FDEDEC" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "12px 16px",
                    borderRadius: 10,
                    background: item.bg,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  <Icon size={22} color={item.color} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: "#5C6F82" }}>{item.label}</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: item.color, fontFamily: "Montserrat, sans-serif" }}>
                      {item.count}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Best / Worst */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            border: "1px solid #E2E8F0",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0 }}>
            Mejor y Menor Desempeño
          </h3>
          <div>
            <div style={{ fontSize: 11, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
              Mejor desempeño
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 10,
                background: "#E8F5EE",
                border: "1px solid #008A4E30",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50", marginBottom: 2 }}>
                    {bestProject.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#5C6F82" }}>{bestProject.portfolio} · {bestProject.phase}</div>
                </div>
                <div
                  style={{
                    background: "#008A4E",
                    color: "#fff",
                    borderRadius: 8,
                    padding: "4px 10px",
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  {bestProject.health}%
                </div>
              </div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
              Menor desempeño
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 10,
                background: "#FDEDEC",
                border: "1px solid #E74C3C30",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50", marginBottom: 2 }}>
                    {worstProject.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#5C6F82" }}>{worstProject.portfolio} · {worstProject.phase}</div>
                </div>
                <div
                  style={{
                    background: "#E74C3C",
                    color: "#fff",
                    borderRadius: 8,
                    padding: "4px 10px",
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  {worstProject.health}%
                </div>
              </div>
            </div>
          </div>

          {/* Portfolio Health Circles */}
          <div>
            <div style={{ fontSize: 11, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>
              Salud por portafolio
            </div>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <HealthBadge value={estrategico.avgHealth} label="Estratégico" />
              <HealthBadge value={empresas.avgHealth} label="Empresas" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
