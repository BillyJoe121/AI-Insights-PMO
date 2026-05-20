import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, AlertTriangle, CheckCircle2, Clock, DollarSign, FolderOpen, Minus, TrendingDown, TrendingUp, XCircle } from "lucide-react";
import { calculatePortfolioSummary, compareWithPrevious } from "../domain/pmo/consolidation.js";
import { isExecutiveIncluded } from "../domain/pmo/normalize.js";
import { usePmoStore } from "../domain/pmo/store";
import { formatCurrency } from "../data/mockData";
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
    <div style={{
      background: "#fff", borderRadius: 12, padding: "20px 24px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)", border: "1px solid #E2E8F0",
      display: "flex", flexDirection: "column", gap: 8, flex: 1, minWidth: 180,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ fontSize: 12, color: "#5C6F82", fontWeight: 500 }}>{label}</div>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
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

export function Dashboard({ onNavigate }: { onNavigate?: (view: View) => void }) {
  const store = usePmoStore();
  const { projects, history, currentPeriod } = store;
  const estrategico = calculatePortfolioSummary(projects, "Estratégico");
  const empresas = calculatePortfolioSummary(projects, "Empresas");
  const executive = projects.filter(isExecutiveIncluded);
  const measurable = executive.filter((project: any) => project.health !== null);
  const avgHealth = avg(measurable.map((project: any) => project.health));
  const comparison = compareWithPrevious(history, currentPeriod);
  const totalBudget = projects.reduce((sum: number, project: any) => sum + project.budgetCash, 0);
  const executedBudget = projects.reduce((sum: number, project: any) => sum + project.budgetExecuted, 0);
  const amarillo = measurable.filter((project: any) => project.healthStatus === "amarillo").length;
  const rojo = measurable.filter((project: any) => project.healthStatus === "rojo").length;
  const verde = measurable.filter((project: any) => project.healthStatus === "verde").length;
  const bestProject = measurable.reduce((best: any, project: any) => project.health > best.health ? project : best, measurable[0]);
  const worstProject = measurable.reduce((worst: any, project: any) => project.health < worst.health ? project : worst, measurable[0]);

  const phaseData = ["Inicio", "Planeación", "Ejecución", "Cierre"].map((phase, index) => ({
    name: phase,
    value: projects.filter((project: any) => project.phase === phase).length,
    color: ["#3498DB", "#F39C12", "#008A4E", "#81BD01"][index],
  }));
  const comparisonData = [
    { name: "Tiempo", estrategico: estrategico.avgTimeCompliance, empresas: empresas.avgTimeCompliance },
    { name: "Costo", estrategico: estrategico.avgCostCompliance, empresas: empresas.avgCostCompliance },
    { name: "Hitos", estrategico: estrategico.avgMilestonesCompliance, empresas: empresas.avgMilestonesCompliance },
    { name: "Salud", estrategico: estrategico.avgHealth, empresas: empresas.avgHealth },
  ];

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1400, margin: "0 auto" }}>
      <Header currentPeriod={currentPeriod} />
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Clickable onClick={() => onNavigate?.("projects")}>
          <KpiCard label="Proyectos Autorizados" value={String(projects.filter((project: any) => project.authorized).length)} sub={`${executive.length} publicados y monitoreados · ${projects.length} total`} trend="up" trendValue={`${projects.length}`} icon={FolderOpen} color="#008A4E" />
        </Clickable>
        <Clickable onClick={() => onNavigate?.("budget")}>
          <KpiCard label="Presupuesto en Caja" value={formatCurrency(totalBudget)} sub={`Ejecutado: ${formatCurrency(executedBudget)} (${totalBudget ? Math.round((executedBudget / totalBudget) * 100) : 0}%)`} trend="neutral" trendValue="Corte actual" icon={DollarSign} color="#3498DB" />
        </Clickable>
        <Clickable onClick={() => onNavigate?.("portfolio-estrategico")}>
          <KpiCard label="Salud Global del Portafolio" value={`${avgHealth}%`} sub="Solo proyectos ejecutivos medibles" trend={deltaTrend(comparison?.healthDelta)} trendValue={formatDelta(comparison?.healthDelta)} icon={Activity} color={healthColor(avgHealth)} />
        </Clickable>
        <Clickable onClick={() => onNavigate?.("risks")}>
          <KpiCard label="Proyectos en Alerta" value={String(amarillo + rojo)} sub={`${amarillo} en riesgo · ${rojo} críticos`} trend={amarillo + rojo > 2 ? "down" : "neutral"} trendValue={amarillo + rojo > 2 ? "Requiere atención" : "Estable"} icon={AlertTriangle} color="#F39C12" />
        </Clickable>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <ChartCard title="Evolución de Salud del Portafolio">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: "#5C6F82" }} unit="%" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 12 }} formatter={(value: number) => [`${value}%`]} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="estrategicoHealth" name="Estratégico" stroke="#008A4E" fill="#008A4E22" strokeWidth={2} />
              <Area type="monotone" dataKey="empresasHealth" name="Empresas" stroke="#81BD01" fill="#81BD0122" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Indicadores por Portafolio">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={comparisonData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#5C6F82" }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#5C6F82" }} unit="%" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 12 }} formatter={(value: number) => [`${value}%`]} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="estrategico" name="Estratégico" fill="#008A4E" radius={[4, 4, 0, 0]} />
              <Bar dataKey="empresas" name="Empresas" fill="#81BD01" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
        <ChartCard title="Distribución por Fase"><PhasePie data={phaseData} /></ChartCard>
        <TrafficLights verde={verde} amarillo={amarillo} rojo={rojo} />
        <Highlights best={bestProject} worst={worstProject} estrategico={estrategico.avgHealth} empresas={empresas.avgHealth} />
      </div>
    </div>
  );
}

