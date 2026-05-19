import { CheckCircle2, AlertTriangle, Database, FileSpreadsheet, ArrowRight } from "lucide-react";
import { COLOR, FONT_HEAD } from "../../shared/tokens";
import { projects } from "../../data/mockData";

interface Props { onNext: () => void; onBack: () => void }

const FIELDS = [
  "id", "name", "portfolio", "phase", "health",
  "timeCompliance", "costCompliance", "milestonesCompliance",
  "budgetPlanned", "budgetExecuted", "risks", "actions",
];

const ERRORS = [
  { row: 14, field: "milestonesCompliance", project: "P014 — Modernización Seguros Digitales", severity: "warn" as const, msg: "Valor 102% fuera de rango [0-100]" },
  { row: 19, field: "actions", project: "P019 — Portal Empresas B2B", severity: "info" as const, msg: "Campo vacío — N/A admitido (HU-07)" },
];

export function DataLoadedStep({ onNext, onBack }: Props) {
  const sev = (s: "warn" | "info") => s === "warn"
    ? { color: COLOR.warn, bg: COLOR.warnBg, label: "Advertencia" }
    : { color: COLOR.info, bg: COLOR.infoBg, label: "Informativo" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{
        background: COLOR.primaryBg, border: `1px solid ${COLOR.primary}`,
        borderRadius: 12, padding: "14px 18px",
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <CheckCircle2 size={22} color={COLOR.primary} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLOR.primary }}>
            Datos cargados — {projects.length} proyectos detectados
          </div>
          <div style={{ fontSize: 12, color: COLOR.inkMuted }}>
            Archivo: <b>portafolio-mayo-2025.xlsx</b> · Plantilla PMO v2.1 · {ERRORS.length} observaciones a confirmar antes de continuar (HU-01, HU-05)
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLOR.border}` }}>
        <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14, color: COLOR.ink, margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
          <FileSpreadsheet size={15} color={COLOR.primary} /> Campos leídos del archivo ({FIELDS.length})
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {FIELDS.map(f => (
            <span key={f} style={{
              fontSize: 11, fontFamily: "monospace", color: COLOR.ink,
              background: COLOR.surface, padding: "3px 8px", borderRadius: 4,
              border: `1px solid ${COLOR.border}`,
            }}>{f}</span>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLOR.border}` }}>
        <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14, color: COLOR.ink, margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
          <Database size={15} color={COLOR.primary} /> Vista previa de proyectos detectados
        </h3>
        <div style={{ maxHeight: 260, overflowY: "auto", border: `1px solid ${COLOR.border}`, borderRadius: 8 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead style={{ position: "sticky", top: 0 }}>
              <tr style={{ background: COLOR.surface, textAlign: "left", color: COLOR.inkMuted }}>
                <th style={{ padding: 8 }}>ID</th>
                <th style={{ padding: 8 }}>Proyecto</th>
                <th style={{ padding: 8 }}>Portafolio</th>
                <th style={{ padding: 8 }}>Fase</th>
                <th style={{ padding: 8 }}>Salud</th>
                <th style={{ padding: 8 }}>Estado lectura</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => {
                const hasErr = ERRORS.some(e => e.project.startsWith(p.id));
                return (
                  <tr key={p.id} style={{ borderTop: `1px solid ${COLOR.surface}` }}>
                    <td style={{ padding: 8, fontFamily: "monospace", color: COLOR.inkMuted }}>{p.id}</td>
                    <td style={{ padding: 8, color: COLOR.ink, fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: 8, color: COLOR.inkMuted }}>{p.portfolio}</td>
                    <td style={{ padding: 8, color: COLOR.inkMuted }}>{p.phase}</td>
                    <td style={{ padding: 8, color: COLOR.ink }}>{p.health ?? "—"}</td>
                    <td style={{ padding: 8 }}>
                      {hasErr
                        ? <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: COLOR.warn, fontWeight: 600, fontSize: 11 }}><AlertTriangle size={12} /> Con observación</span>
                        : <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: COLOR.primary, fontWeight: 600, fontSize: 11 }}><CheckCircle2 size={12} /> OK</span>
                      }
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLOR.border}` }}>
        <h3 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14, color: COLOR.ink, margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
          <AlertTriangle size={15} color={COLOR.warn} /> Observaciones encontradas ({ERRORS.length})
        </h3>
        {ERRORS.length === 0 ? (
          <div style={{ fontSize: 12, color: COLOR.inkMuted }}>Sin observaciones. Datos listos para procesar.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ERRORS.map((e, i) => {
              const s = sev(e.severity);
              return (
                <div key={i} style={{
                  display: "flex", gap: 10, alignItems: "flex-start",
                  padding: "10px 12px", background: s.bg, border: `1px solid ${s.color}40`, borderRadius: 8,
                }}>
                  <AlertTriangle size={14} color={s.color} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: COLOR.ink }}>
                      Fila {e.row} · {e.field} · {e.project}
                    </div>
                    <div style={{ fontSize: 12, color: COLOR.inkMuted }}>{e.msg}</div>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: s.color, background: "#fff", padding: "2px 8px", borderRadius: 20, border: `1px solid ${s.color}40` }}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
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
          ← Revisar configuración
        </button>
        <button
          onClick={onNext}
          style={{
            padding: "10px 22px", background: COLOR.primary, color: "#fff",
            border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
            fontFamily: FONT_HEAD,
          }}
        >
          Confirmar y calcular indicadores <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
