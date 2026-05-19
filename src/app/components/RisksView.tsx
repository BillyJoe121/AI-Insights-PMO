import { AlertTriangle, AlertCircle, Info, TrendingDown, User } from "lucide-react";
import { projects, getHealthColor, getHealthBg } from "../data/mockData";

export function RisksView() {
  const allRisks = projects
    .filter((p) => p.risks.length > 0)
    .flatMap((p) =>
      p.risks.map((risk) => ({
        project: p.name,
        portfolio: p.portfolio,
        health: p.health,
        healthStatus: p.healthStatus,
        manager: p.manager,
        risk,
        severity: p.healthStatus === "rojo" ? "critical" : p.healthStatus === "amarillo" ? "medium" : "low",
      }))
    )
    .sort((a, b) => {
      const order = { critical: 0, medium: 1, low: 2 };
      return order[a.severity] - order[b.severity];
    });

  const novedades = projects
    .filter((p) => p.published)
    .map((p) => ({
      project: p.name,
      portfolio: p.portfolio,
      phase: p.phase,
      novedad: p.novedad,
      health: p.health,
      healthStatus: p.healthStatus,
      manager: p.manager,
    }));

  const critical = allRisks.filter((r) => r.severity === "critical");
  const medium = allRisks.filter((r) => r.severity === "medium");
  const low = allRisks.filter((r) => r.severity === "low");

  function Avatar({ name }: { name: string }) {
    const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("");
    return (
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: "#E8F5EE",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
          fontWeight: 700,
          color: "#008A4E",
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
    );
  }

  function RiskItem({ item }: { item: typeof allRisks[0] }) {
    const color = item.severity === "critical" ? "#E74C3C" : item.severity === "medium" ? "#F39C12" : "#5C6F82";
    const badgeBg = item.severity === "critical" ? "#FDEDEC" : item.severity === "medium" ? "#FEF3E2" : "#F4F6F8";
    const Icon = item.severity === "critical" ? AlertCircle : item.severity === "medium" ? AlertTriangle : Info;

    return (
      <div
        style={{
          padding: "14px 16px",
          borderRadius: 8,
          background: "#fff",
          border: "1px solid #E2E8F0",
          borderLeft: `3px solid ${color}`,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
        }}
      >
        <Icon size={16} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "#2C3E50", lineHeight: 1.5, marginBottom: 6 }}>{item.risk}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, color: "#5C6F82", background: "#fff", padding: "1px 8px", borderRadius: 4, border: "1px solid #E2E8F0" }}>
              {item.project}
            </span>
            <span
              style={{
                fontSize: 11,
                color: item.portfolio === "Estratégico" ? "#008A4E" : "#3498DB",
                background: item.portfolio === "Estratégico" ? "#E8F5EE" : "#EBF5FB",
                padding: "1px 8px",
                borderRadius: 4,
              }}
            >
              {item.portfolio}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Avatar name={item.manager} />
              <span style={{ fontSize: 11, color: "#5C6F82" }}>{item.manager.split(" ")[0]} {item.manager.split(" ")[1]}</span>
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: color,
            background: badgeBg,
            padding: "3px 10px",
            borderRadius: 20,
            border: `1px solid ${color}40`,
            whiteSpace: "nowrap",
          }}
        >
          {item.severity === "critical" ? "Crítico" : item.severity === "medium" ? "Medio" : "Bajo"}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
      <div>
        <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", margin: 0 }}>
          Riesgos y Novedades del Portafolio
        </h1>
        <p style={{ fontSize: 13, color: "#5C6F82", margin: "4px 0 0" }}>
          Consolidado de riesgos activos y novedades del período — Mayo 2025
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {[
          { label: "Riesgos Críticos", count: critical.length, color: "#E74C3C", bg: "#FDEDEC", icon: AlertCircle },
          { label: "Riesgos Medios", count: medium.length, color: "#F39C12", bg: "#FEF3E2", icon: AlertTriangle },
          { label: "Riesgos Bajos / Monitoreo", count: low.length, color: "#3498DB", bg: "#EBF5FB", icon: Info },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "20px 24px",
                border: `1px solid ${stat.color}30`,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: stat.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={22} color={stat.color} />
              </div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 700, color: stat.color, fontFamily: "Montserrat, sans-serif", lineHeight: 1 }}>
                  {stat.count}
                </div>
                <div style={{ fontSize: 12, color: "#5C6F82", marginTop: 2 }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Risks List */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #E2E8F0" }}>
            <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0 }}>
              Registro de Riesgos Activos
            </h3>
          </div>
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, maxHeight: 520, overflowY: "auto" }}>
            {critical.length > 0 && (
              <div style={{ fontSize: 11, color: "#E74C3C", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
                Críticos
              </div>
            )}
            {critical.map((item, i) => <RiskItem key={`c-${i}`} item={item} />)}

            {medium.length > 0 && (
              <div style={{ fontSize: 11, color: "#F39C12", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 8, marginBottom: 4 }}>
                Medios
              </div>
            )}
            {medium.map((item, i) => <RiskItem key={`m-${i}`} item={item} />)}

            {low.length > 0 && (
              <div style={{ fontSize: 11, color: "#5C6F82", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 8, marginBottom: 4 }}>
                Monitoreo
              </div>
            )}
            {low.map((item, i) => <RiskItem key={`l-${i}`} item={item} />)}
          </div>
        </div>

        {/* Novedades */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid #E2E8F0",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #E2E8F0" }}>
            <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: "#2C3E50", margin: 0 }}>
              Novedades del Período
            </h3>
          </div>
          <div style={{ maxHeight: 520, overflowY: "auto" }}>
            {novedades.map((n, i) => {
              const hColor = getHealthColor(n.healthStatus);
              const hBg = getHealthBg(n.healthStatus);
              const statusLabel =
                n.healthStatus === "rojo" ? "Crítico" :
                n.healthStatus === "amarillo" ? "En riesgo" :
                n.healthStatus === "verde" ? "Estable" : "N/A";
              return (
                <div
                  key={i}
                  style={{
                    padding: "16px 20px",
                    borderBottom: i < novedades.length - 1 ? "1px solid #E2E8F0" : "none",
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{n.project}</span>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: hColor,
                          background: hBg,
                          padding: "2px 10px",
                          borderRadius: 20,
                          border: `1px solid ${hColor}40`,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {statusLabel}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: "#5C6F82", marginBottom: 4 }}>
                      {n.portfolio} · {n.phase}
                    </div>
                    <p style={{ fontSize: 12, color: "#5C6F82", lineHeight: 1.6, margin: 0 }}>{n.novedad}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Actions Summary */}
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
            Acciones Correctivas y Compromisos del Período
          </h3>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 0 }}>
          {projects
            .filter((p) => p.published && p.actions.length > 0 && (p.healthStatus === "rojo" || p.healthStatus === "amarillo"))
            .map((p, pi) => (
              <div
                key={p.id}
                style={{
                  padding: "16px 24px",
                  borderRight: pi % 2 === 0 ? "1px solid #E2E8F0" : "none",
                  borderBottom: "1px solid #E2E8F0",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <TrendingDown size={14} color={getHealthColor(p.healthStatus)} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{p.name}</span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: getHealthColor(p.healthStatus),
                      background: getHealthBg(p.healthStatus),
                      padding: "1px 7px",
                      borderRadius: 4,
                    }}
                  >
                    {p.health}%
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {p.actions.map((action, ai) => (
                    <div key={ai} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <span
                        style={{
                          width: 16,
                          height: 16,
                          borderRadius: 3,
                          background: "#E8F5EE",
                          border: "1px solid #008A4E",
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginTop: 1,
                        }}
                      >
                        <span style={{ fontSize: 9, color: "#008A4E", fontWeight: 700 }}>{ai + 1}</span>
                      </span>
                      <span style={{ fontSize: 12, color: "#5C6F82", lineHeight: 1.5 }}>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
