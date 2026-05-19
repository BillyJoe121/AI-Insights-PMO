import { useState } from "react";
import {
  Shield, History, MessageSquare, Lock, Unlock, CheckCircle,
  Clock, AlertTriangle, User, GitCompare, Eye, FileText, X,
} from "lucide-react";
import { reportVersionHistory, committeeObservations, type ReportVersion, type CommitteeObservation } from "../data/monthlyBudget";
import { toast } from "sonner";

function StatusBadge({ status }: { status: ReportVersion["status"] }) {
  const meta = {
    draft: { label: "Borrador", color: "#5C6F82", bg: "#F4F6F8" },
    review: { label: "En Revisión", color: "#F39C12", bg: "#FEF3E2" },
    approved: { label: "Aprobado", color: "#008A4E", bg: "#E8F5EE" },
    published: { label: "Publicado", color: "#3498DB", bg: "#EBF5FB" },
  }[status];
  return (
    <span style={{
      fontSize: 11, color: meta.color, background: meta.bg,
      padding: "2px 10px", borderRadius: 20, fontWeight: 600,
      border: `1px solid ${meta.color}40`,
    }}>
      {meta.label}
    </span>
  );
}

function VersionModal({ version, onClose }: { version: ReportVersion; onClose: () => void }) {
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 14, width: 560, boxShadow: "0 20px 60px rgba(0,0,0,0.2)", overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 16, color: "#2C3E50", margin: 0 }}>
            {version.id} — {version.period}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#5C6F82" }}><X size={18} /></button>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {[
              { label: "Estado", value: <StatusBadge status={version.status} /> },
              { label: "Salud del portafolio", value: <span style={{ fontSize: 16, fontWeight: 700, color: version.health >= 85 ? "#008A4E" : "#F39C12", fontFamily: "Montserrat" }}>{version.health}%</span> },
              { label: "Creado", value: version.createdAt },
              { label: "Secciones", value: String(version.sections) },
              { label: "Aprobado por", value: version.approvedBy ?? "—" },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: 11, color: "#5C6F82", marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{item.value}</div>
              </div>
            ))}
          </div>
          {version.notes && (
            <div style={{ padding: 14, background: "#F4F6F8", borderRadius: 8, fontSize: 13, color: "#5C6F82", lineHeight: 1.6, fontStyle: "italic" }}>
              {version.notes}
            </div>
          )}
          {version.status === "published" && (
            <div style={{ marginTop: 14, padding: "10px 14px", background: "#E8F5EE", borderRadius: 8, fontSize: 12, color: "#008A4E", display: "flex", alignItems: "center", gap: 6 }}>
              <Lock size={13} /> Este informe está publicado y es inmutable. Para corregir, genere una nueva versión.
            </div>
          )}
        </div>
        <div style={{ padding: "14px 24px", borderTop: "1px solid #E2E8F0", display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button
            onClick={onClose}
            style={{ padding: "8px 18px", border: "1px solid #E2E8F0", borderRadius: 8, background: "#fff", fontSize: 12, cursor: "pointer", color: "#5C6F82" }}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

function EditVersionModal({ version, onClose, onSave }: { version: ReportVersion; onClose: () => void; onSave: (notes: string) => void }) {
  const [notes, setNotes] = useState(version.notes ?? "");

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 14, width: 540, boxShadow: "0 20px 60px rgba(0,0,0,0.2)", overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 16, color: "#2C3E50", margin: 0 }}>
            Editar Borrador — {version.id}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#5C6F82" }}><X size={18} /></button>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50", marginBottom: 8 }}>Notas del período</div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notas de revisión o contexto adicional..."
            style={{ width: "100%", minHeight: 100, border: "1px solid #E2E8F0", borderRadius: 8, padding: "10px 12px", fontSize: 13, color: "#2C3E50", lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }}
          />
          <div style={{ marginTop: 10, padding: "8px 12px", background: "#EBF5FB", borderRadius: 6, fontSize: 11, color: "#3498DB" }}>
            {/* TODO: when backend is ready, PUT /api/versions/{version.id} with { notes, status } */}
            Los cambios se guardarán en el historial de auditoría (HU-52)
          </div>
        </div>
        <div style={{ padding: "14px 24px", borderTop: "1px solid #E2E8F0", display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button onClick={onClose} style={{ padding: "8px 18px", border: "1px solid #E2E8F0", borderRadius: 8, background: "#fff", fontSize: 12, cursor: "pointer", color: "#5C6F82" }}>
            Cancelar
          </button>
          <button
            onClick={() => { onSave(notes); onClose(); }}
            style={{ padding: "8px 18px", background: "#008A4E", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
}

function ObservationCard({ obs, onStatusChange }: { obs: CommitteeObservation; onStatusChange: (id: string, status: CommitteeObservation["status"]) => void }) {
  const [expanded, setExpanded] = useState(false);
  const statusMeta = {
    pending: { label: "Pendiente", color: "#F39C12", icon: Clock },
    incorporated: { label: "Incorporada", color: "#008A4E", icon: CheckCircle },
    dismissed: { label: "Descartada", color: "#5C6F82", icon: AlertTriangle },
  }[obs.status];
  const Icon = statusMeta.icon;

  return (
    <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #E2E8F0", overflow: "hidden", marginBottom: 8 }}>
      <div
        style={{ padding: "14px 18px", display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer" }}
        onClick={() => setExpanded(!expanded)}
      >
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F4F6F8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 12, fontWeight: 700, color: "#5C6F82" }}>
          {obs.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{obs.author}</span>
            <span style={{ fontSize: 11, color: "#5C6F82" }}>({obs.role})</span>
            <span style={{ fontSize: 11, color: "#5C6F82", background: "#EBF5FB", padding: "1px 8px", borderRadius: 4 }}>{obs.section}</span>
            <StatusBadge status={obs.status === "incorporated" ? "published" : obs.status === "pending" ? "review" : "draft"} />
          </div>
          <p style={{ fontSize: 12, color: "#5C6F82", lineHeight: 1.6, margin: 0 }}>{obs.observation}</p>
        </div>
        <div style={{ fontSize: 11, color: "#5C6F82", whiteSpace: "nowrap" }}>{obs.date.split(" ")[0]}</div>
      </div>
      {expanded && (
        <div style={{ padding: "12px 18px", background: "#F4F6F8", borderTop: "1px solid #E2E8F0" }}>
          {obs.aiSuggestion != null && (
            <div style={{ padding: "10px 14px", background: "#F0FBF5", borderRadius: 8, marginBottom: 10, display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#008A4E", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 11, color: "#fff", fontWeight: 700 }}>IA</span>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#008A4E", marginBottom: 3 }}>Sugerencia IA para próximo informe (HU-45, HU-55)</div>
                <div style={{ fontSize: 12, color: "#5C6F82", lineHeight: 1.6 }}>{obs.aiSuggestion}</div>
              </div>
            </div>
          )}
          {obs.status === "pending" && (
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => { onStatusChange(obs.id, "incorporated"); toast.success("Observación marcada como incorporada"); }}
                style={{ padding: "5px 12px", background: "#008A4E", color: "#fff", border: "none", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer" }}
              >
                ✓ Incorporar
              </button>
              <button
                onClick={() => { onStatusChange(obs.id, "dismissed"); toast.info("Observación descartada"); }}
                style={{ padding: "5px 12px", background: "#fff", color: "#5C6F82", border: "1px solid #E2E8F0", borderRadius: 6, fontSize: 11, cursor: "pointer" }}
              >
                Descartar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function GovernanceView() {
  const [activeTab, setActiveTab] = useState<"versions" | "observations" | "audit">("versions");
  const [compareMode, setCompareMode] = useState(false);
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);
  const [viewingVersion, setViewingVersion] = useState<ReportVersion | null>(null);
  const [editingVersion, setEditingVersion] = useState<ReportVersion | null>(null);
  const [versionNotes, setVersionNotes] = useState<Record<string, string>>({});
  const [observations, setObservations] = useState<CommitteeObservation[]>(committeeObservations);
  const [obsFilter, setObsFilter] = useState<"Todas" | "pending" | "incorporated">("Todas");
  const [newObs, setNewObs] = useState({ author: "", section: "", observation: "" });

  const toggleVersionSelect = (id: string) => {
    setSelectedVersions((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  };

  const handleObsStatusChange = (id: string, status: CommitteeObservation["status"]) => {
    setObservations((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
  };

  const registerObservation = () => {
    if (!newObs.author.trim() || !newObs.observation.trim()) {
      toast.error("Autor y observación son requeridos");
      return;
    }
    const entry: CommitteeObservation = {
      id: `OBS-${Date.now()}`,
      reportId: "RPT-2025-05",
      author: newObs.author,
      role: "Comité",
      section: newObs.section || "General",
      observation: newObs.observation,
      date: new Date().toLocaleString("es-CO"),
      status: "pending",
    };
    setObservations((prev) => [entry, ...prev]);
    setNewObs({ author: "", section: "", observation: "" });
    toast.success("Observación registrada correctamente");
    // TODO: POST /api/governance/observations with entry
  };

  const auditLog = [
    { action: "Informe RPT-2025-05 generado", user: "Sistema IA", time: "2025-05-15 09:02", type: "ai" },
    { action: "Sección 'Riesgos y Novedades' editada", user: "Jefe PMO", time: "2025-05-16 11:30", type: "human" },
    { action: "Sección 'Introducción Ejecutiva' aprobada", user: "Jefe PMO", time: "2025-05-16 11:45", type: "approval" },
    { action: "Sección 'Análisis Portafolio Estratégico' aprobada", user: "Jefe PMO", time: "2025-05-16 12:10", type: "approval" },
    { action: "Observación agregada por Jefe PMO", user: "Jefe PMO", time: "2025-05-16 14:00", type: "observation" },
    { action: "Informe RPT-2025-04 publicado", user: "Jefe PMO", time: "2025-04-16 14:20", type: "publish" },
    { action: "Informe RPT-2025-04 aprobado", user: "Jefe PMO", time: "2025-04-16 14:15", type: "approval" },
    { action: "Observación OBS-001 incorporada al informe", user: "Analista PMO", time: "2025-04-16 10:00", type: "human" },
  ];

  const filteredObs = obsFilter === "Todas" ? observations : observations.filter((o) => o.status === obsFilter);

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
      {/* Modals */}
      {viewingVersion && <VersionModal version={{ ...viewingVersion, notes: versionNotes[viewingVersion.id] ?? viewingVersion.notes }} onClose={() => setViewingVersion(null)} />}
      {editingVersion && (
        <EditVersionModal
          version={{ ...editingVersion, notes: versionNotes[editingVersion.id] ?? editingVersion.notes }}
          onClose={() => setEditingVersion(null)}
          onSave={(notes) => {
            setVersionNotes((prev) => ({ ...prev, [editingVersion.id]: notes }));
            toast.success(`Borrador ${editingVersion.id} actualizado`);
            // TODO: PUT /api/versions/${editingVersion.id}
          }}
        />
      )}

      {/* Header */}
      <div>
        <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", margin: 0, display: "flex", alignItems: "center", gap: 10 }}>
          <Shield size={24} color="#008A4E" />
          Gobierno, Trazabilidad y Auditoría
        </h1>
        <p style={{ fontSize: 13, color: "#5C6F82", margin: "4px 0 0" }}>
          Versionamiento de informes, observaciones de comité y bitácora de auditoría — HU-43 a HU-45, HU-51 a HU-52
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "Versiones Archivadas", value: reportVersionHistory.length, icon: History, color: "#3498DB" },
          { label: "Publicados", value: reportVersionHistory.filter((v) => v.status === "published").length, icon: CheckCircle, color: "#008A4E" },
          { label: "Observaciones Totales", value: observations.length, icon: MessageSquare, color: "#F39C12" },
          { label: "Incorporadas", value: observations.filter((o) => o.status === "incorporated").length, icon: Shield, color: "#81BD01" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: "1px solid #E2E8F0", boxShadow: "0 4px 12px rgba(0,0,0,0.04)", display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${stat.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} color={stat.color} />
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#2C3E50", fontFamily: "Montserrat, sans-serif", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "#5C6F82", marginTop: 2 }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", borderBottom: "1px solid #E2E8F0" }}>
          {[
            { key: "versions", label: "Historial de Versiones", icon: History },
            { key: "observations", label: "Observaciones de Comité", icon: MessageSquare },
            { key: "audit", label: "Bitácora de Auditoría", icon: Shield },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                style={{
                  flex: 1, padding: "14px 16px", border: "none",
                  borderBottom: activeTab === tab.key ? "2px solid #008A4E" : "2px solid transparent",
                  background: activeTab === tab.key ? "#F0FBF5" : "transparent",
                  cursor: "pointer", fontSize: 13,
                  fontWeight: activeTab === tab.key ? 700 : 400,
                  color: activeTab === tab.key ? "#008A4E" : "#5C6F82",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div style={{ padding: 24 }}>
          {/* Tab: Version History (HU-44) */}
          {activeTab === "versions" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 13, color: "#5C6F82" }}>
                  {reportVersionHistory.length} versiones archivadas · Las publicadas están bloqueadas para edición
                </span>
                <button
                  onClick={() => { setCompareMode(!compareMode); setSelectedVersions([]); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "7px 14px",
                    border: `1px solid ${compareMode ? "#008A4E" : "#E2E8F0"}`,
                    borderRadius: 8,
                    background: compareMode ? "#E8F5EE" : "#fff",
                    cursor: "pointer", fontSize: 12,
                    color: compareMode ? "#008A4E" : "#5C6F82",
                    fontWeight: compareMode ? 700 : 400,
                  }}
                >
                  <GitCompare size={13} />
                  {compareMode ? `Comparar (${selectedVersions.length}/2 seleccionados)` : "Modo Comparación (HU-44)"}
                </button>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F4F6F8", borderBottom: "1px solid #E2E8F0" }}>
                    {["", "ID Versión", "Período", "Creado", "Aprobado por", "Estado", "Salud", "Acciones"].map((col, i) => (
                      <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reportVersionHistory.map((v) => (
                    <tr key={v.id} style={{ borderBottom: "1px solid #E2E8F0" }}>
                      <td style={{ padding: "12px 14px" }}>
                        {compareMode && (
                          <input
                            type="checkbox"
                            checked={selectedVersions.includes(v.id)}
                            onChange={() => toggleVersionSelect(v.id)}
                            disabled={!selectedVersions.includes(v.id) && selectedVersions.length >= 2}
                            style={{ accentColor: "#008A4E" }}
                          />
                        )}
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: 12, fontWeight: 700, color: "#2C3E50", fontFamily: "monospace" }}>{v.id}</td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#2C3E50", fontWeight: 600 }}>{v.period}</td>
                      <td style={{ padding: "12px 14px", fontSize: 12, color: "#5C6F82" }}>{v.createdAt}</td>
                      <td style={{ padding: "12px 14px" }}>
                        {v.approvedBy ? (
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#E8F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#008A4E" }}>JP</div>
                            <span style={{ fontSize: 12, color: "#5C6F82" }}>{v.approvedBy}</span>
                          </div>
                        ) : (
                          <span style={{ fontSize: 12, color: "#5C6F82" }}>—</span>
                        )}
                      </td>
                      <td style={{ padding: "12px 14px" }}><StatusBadge status={v.status} /></td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: v.health >= 85 ? "#008A4E" : v.health >= 70 ? "#F39C12" : "#E74C3C", fontFamily: "Montserrat, sans-serif" }}>
                          {v.health}%
                        </span>
                      </td>
                      <td style={{ padding: "12px 14px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            onClick={() => setViewingVersion(v)}
                            style={{ padding: "4px 10px", border: "1px solid #E2E8F0", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 11, color: "#5C6F82", display: "flex", alignItems: "center", gap: 4 }}
                          >
                            <Eye size={11} /> Ver
                          </button>
                          {v.status === "published" ? (
                            <span style={{ padding: "4px 8px", fontSize: 11, color: "#5C6F82", display: "flex", alignItems: "center", gap: 3 }}>
                              <Lock size={11} /> Bloqueado
                            </span>
                          ) : (
                            <button
                              onClick={() => setEditingVersion(v)}
                              style={{ padding: "4px 10px", border: "1px solid #F39C12", borderRadius: 6, background: "#FEF3E2", cursor: "pointer", fontSize: 11, color: "#F39C12", display: "flex", alignItems: "center", gap: 4 }}
                            >
                              <Unlock size={11} /> Editar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {compareMode && selectedVersions.length === 2 && (
                <div style={{ marginTop: 16, padding: "14px 18px", background: "#EBF5FB", borderRadius: 10, border: "1px solid #3498DB30" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#3498DB", marginBottom: 8 }}>Comparando: {selectedVersions.join(" vs ")}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {selectedVersions.map((id) => {
                      const v = reportVersionHistory.find((r) => r.id === id)!;
                      return (
                        <div key={id} style={{ background: "#fff", borderRadius: 8, padding: "12px 16px" }}>
                          <div style={{ fontSize: 12, fontWeight: 700, color: "#2C3E50", marginBottom: 4 }}>{v.id} — {v.period}</div>
                          <div style={{ fontSize: 12, color: "#5C6F82" }}>Salud: <b style={{ color: v.health >= 85 ? "#008A4E" : "#F39C12" }}>{v.health}%</b></div>
                          <div style={{ fontSize: 12, color: "#5C6F82" }}>Secciones: {v.sections}</div>
                          <div style={{ fontSize: 12, color: "#5C6F82" }}>Estado: {v.status}</div>
                          <div style={{ fontSize: 12, color: "#5C6F82", marginTop: 4, fontStyle: "italic" }}>{versionNotes[v.id] ?? v.notes}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab: Observations (HU-45) */}
          {activeTab === "observations" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 13, color: "#5C6F82" }}>
                  {observations.filter((o) => o.status === "pending").length} pendientes de incorporar en próximo informe
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  {(["Todas", "pending", "incorporated"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setObsFilter(f)}
                      style={{
                        padding: "4px 12px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                        border: `1px solid ${obsFilter === f ? "#008A4E" : "#E2E8F0"}`,
                        background: obsFilter === f ? "#E8F5EE" : "#fff",
                        color: obsFilter === f ? "#008A4E" : "#5C6F82",
                        fontWeight: obsFilter === f ? 700 : 400,
                      }}
                    >
                      {f === "Todas" ? "Todas" : f === "pending" ? "Pendientes" : "Incorporadas"}
                    </button>
                  ))}
                </div>
              </div>
              {filteredObs.map((obs) => (
                <ObservationCard key={obs.id} obs={obs} onStatusChange={handleObsStatusChange} />
              ))}

              {/* New Observation Form */}
              <div style={{ marginTop: 16, padding: 16, background: "#F4F6F8", borderRadius: 10, border: "1px dashed #E2E8F0" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
                  <MessageSquare size={14} color="#5C6F82" />
                  Nueva Observación de Comité
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                  <input
                    placeholder="Autor *"
                    value={newObs.author}
                    onChange={(e) => setNewObs((p) => ({ ...p, author: e.target.value }))}
                    style={{ border: "1px solid #E2E8F0", borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#2C3E50" }}
                  />
                  <input
                    placeholder="Sección afectada"
                    value={newObs.section}
                    onChange={(e) => setNewObs((p) => ({ ...p, section: e.target.value }))}
                    style={{ border: "1px solid #E2E8F0", borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#2C3E50" }}
                  />
                </div>
                <textarea
                  placeholder="Observación del comité... *"
                  value={newObs.observation}
                  onChange={(e) => setNewObs((p) => ({ ...p, observation: e.target.value }))}
                  style={{ width: "100%", minHeight: 70, border: "1px solid #E2E8F0", borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#2C3E50", resize: "vertical", boxSizing: "border-box", marginBottom: 10 }}
                />
                <button
                  onClick={registerObservation}
                  style={{ padding: "8px 18px", background: "#008A4E", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                >
                  Registrar Observación
                </button>
              </div>
            </div>
          )}

          {/* Tab: Audit Log (HU-52) */}
          {activeTab === "audit" && (
            <div>
              <div style={{ fontSize: 13, color: "#5C6F82", marginBottom: 16 }}>
                Registro inmutable de acciones sobre informes — HU-52 (Trazabilidad de cambios)
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {auditLog.map((entry, i) => {
                  const typeColor = {
                    ai: "#3498DB", human: "#008A4E", approval: "#81BD01",
                    observation: "#F39C12", publish: "#9B59B6",
                  }[entry.type] ?? "#5C6F82";
                  const TypeIcon = {
                    ai: FileText, human: User, approval: CheckCircle,
                    observation: MessageSquare, publish: Shield,
                  }[entry.type] ?? FileText;
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex", gap: 14, padding: "12px 0",
                        borderBottom: i < auditLog.length - 1 ? "1px solid #F4F6F8" : "none",
                        alignItems: "flex-start",
                      }}
                    >
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: `${typeColor}18`, border: `2px solid ${typeColor}40`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, marginTop: 2,
                      }}>
                        <TypeIcon size={14} color={typeColor} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: 13, color: "#2C3E50" }}>{entry.action}</span>
                        <div style={{ display: "flex", gap: 10, marginTop: 3 }}>
                          <span style={{ fontSize: 11, color: "#5C6F82" }}>por {entry.user}</span>
                          <span style={{ fontSize: 11, color: "#5C6F82" }}>·</span>
                          <span style={{ fontSize: 11, color: "#5C6F82" }}>{entry.time}</span>
                        </div>
                      </div>
                      <span style={{
                        fontSize: 10, color: typeColor, background: `${typeColor}18`,
                        padding: "2px 8px", borderRadius: 20, fontWeight: 600, textTransform: "capitalize",
                      }}>
                        {entry.type === "ai" ? "IA" : entry.type}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
