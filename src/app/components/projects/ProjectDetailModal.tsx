import { getHealthColor, getHealthBg, formatCurrency, type Project } from "../../data/mockData";
import { Avatar, PortfolioTag } from "../../shared/ui";
import { COLOR, FONT_HEAD } from "../../shared/tokens";

const subtleTag: React.CSSProperties = {
  fontSize: 11, color: COLOR.inkMuted, background: COLOR.surface,
  padding: "2px 8px", borderRadius: 4,
};

const sectionLabel: React.CSSProperties = {
  fontSize: 12, fontWeight: 600, color: COLOR.ink,
  textTransform: "uppercase", letterSpacing: "0.05em",
};

function BulletList({ items, dotColor }: { items: string[]; dotColor: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: dotColor, flexShrink: 0, marginTop: 5 }} />
          <span style={{ fontSize: 13, color: COLOR.inkMuted }}>{it}</span>
        </div>
      ))}
    </div>
  );
}

interface Props {
  project: Project;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: Props) {
  const healthColor = getHealthColor(project.healthStatus);
  const healthBg = getHealthBg(project.healthStatus);
  const showDeviations =
    project.deviations !== "N/A - Proyecto en planeación" &&
    project.deviations !== "N/A - Proyecto en fase de inicio";

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(44,62,80,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 100, padding: 24,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff", borderRadius: 16, width: "100%",
          maxWidth: 680, maxHeight: "90vh", overflowY: "auto",
          padding: 32, boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={subtleTag}>{project.id}</span>
              <PortfolioTag portfolio={project.portfolio} />
              <span style={subtleTag}>{project.phase}</span>
            </div>
            <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 18, color: COLOR.ink, margin: 0 }}>
              {project.name}
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
              <Avatar name={project.manager} />
              <span style={{ fontSize: 13, color: COLOR.inkMuted }}>{project.manager}</span>
            </div>
          </div>
          {project.health !== null && (
            <div style={{
              padding: "12px 20px", borderRadius: 12, background: healthBg,
              border: `2px solid ${healthColor}`, textAlign: "center",
            }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: healthColor, fontFamily: FONT_HEAD }}>
                {project.health}%
              </div>
              <div style={{ fontSize: 11, color: healthColor, fontWeight: 600 }}>Salud</div>
            </div>
          )}
        </div>

        {project.health !== null && (
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12,
            marginBottom: 24, padding: 16, background: COLOR.surface, borderRadius: 12,
          }}>
            {[
              { label: "Tiempo (40%)", value: project.timeCompliance },
              { label: "Costo (30%)", value: project.costCompliance },
              { label: "Hitos (30%)", value: project.milestonesCompliance },
            ].map((ind) => {
              const v = ind.value ?? 0;
              const c = v >= 85 ? COLOR.primary : v >= 70 ? COLOR.warn : COLOR.danger;
              return (
                <div key={ind.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: COLOR.inkMuted, marginBottom: 4 }}>{ind.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: c, fontFamily: FONT_HEAD }}>{ind.value}%</div>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Presupuesto Planeado", value: formatCurrency(project.budgetPlanned), color: COLOR.ink },
            { label: "Presupuesto Ejecutado", value: formatCurrency(project.budgetExecuted),
              color: project.budgetExecuted > project.budgetPlanned ? COLOR.danger : COLOR.primary },
          ].map((b) => (
            <div key={b.label} style={{ padding: 14, background: COLOR.surface, borderRadius: 10 }}>
              <div style={{ fontSize: 11, color: COLOR.inkMuted, marginBottom: 4 }}>{b.label}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: b.color, fontFamily: FONT_HEAD }}>{b.value}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ ...sectionLabel, marginBottom: 6 }}>Novedad del Período</div>
          <p style={{ fontSize: 13, color: COLOR.inkMuted, lineHeight: 1.7, margin: 0,
            background: COLOR.surface, padding: 14, borderRadius: 10 }}>
            {project.novedad}
          </p>
        </div>

        {showDeviations && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div>
              <div style={{ ...sectionLabel, marginBottom: 6 }}>Desviaciones</div>
              <p style={{ fontSize: 13, color: COLOR.inkMuted, lineHeight: 1.7, margin: 0 }}>{project.deviations}</p>
            </div>
            <div>
              <div style={{ ...sectionLabel, marginBottom: 6 }}>Causas</div>
              <p style={{ fontSize: 13, color: COLOR.inkMuted, lineHeight: 1.7, margin: 0 }}>{project.causes}</p>
            </div>
          </div>
        )}

        {project.risks.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ ...sectionLabel, marginBottom: 8 }}>Riesgos</div>
            <BulletList items={project.risks} dotColor={COLOR.warn} />
          </div>
        )}

        {project.actions.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ ...sectionLabel, marginBottom: 8 }}>Acciones Correctivas</div>
            <BulletList items={project.actions} dotColor={COLOR.primary} />
          </div>
        )}

        <div>
          <div style={{ ...sectionLabel, marginBottom: 8 }}>Próximas Actividades</div>
          <BulletList items={project.nextActivities} dotColor={COLOR.info} />
        </div>

        <button
          onClick={onClose}
          style={{
            marginTop: 24, width: "100%", padding: "10px",
            background: COLOR.primary, color: "#fff", border: "none",
            borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
