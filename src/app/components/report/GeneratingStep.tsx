import { Wand2 } from "lucide-react";
import { COLOR, FONT_HEAD } from "../../shared/tokens";

interface Props { progress: number; currentSection: string }

export function GeneratingStep({ progress, currentSection }: Props) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: 48, border: `1px solid ${COLOR.border}`, textAlign: "center" }}>
      <style>{`@keyframes spin2 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      <div style={{
        width: 72, height: 72, borderRadius: "50%", background: COLOR.primaryBg,
        border: `3px solid ${COLOR.primary}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 24px", animation: "spin2 2s linear infinite",
      }}>
        <Wand2 size={28} color={COLOR.primary} />
      </div>
      <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 18, color: COLOR.ink, margin: "0 0 8px" }}>
        Motor IA generando narrativas…
      </h2>
      <p style={{ fontSize: 13, color: COLOR.inkMuted, margin: "0 0 28px" }}>{currentSection}</p>
      <div style={{ maxWidth: 400, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: COLOR.inkMuted }}>Progreso</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: COLOR.primary }}>{progress}%</span>
        </div>
        <div style={{ height: 8, borderRadius: 4, background: COLOR.border, overflow: "hidden" }}>
          <div style={{
            width: `${progress}%`, height: "100%",
            background: `linear-gradient(90deg, ${COLOR.primary} 0%, ${COLOR.primaryLime} 100%)`,
            transition: "width 0.3s ease",
          }} />
        </div>
      </div>
    </div>
  );
}
