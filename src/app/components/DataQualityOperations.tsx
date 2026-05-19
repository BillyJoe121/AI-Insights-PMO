import { useMemo, useState } from "react";
import {
  ShieldAlert, FileWarning, Link as LinkIcon, Truck, Bug,
  CheckCircle2, AlertTriangle, XCircle, Info, ChevronDown, ChevronRight, RefreshCw,
} from "lucide-react";
import { projects } from "../data/mockData";
import { toast } from "sonner";

type TabId = "validation" | "anomalies" | "providers" | "links" | "errors";

const TABS: { id: TabId; label: string; hu: string; icon: typeof ShieldAlert }[] = [
  { id: "validation", label: "Validación de Campos",   hu: "HU-05", icon: FileWarning },
  { id: "anomalies",  label: "Detección de Anomalías", hu: "HU-06", icon: ShieldAlert },
  { id: "providers",  label: "Riesgos de Proveedor",   hu: "HU-21", icon: Truck },
  { id: "links",      label: "Enlaces y Anexos",       hu: "HU-36", icon: LinkIcon },
  { id: "errors",     label: "Bitácora de Errores",    hu: "HU-56", icon: Bug },
];

const SEV = {
  high:   { bg: "#FEECEB", fg: "#C0392B", border: "#E74C3C", label: "Alta" },
  medium: { bg: "#FEF6E7", fg: "#A86A00", border: "#F1C40F", label: "Media" },
  low:    { bg: "#EAF7EE", fg: "#1F7A3D", border: "#27AE60", label: "Baja" },
};

const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #E2E8F0",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
};

const h2: React.CSSProperties = {
  fontFamily: "Montserrat, sans-serif",
  fontWeight: 700,
  fontSize: 14,
  color: "#2C3E50",
  margin: "0 0 12px",
  display: "flex",
  alignItems: "center",
  gap: 8,
};

function Pill({ tone, children }: { tone: keyof typeof SEV; children: React.ReactNode }) {
  const s = SEV[tone];
  return (
    <span style={{
      background: s.bg, color: s.fg, border: `1px solid ${s.border}40`,
      padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700,
    }}>{children}</span>
  );
}

function HuTag({ code }: { code: string }) {
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, color: "#008A4E", background: "#E8F5EE",
      border: "1px solid #008A4E30", borderRadius: 4, padding: "1px 6px",
    }}>{code}</span>
  );
}

// ---------- HU-05 Validación ----------
function ValidationTab() {
  const required: { key: keyof typeof projects[number]; label: string }[] = [
    { key: "timeCompliance", label: "Tiempo" },
    { key: "costCompliance", label: "Costo" },
    { key: "milestonesCompliance", label: "Hitos" },
    { key: "health", label: "Salud" },
    { key: "phase", label: "Fase" },
    { key: "portfolio", label: "Portafolio" },
  ];
  const rows = projects.map(p => {
    const missing = required.filter(r => p[r.key] === null || p[r.key] === undefined || p[r.key] === "");
    return { p, missing };
  });
  const complete = rows.filter(r => r.missing.length === 0).length;
  return (
    <div style={card}>
      <h3 style={h2}><FileWarning size={14} color="#008A4E" /> Validación de Consistencia <HuTag code="HU-05" /></h3>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, background: "#EAF7EE", padding: 12, borderRadius: 8 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#1F7A3D" }}>{complete}</div>
          <div style={{ fontSize: 11, color: "#5C6F82" }}>Proyectos completos</div>
        </div>
        <div style={{ flex: 1, background: "#FEF6E7", padding: 12, borderRadius: 8 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#A86A00" }}>{projects.length - complete}</div>
          <div style={{ fontSize: 11, color: "#5C6F82" }}>Con campos faltantes / N/A</div>
        </div>
        <div style={{ flex: 1, background: "#E8F5EE", padding: 12, borderRadius: 8 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#008A4E" }}>{projects.length}</div>
          <div style={{ fontSize: 11, color: "#5C6F82" }}>Total proyectos</div>
        </div>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ background: "#F4F6F8", textAlign: "left", color: "#5C6F82" }}>
            <th style={{ padding: 10 }}>Proyecto</th>
            <th style={{ padding: 10 }}>Fase</th>
            <th style={{ padding: 10 }}>Campos faltantes / N/A</th>
            <th style={{ padding: 10 }}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ p, missing }) => (
            <tr key={p.id} style={{ borderTop: "1px solid #F4F6F8" }}>
              <td style={{ padding: 10, fontWeight: 600, color: "#2C3E50" }}>{p.name}</td>
              <td style={{ padding: 10, color: "#5C6F82" }}>{p.phase}</td>
              <td style={{ padding: 10 }}>
                {missing.length === 0
                  ? <span style={{ color: "#5C6F82" }}>—</span>
                  : missing.map(m => (
                      <span key={m.label} style={{
                        display: "inline-block", marginRight: 6, marginBottom: 4,
                        background: "#FEF6E7", color: "#A86A00", padding: "2px 7px",
                        borderRadius: 4, fontSize: 10, fontWeight: 600,
                      }}>{m.label}</span>
                    ))}
              </td>
              <td style={{ padding: 10 }}>
                {missing.length === 0
                  ? <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "#1F7A3D", fontWeight: 600 }}>
                      <CheckCircle2 size={13} /> OK
                    </span>
                  : (["Inicio", "Planeación"].includes(p.phase)
                      ? <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "#A86A00", fontWeight: 600 }}>
                          <Info size={13} /> N/A admitido (HU-07)
                        </span>
                      : <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "#C0392B", fontWeight: 600 }}>
                          <AlertTriangle size={13} /> Revisar
                        </span>)
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- HU-06 Anomalías ----------
type AnomalyStatus = "pending" | "resolved" | "ignored" | "review";

