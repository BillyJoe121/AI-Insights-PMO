import { Calculator, ArrowRight, TrendingUp, TrendingDown } from "lucide-react";
import { COLOR, FONT_HEAD } from "../../shared/tokens";
import { projects, calcPortfolioSummary } from "../../data/mockData";

interface Props { onNext: () => void; onBack: () => void }

export function IndicatorsStep({ onNext, onBack }: Props) {
  const est = calcPortfolioSummary("Estratégico");
  const emp = calcPortfolioSummary("Empresas");
  const allPublished = projects.filter(p => p.published && p.health !== null);
  const avgHealth = Math.round(allPublished.reduce((s, p) => s + p.health!, 0) / allPublished.length);
  const critical = allPublished.filter(p => p.healthStatus === "rojo").length;
  const atRisk = allPublished.filter(p => p.healthStatus === "amarillo").length;
  const totalBudget = projects.reduce((s, p) => s + p.budgetPlanned, 0);
  const executed = projects.reduce((s, p) => s + p.budgetExecuted, 0);

  const card: React.CSSProperties = {
    background: "#fff", borderRadius: 12, padding: 18, border: `1px solid ${COLOR.border}`,
  };

  const kpi = (label: string, value: string, sub: string, color = COLOR.primary) => (
    <div style={card}>
      <div style={{ fontSize: 11, color: COLOR.inkMuted, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: FONT_HEAD, marginTop: 4 }}>{value}</div>
      <div style={{ fontSize: 11, color: COLOR.inkMuted, marginTop: 4 }}>{sub}</div>
    </div>
  );

  const portfolioCard = (label: string, s: ReturnType<typeof calcPortfolioSummary>, trend: "up" | "down") => (
    <div style={card}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLOR.ink }}>{label}</div>
        {trend === "up"
          ? <TrendingUp size={16} color={COLOR.primary} />
          : <TrendingDown size={16} color={COLOR.danger} />}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 12 }}>
        <div><div style={{ color: COLOR.inkMuted, fontSize: 11 }}>Salud</div><div style={{ fontWeight: 700, color: COLOR.ink }}>{s.avgHealth}%</div></div>
        <div><div style={{ color: COLOR.inkMuted, fontSize: 11 }}>Tiempo</div><div style={{ fontWeight: 700, color: COLOR.ink }}>{s.avgTimeCompliance}%</div></div>
        <div><div style={{ color: COLOR.inkMuted, fontSize: 11 }}>Costo</div><div style={{ fontWeight: 700, color: COLOR.ink }}>{s.avgCostCompliance}%</div></div>
        <div><div style={{ color: COLOR.inkMuted, fontSize: 11 }}>Hitos</div><div style={{ fontWeight: 700, color: COLOR.ink }}>{s.avgMilestonesCompliance}%</div></div>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{
        background: COLOR.primaryBgSoft, border: `1px solid ${COLOR.primaryBorder}`,
        borderRadius: 12, padding: "14px 18px",
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <Calculator size={22} color={COLOR.primary} />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLOR.primary }}>
            Indicadores calculados — listos para narrativa
          </div>
          <div style={{ fontSize: 12, color: COLOR.inkMuted }}>
            HU-08 a HU-15 · Consolidación por portafolio, mejor/peor desempeño y riesgos críticos detectados
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {kpi("Salud global", `${avgHealth}%`, `${allPublished.length} publicados`, avgHealth >= 85 ? COLOR.primary : avgHealth >= 70 ? COLOR.warn : COLOR.danger)}
        {kpi("En estado crítico", String(critical), "Requieren acción", COLOR.danger)}
        {kpi("En riesgo", String(atRisk), "Bajo monitoreo", COLOR.warn)}
        {kpi("Ejecución presupuestal", `${Math.round((executed/totalBudget)*100)}%`, "Sobre el plan", COLOR.info)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {portfolioCard("Portafolio Estratégico", est, "up")}
        {portfolioCard("Portafolio Empresas", emp, "down")}
      </div>

      <div style={card}>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLOR.ink, marginBottom: 8 }}>Dimensiones a narrar</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: COLOR.inkMuted, lineHeight: 1.7 }}>
          <li>Resumen ejecutivo del período y variación vs mes anterior</li>
          <li>Mejor y menor desempeño con causas asociadas</li>
          <li>Riesgos críticos y novedades por proveedor</li>
          <li>Análisis detallado por portafolio (Estratégico / Empresas)</li>
          <li>Acciones correctivas y recomendaciones del comité</li>
        </ul>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button
          onClick={onBack}
          style={{
            padding: "10px 18px", border: `1px solid ${COLOR.border}`,
            borderRadius: 8, background: "#fff", fontSize: 13,
            cursor: "pointer", color: COLOR.inkMuted,
          }}
        >
          ← Volver a datos cargados
        </button>
        <button
          onClick={onNext}
          style={{
            padding: "10px 22px",
            background: `linear-gradient(135deg, ${COLOR.primary} 0%, ${COLOR.primaryLime} 100%)`,
            color: "#fff", border: "none", borderRadius: 8,
            fontSize: 13, fontWeight: 700, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_HEAD,
          }}
        >
          Iniciar redacción IA <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
