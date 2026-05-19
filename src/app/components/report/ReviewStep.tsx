import { useState } from "react";
import { AlertTriangle, FileOutput, Paperclip } from "lucide-react";
import { COLOR, FONT_HEAD } from "../../shared/tokens";
import { SectionReviewCard } from "./SectionReviewCard";
import type { ReportSection } from "./types";

interface Props {
  sections: ReportSection[];
  setSections: (updater: (prev: ReportSection[]) => ReportSection[]) => void;
  observations: string;
  setObservations: (v: string) => void;
  onGoToExport: () => void;
}

export function ReviewStep({ sections, setSections, observations, setObservations, onGoToExport }: Props) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const enabledCount = sections.filter((s) => s.enabled).length;
  const approvedCount = sections.filter((s) => s.enabled && s.approved).length;
  const coherenceIssues = sections.filter((s) => s.coherenceOk === null || s.coherenceOk === false);
  const allApproved = enabledCount > 0 && approvedCount === enabledCount;

  const approve = (id: string) => setSections((prev) => prev.map((s) => s.id === id ? { ...s, approved: true } : s));
  const reopen  = (id: string) => setSections((prev) => prev.map((s) => s.id === id ? { ...s, approved: false } : s));
  const toggleEnabled = (id: string) =>
    setSections((prev) => prev.map((s) => s.id === id && !s.required ? { ...s, enabled: !s.enabled } : s));
  const saveEdit = (id: string, content: string) =>
    setSections((prev) => prev.map((s) => s.id === id ? { ...s, editedContent: content, source: "human", approved: false } : s));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{
        background: "#fff", borderRadius: 12, padding: "14px 20px",
        border: `1px solid ${COLOR.border}`, display: "flex", alignItems: "center", gap: 16,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: COLOR.ink }}>
              Secciones aprobadas: {approvedCount} / {enabledCount}
            </span>
            {coherenceIssues.length > 0 && (
              <span style={{ fontSize: 12, color: COLOR.warn, display: "flex", alignItems: "center", gap: 4 }}>
                <AlertTriangle size={13} />
                {coherenceIssues.length} alerta{coherenceIssues.length > 1 ? "s" : ""} de coherencia (HU-40)
              </span>
            )}
          </div>
          <div style={{ height: 6, borderRadius: 3, background: COLOR.border, overflow: "hidden" }}>
            <div style={{
              width: `${(approvedCount / Math.max(enabledCount, 1)) * 100}%`, height: "100%",
              background: allApproved ? COLOR.primary : COLOR.primaryLime, transition: "width 0.3s",
            }} />
          </div>
        </div>
        {allApproved && (
          <button
            onClick={onGoToExport}
            style={{
              padding: "8px 18px", background: COLOR.primary, color: "#fff",
              border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_HEAD,
            }}
          >
            <FileOutput size={15} />
            Ir a Exportar
          </button>
        )}
      </div>

      {sections.map((section) => (
        <SectionReviewCard
          key={section.id}
          section={section}
          expanded={expandedSection === section.id}
          onToggleExpand={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
          onToggleEnabled={() => toggleEnabled(section.id)}
          onApprove={() => approve(section.id)}
          onReopen={() => reopen(section.id)}
          onSaveEdit={(c) => saveEdit(section.id, c)}
        />
      ))}

      <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLOR.border}` }}>
        <h3 style={{
          fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14, color: COLOR.ink,
          margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8,
        }}>
          <Paperclip size={14} color={COLOR.inkMuted} />
          Observaciones para Próximos Informes (HU-45)
        </h3>
        <textarea
          placeholder="Capture observaciones del comité para incorporar en la siguiente edición..."
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          style={{
            width: "100%", minHeight: 80,
            border: `1px solid ${COLOR.border}`, borderRadius: 8,
            padding: "10px 12px", fontSize: 13, color: COLOR.ink,
            lineHeight: 1.6, resize: "vertical", boxSizing: "border-box",
          }}
        />
      </div>
    </div>
  );
}
