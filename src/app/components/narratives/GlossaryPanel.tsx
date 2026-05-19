import { BookOpen } from "lucide-react";
import { GLOSSARY } from "../../data/glossary";
import { COLOR } from "../../shared/tokens";

export function GlossaryPanel() {
  return (
    <div style={{
      background: COLOR.infoBg, borderRadius: 12, padding: 20,
      border: `1px solid ${COLOR.info}30`,
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: COLOR.ink, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <BookOpen size={16} color={COLOR.info} />
        Glosario de Siglas y Términos del Portafolio (HU-26)
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
        {Object.entries(GLOSSARY).map(([term, def]) => (
          <div key={term} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span style={{
              fontSize: 11, fontWeight: 700, color: COLOR.info, background: "#fff",
              padding: "1px 8px", borderRadius: 4, flexShrink: 0, border: `1px solid ${COLOR.info}40`,
            }}>
              {term}
            </span>
            <span style={{ fontSize: 11, color: COLOR.inkMuted, lineHeight: 1.5 }}>{def}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