function AnomaliesTab({ onPendingChange }: { onPendingChange: (n: number) => void }) {
  const initial = useMemo(() => {
    const out: { id: string; project: string; type: string; detail: string; sev: keyof typeof SEV; status: AnomalyStatus }[] = [
      { id: "a1", project: "P014 — Modernización Seguros Digitales", type: "Sobrecosto inusual",
        detail: "Presupuesto ejecutado al 112% sobre lo planeado — la desviación supera el umbral del 5% definido por PMO.",
        sev: "high", status: "pending" },
      { id: "a2", project: "P019 — Portal Empresas B2B", type: "Narrativa vs indicador",
        detail: "El proyecto reporta salud 78% pero la narrativa describe 4 desviaciones críticas — revisar coherencia entre números y texto.",
        sev: "medium", status: "pending" },
      { id: "a3", project: "P011 — Plataforma de Pagos Digitales", type: "Deterioro mensual",
        detail: "La salud cayó 11 puntos respecto al mes anterior (84% → 73%) — caída superior al umbral de alerta de 10 puntos.",
        sev: "high", status: "pending" },
      { id: "a4", project: "P007 — Transformación Digital Core Bancario", type: "Cifra sin soporte (HU-54)",
        detail: "La IA detectó referencia a 'ahorro de 8.000 horas' que no encuentra en los datos de origen del período.",
        sev: "medium", status: "pending" },
      { id: "a5", project: "P002 — Implementación CRM Salesforce", type: "Hito vencido sin justificar",
        detail: "Hito 'Migración de leads' vencido el 28-may sin actualización en la bitácora de avance.",
        sev: "low", status: "pending" },
      { id: "a6", project: "P022 — Renovación Cloud", type: "Salud inconsistente",
        detail: "Salud reportada 92% vs promedio de dimensiones 78% — diferencia mayor a 12 puntos.",
        sev: "low", status: "pending" },
    ];
    return out;
  }, []);

  const [items, setItems] = useState(initial);

  const setStatus = (id: string, status: AnomalyStatus) => {
    setItems(prev => {
      const next = prev.map(x => x.id === id ? { ...x, status } : x);
      onPendingChange(next.filter(x => x.status === "pending").length);
      return next;
    });
  };

  const pending = items.filter(i => i.status === "pending");
  const closed = items.filter(i => i.status !== "pending");

  return (
    <div style={card}>
      <h3 style={h2}><ShieldAlert size={14} color="#008A4E" /> Detección Automática de Anomalías <HuTag code="HU-06" /></h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 16px" }}>
        La IA revisa la integridad entre indicadores cuantitativos y narrativas. Cada anomalía debe resolverse, ignorarse o marcarse para revisión humana antes de generar el informe.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <Pill tone="high">{items.filter(i => i.sev === "high" && i.status === "pending").length} Alta</Pill>
        <Pill tone="medium">{items.filter(i => i.sev === "medium" && i.status === "pending").length} Media</Pill>
        <Pill tone="low">{items.filter(i => i.sev === "low" && i.status === "pending").length} Baja</Pill>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#5C6F82", fontWeight: 600 }}>
          {pending.length} pendientes · {closed.length} cerradas
        </span>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {pending.map(f => (
          <div key={f.id} style={{
            border: `1px solid ${SEV[f.sev].border}40`, background: SEV[f.sev].bg + "55",
            borderRadius: 8, padding: 12, display: "flex", gap: 12, alignItems: "flex-start",
          }}>
            <AlertTriangle size={16} color={SEV[f.sev].fg} style={{ marginTop: 2, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: "#2C3E50" }}>{f.type} · {f.project}</div>
                <Pill tone={f.sev}>{SEV[f.sev].label}</Pill>
              </div>
              <div style={{ fontSize: 12, color: "#5C6F82" }}>{f.detail}</div>
              <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                <button
                  onClick={() => setStatus(f.id, "resolved")}
                  style={{
                    fontSize: 11, fontWeight: 600, background: "#008A4E", color: "#fff",
                    border: "none", borderRadius: 6, padding: "4px 12px", cursor: "pointer",
                    display: "inline-flex", alignItems: "center", gap: 4,
                  }}
                >
                  <CheckCircle2 size={12} /> Resolver
                </button>
                <button
                  onClick={() => setStatus(f.id, "ignored")}
                  style={{
                    fontSize: 11, fontWeight: 600, background: "#fff", color: "#5C6F82",
                    border: "1px solid #E2E8F0", borderRadius: 6, padding: "4px 12px", cursor: "pointer",
                    display: "inline-flex", alignItems: "center", gap: 4,
                  }}
                >
                  <XCircle size={12} /> Ignorar
                </button>
                <button
                  onClick={() => setStatus(f.id, "review")}
                  style={{
                    fontSize: 11, fontWeight: 600, background: "#fff", color: "#A86A00",
                    border: "1px solid #F1C40F60", borderRadius: 6, padding: "4px 12px", cursor: "pointer",
                  }}
                >
                  Marcar para revisión humana
                </button>
              </div>
            </div>
          </div>
        ))}

        {pending.length === 0 && (
          <div style={{
            padding: 16, textAlign: "center", color: "#1F7A3D", fontWeight: 600,
            background: "#EAF7EE", borderRadius: 8, border: "1px solid #27AE6040",
          }}>
            ✅ Todas las anomalías resueltas o ignoradas — listo para generar.
          </div>
        )}
      </div>

      {closed.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#5C6F82", textTransform: "uppercase", letterSpacing: 0.05, marginBottom: 8 }}>
            Cerradas en este período
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            {closed.map(f => (
              <div key={f.id} style={{
                padding: "8px 12px", border: "1px solid #E2E8F0", borderRadius: 6,
                display: "flex", alignItems: "center", gap: 10, background: "#F4F6F8",
              }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                  background: f.status === "resolved" ? "#E8F5EE" : f.status === "ignored" ? "#F4F6F8" : "#FEF6E7",
                  color: f.status === "resolved" ? "#008A4E" : f.status === "ignored" ? "#5C6F82" : "#A86A00",
                }}>
                  {f.status === "resolved" ? "Resuelta" : f.status === "ignored" ? "Ignorada" : "En revisión"}
                </span>
                <span style={{ fontSize: 12, color: "#2C3E50", fontWeight: 600 }}>{f.type}</span>
                <span style={{ fontSize: 11, color: "#5C6F82", flex: 1 }}>{f.project}</span>
                <button
                  onClick={() => setStatus(f.id, "pending")}
                  style={{ fontSize: 11, background: "none", border: "none", color: "#3498DB", cursor: "pointer" }}
                >
                  Reabrir
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- HU-21 Riesgos por proveedor ----------
function ProvidersTab() {
  const KEYWORDS = ["proveedor", "tcs", "tercero", "contratista", "vendor", "suministro", "subcontratista"];
  const grouped = useMemo(() => {
    return projects
      .map(p => {
        const items = [...p.risks, p.deviations, p.causes]
          .filter(Boolean)
          .filter(t => KEYWORDS.some(k => t.toLowerCase().includes(k)));
        if (items.length === 0) return null;
        const recurrent = items.some(t => /tcs|proveedor/i.test(t));
        return { project: p.name, portfolio: p.portfolio, items, recurrent, action: p.actions[0] ?? "Sin acción asignada" };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, []);

  const [expanded, setExpanded] = useState<string | null>(grouped[0]?.project ?? null);

  return (
    <div style={card}>
      <h3 style={h2}><Truck size={14} color="#008A4E" /> Riesgos por Dependencia de Proveedores <HuTag code="HU-21" /></h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 16px" }}>
        Detección automática de menciones a proveedores, terceros y suministro. Las menciones múltiples de un mismo proyecto se agrupan; expanda para ver el detalle.
      </p>

      <div style={{ display: "grid", gap: 8 }}>
        {grouped.map(g => {
          const open = expanded === g.project;
          return (
            <div key={g.project} style={{
              border: "1px solid #E2E8F0", borderRadius: 8, background: "#fff", overflow: "hidden",
            }}>
              <div
                onClick={() => setExpanded(open ? null : g.project)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                  cursor: "pointer", background: open ? "#F4F6F8" : "#fff",
                }}
              >
                {open ? <ChevronDown size={16} color="#5C6F82" /> : <ChevronRight size={16} color="#5C6F82" />}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#2C3E50" }}>{g.project}</div>
                  <div style={{ fontSize: 11, color: "#5C6F82" }}>{g.portfolio} · {g.items.length} mención{g.items.length > 1 ? "es" : ""} detectada{g.items.length > 1 ? "s" : ""}</div>
                </div>
                {g.items.length > 1 && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, background: "#EBF5FB", color: "#3498DB",
                    padding: "2px 8px", borderRadius: 20, border: "1px solid #3498DB30",
                  }}>{g.items.length} agrupadas</span>
                )}
                {g.recurrent ? <Pill tone="high">Recurrente</Pill> : <Pill tone="low">Aislada</Pill>}
              </div>
              {open && (
                <div style={{ padding: "10px 14px 14px 38px", borderTop: "1px solid #F4F6F8" }}>
                  <div style={{ display: "grid", gap: 8, marginBottom: 10 }}>
                    {g.items.map((t, i) => (
                      <div key={i} style={{
                        fontSize: 12, color: "#2C3E50", padding: "8px 10px",
                        background: "#F9FBFC", border: "1px solid #E2E8F0", borderRadius: 6,
                      }}>
                        <span style={{ fontWeight: 700, color: "#5C6F82", marginRight: 6 }}>#{i + 1}</span>
                        {t}
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: "#5C6F82" }}>
                    <b>Acción asociada:</b> {g.action}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {grouped.length === 0 && (
          <div style={{ padding: 16, textAlign: "center", color: "#5C6F82", fontSize: 12 }}>
            Sin menciones de proveedor detectadas.
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- HU-36 Enlaces ----------
function LinksTab() {
  const [links, setLinks] = useState([
    { id: 1, portfolio: "Estratégico", label: "Indicadores detallados — Portafolio Estratégico", url: "https://intranet.coomeva.com/pmo/2025-05/estrategico/indicadores", status: "ok" },
    { id: 2, portfolio: "Estratégico", label: "Actividades y logros — Estratégico", url: "https://intranet.coomeva.com/pmo/2025-05/estrategico/actividades", status: "ok" },
    { id: 3, portfolio: "Empresas", label: "Indicadores detallados — Portafolio Empresas", url: "https://intranet.coomeva.com/pmo/2025-05/empresas/indicadores", status: "ok" },
    { id: 4, portfolio: "Empresas", label: "Anexo técnico — Hitos Empresas", url: "https://intranet.coomeva.com/pmo/2025-05/empresas/anexo", status: "warn" },
    { id: 5, portfolio: "Global",    label: "Glosario corporativo de siglas",                   url: "https://intranet.coomeva.com/glosario", status: "broken" },
  ]);
  const [revalidating, setRevalidating] = useState(false);

  const [revalidatingSingle, setRevalidatingSingle] = useState<number | null>(null);

  const revalidateAll = () => {
    setRevalidating(true);
    // TODO: POST /api/links/revalidate-all
    setTimeout(() => {
      setLinks(prev => prev.map(l => ({ ...l, status: l.id === 5 ? "broken" : "ok" })));
      setRevalidating(false);
      toast.success("Revalidación completada");
    }, 1200);
  };

  const revalidateSingle = (id: number) => {
    setRevalidatingSingle(id);
    // TODO: POST /api/links/revalidate?id={id}
    setTimeout(() => {
      setLinks(prev => prev.map(l => l.id === id ? { ...l, status: l.id === 5 ? "broken" : "ok" } : l));
      setRevalidatingSingle(null);
      const link = links.find(l => l.id === id);
      toast.success(`Enlace «${link?.label ?? id}» revalidado`);
    }, 700);
  };

  const icon = (s: string) =>
    s === "ok"     ? <CheckCircle2 size={14} color="#1F7A3D" /> :
    s === "warn"   ? <AlertTriangle size={14} color="#A86A00" /> :
                     <XCircle size={14} color="#C0392B" />;
  return (
    <div style={card}>
      <h3 style={h2}><LinkIcon size={14} color="#008A4E" /> Enlaces y Anexos del Informe <HuTag code="HU-36" /><HuTag code="HU-37" /></h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 16px" }}>
        Verificación periódica de enlaces incluidos en el informe ejecutivo. Los enlaces marcados como inválidos no se inyectarán en la versión publicada.
      </p>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: "#5C6F82" }}>
          {links.filter(l => l.status === "ok").length} OK · {links.filter(l => l.status === "warn").length} con advertencia · {links.filter(l => l.status === "broken").length} rotos
        </div>
        <button
          onClick={revalidateAll}
          disabled={revalidating}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "#008A4E", color: "#fff", border: "none",
            borderRadius: 6, padding: "7px 14px", cursor: revalidating ? "wait" : "pointer",
            fontSize: 12, fontWeight: 700, opacity: revalidating ? 0.7 : 1,
          }}
        >
          <RefreshCw size={13} style={revalidating ? { animation: "spinL 1s linear infinite" } : undefined} />
          {revalidating ? "Revalidando…" : "Revalidar todos"}
        </button>
        <style>{`@keyframes spinL { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        {links.map(l => (
          <div key={l.id} style={{
            display: "flex", alignItems: "center", gap: 12, padding: 12,
            border: "1px solid #E2E8F0", borderRadius: 8, background: "#fff",
          }}>
            {icon(l.status)}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{l.label}</div>
              <div style={{ fontSize: 11, color: "#5C6F82" }}>{l.url}</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#5C6F82" }}>{l.portfolio}</span>
            <button
              onClick={() => revalidateSingle(l.id)}
              disabled={revalidatingSingle === l.id}
              style={{
                fontSize: 11, background: "#fff", border: "1px solid #E2E8F0",
                borderRadius: 6, padding: "4px 10px",
                cursor: revalidatingSingle === l.id ? "wait" : "pointer",
                color: "#2C3E50", opacity: revalidatingSingle === l.id ? 0.6 : 1,
              }}
            >
              {revalidatingSingle === l.id ? "…" : "Revalidar"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- HU-56 Bitácora ----------
function ErrorsTab() {
  const log = [
    { id: 1, ts: "2025-05-31 08:14", level: "info",  module: "Ingesta",      msg: "Carga mensual completada (24 proyectos)" },
    { id: 2, ts: "2025-05-31 08:15", level: "warn",  module: "Validación",   msg: "3 proyectos en planeación con tiempo en N/A (admitido por HU-07)" },
    { id: 3, ts: "2025-05-31 08:22", level: "error", module: "Cálculo",      msg: "Falla momentánea recalculando salud P017 — reintento OK" },
    { id: 4, ts: "2025-05-31 09:01", level: "warn",  module: "Narrativa IA", msg: "P011: la IA evitó cifra no soportada por dato fuente (HU-54)" },
    { id: 5, ts: "2025-05-31 09:30", level: "error", module: "Exportación",  msg: "Plantilla Word: imagen embebida con peso > 2 MB optimizada" },
  ];
  const color = (l: string) => l === "error" ? "#C0392B" : l === "warn" ? "#A86A00" : "#1F7A3D";
  return (
    <div style={card}>
      <h3 style={h2}><Bug size={14} color="#008A4E" /> Bitácora de Errores del Sistema <HuTag code="HU-56" /></h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 16px" }}>
        Registro inmutable de eventos de generación, cálculo y exportación. Disponible para soporte y auditoría.
      </p>
      <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 12 }}>
        {log.map(e => (
          <div key={e.id} style={{
            display: "grid", gridTemplateColumns: "150px 70px 110px 1fr",
            gap: 10, padding: "8px 0", borderBottom: "1px solid #F4F6F8",
          }}>
            <span style={{ color: "#5C6F82" }}>{e.ts}</span>
            <span style={{ color: color(e.level), fontWeight: 700, textTransform: "uppercase" }}>{e.level}</span>
            <span style={{ color: "#2C3E50" }}>{e.module}</span>
            <span style={{ color: "#2C3E50" }}>{e.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


function PeriodBanner({ pending }: { pending: number }) {
  const ok = pending === 0;
  const bg = ok ? "#E8F5EE" : "#FEF6E7";
  const fg = ok ? "#008A4E" : "#A86A00";
  const border = ok ? "#008A4E" : "#F1C40F";
  return (
    <div style={{
      background: bg, border: `1px solid ${border}`, borderRadius: 10,
      padding: "12px 18px", marginBottom: 20,
      display: "flex", alignItems: "center", gap: 12,
    }}>
      {ok
        ? <CheckCircle2 size={20} color={fg} />
        : <AlertTriangle size={20} color={fg} />}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: fg }}>
          {ok ? "✅ Listo para generar informe" : `⚠️ ${pending} anomalías pendientes de resolución`}
        </div>
        <div style={{ fontSize: 11, color: "#5C6F82" }}>
          Período: Mayo 2025 · Validación, anomalías y enlaces revisados antes de habilitar la publicación
        </div>
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color: fg, background: "#fff", padding: "4px 10px", borderRadius: 20, border: `1px solid ${border}` }}>
        {ok ? "Operación verde" : "Acción requerida"}
      </span>
    </div>
  );
}

export function DataQualityOperations() {
  const [tab, setTab] = useState<TabId>("validation");
  const [pendingAnomalies, setPendingAnomalies] = useState(2);

  return (
    <div style={{ padding: 24, maxWidth: 1280, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", marginBottom: 6 }}>
        Calidad de Datos y Operación
      </h1>
      <p style={{ fontSize: 13, color: "#5C6F82", margin: "0 0 16px" }}>
        Ingesta, validación, anomalías, dependencias de proveedor, enlaces y bitácora — HU-01, HU-05, HU-06, HU-21, HU-36, HU-56
      </p>

      <PeriodBanner pending={pendingAnomalies} />

      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {TABS.map(t => {
          const Icon = t.icon;
          const active = t.id === tab;
          return (
            <button
              key={t.id} onClick={() => setTab(t.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 14px", borderRadius: 8, cursor: "pointer",
                background: active ? "#008A4E" : "#fff",
                color: active ? "#fff" : "#5C6F82",
                border: `1px solid ${active ? "#008A4E" : "#E2E8F0"}`,
                fontSize: 12, fontWeight: 600,
              }}
            >
              <Icon size={13} />
              {t.label}
              <span style={{
                fontSize: 9, fontWeight: 700,
                background: active ? "#ffffff30" : "#E8F5EE",
                color: active ? "#fff" : "#008A4E",
                padding: "1px 5px", borderRadius: 4, marginLeft: 2,
              }}>{t.hu}</span>
            </button>
          );
        })}
      </div>

      {tab === "validation" && <ValidationTab />}
      {tab === "anomalies"  && <AnomaliesTab onPendingChange={setPendingAnomalies} />}
      {tab === "providers"  && <ProvidersTab />}
      {tab === "links"      && <LinksTab />}
      {tab === "errors"     && <ErrorsTab />}
    </div>
  );
}
