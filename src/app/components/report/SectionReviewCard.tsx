import { useState } from "react";
import {
  AlertTriangle, AlertCircle, Edit3, Lock, Unlock, ShieldCheck,
  ChevronUp, ChevronDown, Save,
} from "lucide-react";
import { COLOR } from "../../shared/tokens";
import { SourceBadge } from "./SourceBadge";
import type { ReportSection } from "./types";

interface Props {
  section: ReportSection;
  expanded: boolean;
  onToggleExpand: () => void;
  onToggleEnabled: () => void;
  onApprove: () => void;
  onReopen: () => void;
  onSaveEdit: (content: string) => void;
}

function CoherenceAlert({ note }: { note: string }) {
  return (
    <div style={{
      padding: "10px 14px", background: COLOR.warnBg, borderRadius: 8,
      border: `1px solid ${COLOR.warn}40`,
      display: "flex", gap: 8, alignItems: "flex-start",
    }}>
      <AlertTriangle size={14} color={COLOR.warn} style={{ flexShrink: 0, marginTop: 1 }} />
      <span style={{ fontSize: 12, color: COLOR.inkMuted }}><b>Alerta HU-40:</b> {note}</span>
    </div>
  );
}

function DataSourceTrace({ source, dataSource }: { source: string; dataSource: string }) {
  const [show, setShow] = useState(false);
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }} onClick={() => setShow(!show)}>
        <AlertCircle size={12} color={COLOR.info} />
        <span style={{ fontSize: 11, color: COLOR.info, textDecoration: "underline" }}>
          Ver trazabilidad de fuente de datos (HU-43, HU-53)
        </span>
      </div>
      {show && (
        <div style={{
          padding: "8px 12px", background: COLOR.infoBg, borderRadius: 6,
          fontSize: 11, color: COLOR.ink, fontFamily: "monospace",
        }}>
          <span style={{ fontWeight: 600 }}>{source} · </span>{dataSource}
        </div>
      )}
    </>
  );
}

function ContentEditor({ section, onSave, onCancel }: {
  section: ReportSection;
  onSave: (content: string) => void;
  onCancel: () => void;
}) {
  return (
    <div>
      <textarea
        defaultValue={section.editedContent || section.content}
        id={`editor-${section.id}`}
        style={{
          width: "100%", minHeight: 160,
          border: `2px solid ${COLOR.primary}`, borderRadius: 8, padding: "12px",
          fontSize: 13, color: COLOR.ink, lineHeight: 1.7,
          resize: "vertical", boxSizing: "border-box", fontFamily: "Inter, sans-serif",
        }}
      />
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button
          onClick={() => {
            const el = document.getElementById(`editor-${section.id}`) as HTMLTextAreaElement;
            onSave(el.value);
          }}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "7px 14px", background: COLOR.primary, color: "#fff",
            border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}
        >
          <Save size={13} />
          Guardar Edición
        </button>
        <button
          onClick={onCancel}
          style={{
            padding: "7px 14px", border: `1px solid ${COLOR.border}`, borderRadius: 6,
            background: "#fff", fontSize: 12, cursor: "pointer", color: COLOR.inkMuted,
          }}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}

export function SectionReviewCard({
  section, expanded, onToggleExpand, onToggleEnabled, onApprove, onReopen, onSaveEdit,
}: Props) {
  const [editing, setEditing] = useState(false);

  const borderColor =
    section.approved ? `${COLOR.primary}40` :
    section.coherenceOk === null ? `${COLOR.warn}40` :
    COLOR.border;

  return (
    <div style={{
      background: "#fff", borderRadius: 12, border: `1px solid ${borderColor}`,
      boxShadow: "0 4px 12px rgba(0,0,0,0.04)", overflow: "hidden",
    }}>
      {/* Header */}
      <div
        style={{
          padding: "14px 20px", display: "flex", alignItems: "center", gap: 10,
          background: section.approved ? COLOR.primaryBgSoft : "#fff",
          cursor: "pointer",
          borderBottom: expanded ? `1px solid ${COLOR.border}` : "none",
        }}
        onClick={onToggleExpand}
      >
        <input
          type="checkbox"
          checked={section.enabled}
          disabled={section.required}
          onChange={onToggleEnabled}
          onClick={(e) => e.stopPropagation()}
          style={{ accentColor: COLOR.primary }}
        />
        <span style={{ fontSize: 13, fontWeight: 600, color: COLOR.ink, flex: 1 }}>{section.label}</span>
        <SourceBadge source={section.source} />
        {section.coherenceOk === null && (
          <span style={{
            display: "flex", alignItems: "center", gap: 4,
            fontSize: 10, color: COLOR.warn, background: COLOR.warnBg,
            padding: "2px 8px", borderRadius: 20, border: `1px solid ${COLOR.warn}40`,
          }}>
            <AlertTriangle size={9} />
            Verificar coherencia
          </span>
        )}
        {section.approved ? (
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: COLOR.primary, fontWeight: 700 }}>
            <Lock size={12} />
            Aprobada
          </span>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); onApprove(); }}
            style={{
              display: "flex", alignItems: "center", gap: 5,
              fontSize: 11, color: COLOR.primary, background: COLOR.primaryBg,
              border: `1px solid ${COLOR.primaryBorder}`, borderRadius: 6,
              padding: "4px 10px", cursor: "pointer", fontWeight: 600,
            }}
          >
            <ShieldCheck size={12} />
            Aprobar
          </button>
        )}
        {expanded ? <ChevronUp size={16} color={COLOR.inkMuted} /> : <ChevronDown size={16} color={COLOR.inkMuted} />}
      </div>

      {/* Body */}
      {expanded && (
        <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {section.coherenceOk === null && section.coherenceNote && (
            <CoherenceAlert note={section.coherenceNote} />
          )}

          <DataSourceTrace source={section.id} dataSource={section.dataSource} />

          {editing ? (
            <ContentEditor
              section={section}
              onSave={(c) => { onSaveEdit(c); setEditing(false); }}
              onCancel={() => setEditing(false)}
            />
          ) : (
            <div>
              <div style={{
                background: COLOR.surfaceSoft, borderRadius: 8,
                padding: "14px 16px", fontSize: 13, color: COLOR.ink,
                lineHeight: 1.7, whiteSpace: "pre-wrap", border: `1px solid ${COLOR.border}`,
              }}>
                {section.editedContent || section.content}
              </div>
              {!section.approved && (
                <button
                  onClick={() => setEditing(true)}
                  style={{
                    marginTop: 8, display: "flex", alignItems: "center", gap: 6,
                    fontSize: 12, color: COLOR.inkMuted, background: "none",
                    border: `1px solid ${COLOR.border}`, borderRadius: 6,
                    padding: "5px 12px", cursor: "pointer",
                  }}
                >
                  <Edit3 size={12} />
                  Editar narrativa (HU-38)
                </button>
              )}
              {section.approved && (
                <button
                  onClick={onReopen}
                  style={{
                    marginTop: 8, display: "flex", alignItems: "center", gap: 6,
                    fontSize: 11, color: COLOR.inkMuted, background: "none",
                    border: `1px solid ${COLOR.border}`, borderRadius: 6,
                    padding: "4px 10px", cursor: "pointer",
                  }}
                >
                  <Unlock size={11} />
                  Reabrir para edición
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