function Header({ currentPeriod }: { currentPeriod: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", margin: 0 }}>Dashboard de Portafolio PMO</h1>
        <p style={{ fontSize: 13, color: "#5C6F82", margin: "4px 0 0" }}>Informe de desempeño — {currentPeriod} · Bogotá D.C.</p>
      </div>
      <div style={{ background: "#E8F5EE", border: "1px solid #008A4E", borderRadius: 8, padding: "8px 16px", fontSize: 12, color: "#008A4E", fontWeight: 600 }}>Período: {currentPeriod}</div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 4px 12px rgba(0,0,0,0.05)", border: "1px solid #E2E8F0" }}>
      <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: "0 0 16px" }}>{title}</h3>
      {children}
    </div>
  );
}

function PhasePie({ data }: { data: any[] }) {
  return (
    <>
      <ResponsiveContainer width="100%" height={140}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={2}>
            {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
          </Pie>
          <Tooltip formatter={(value: number) => [`${value} proyectos`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {data.map((item) => (
          <div key={item.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: "#5C6F82" }}><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: item.color, marginRight: 8 }} />{item.name}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{item.value}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function TrafficLights({ verde, amarillo, rojo }: { verde: number; amarillo: number; rojo: number }) {
  const rows = [
    { label: "En buen desempeño", count: verde, icon: CheckCircle2, color: "#008A4E", bg: "#E8F5EE" },
    { label: "Con riesgo / desviación", count: amarillo, icon: Clock, color: "#F39C12", bg: "#FEF3E2" },
    { label: "En estado crítico", count: rojo, icon: XCircle, color: "#E74C3C", bg: "#FDEDEC" },
  ];
  return (
    <ChartCard title="Semáforo de Proyectos">
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {rows.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 10, background: item.bg, border: `1px solid ${item.color}30` }}>
              <Icon size={22} color={item.color} />
              <div style={{ flex: 1 }}><div style={{ fontSize: 12, color: "#5C6F82" }}>{item.label}</div><div style={{ fontSize: 22, fontWeight: 700, color: item.color }}>{item.count}</div></div>
            </div>
          );
        })}
      </div>
    </ChartCard>
  );
}

function Highlights({ best, worst, estrategico, empresas }: { best: any; worst: any; estrategico: number; empresas: number }) {
  return (
    <ChartCard title="Mejor y Menor Desempeño">
      <Highlight title="Mejor desempeño" project={best} color="#008A4E" bg="#E8F5EE" />
      <div style={{ height: 16 }} />
      <Highlight title="Menor desempeño" project={worst} color="#E74C3C" bg="#FDEDEC" />
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 18 }}>
        <HealthBadge value={estrategico} label="Estratégico" />
        <HealthBadge value={empresas} label="Empresas" />
      </div>
    </ChartCard>
  );
}

function Highlight({ title, project, color, bg }: { title: string; project: any; color: string; bg: string }) {
  if (!project) return null;
  return (
    <div>
      <div style={{ fontSize: 11, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{title}</div>
      <div style={{ padding: "12px 14px", borderRadius: 10, background: bg, border: `1px solid ${color}30`, display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div><div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{project.name}</div><div style={{ fontSize: 11, color: "#5C6F82" }}>{project.portfolio} · {project.phase}</div></div>
        <div style={{ background: color, color: "#fff", borderRadius: 8, padding: "4px 10px", fontSize: 14, fontWeight: 700 }}>{project.health}%</div>
      </div>
    </div>
  );
}

function HealthBadge({ value, label }: { value: number; label: string }) {
  const color = healthColor(value);
  return <div style={{ textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 700, color }}>{value}%</div><div style={{ fontSize: 12, color: "#5C6F82" }}>{label}</div></div>;
}

function Clickable({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return <div style={{ flex: 1, cursor: "pointer" }} onClick={onClick}>{children}</div>;
}

function avg(values: number[]) {
  const numeric = values.filter((value) => typeof value === "number" && Number.isFinite(value));
  return numeric.length ? Math.round(numeric.reduce((a, b) => a + b, 0) / numeric.length) : 0;
}

function healthColor(value: number) {
  return value >= 85 ? "#008A4E" : value >= 70 ? "#F39C12" : "#E74C3C";
}

function deltaTrend(value?: number | null): "up" | "down" | "neutral" {
  if (!value) return "neutral";
  return value > 0 ? "up" : "down";
}

function formatDelta(value?: number | null) {
  if (value === null || value === undefined) return "Sin histórico";
  return `${value > 0 ? "+" : ""}${value}%`;
}
