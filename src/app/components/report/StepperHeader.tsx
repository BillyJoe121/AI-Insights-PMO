import { Settings2, Database, Calculator, Wand2, Edit3, FileOutput } from "lucide-react";
import { COLOR } from "../../shared/tokens";
import type { Step } from "./types";

const STEPS: Array<{ key: Step; label: string; Icon: typeof Settings2 }> = [
  { key: "data-loaded", label: "1. Datos cargados",       Icon: Database },
  { key: "indicators",  label: "2. Indicadores",          Icon: Calculator },
  { key: "generating",  label: "3. Redacción IA",         Icon: Wand2 },
  { key: "review",      label: "4. Revisión humana",      Icon: Edit3 },
  { key: "export",      label: "5. Exportar",             Icon: FileOutput },
];

export function StepperHeader({ step }: { step: Step }) {
  const currentIdx = STEPS.findIndex((s) => s.key === step);
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "14px 24px",
      border: `1px solid ${COLOR.border}`, display: "flex", alignItems: "center",
    }}>
      {STEPS.map((s, i) => {
        const isActive = step === s.key;
        const isDone = currentIdx > i;
        return (
          <div key={s.key} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: isDone ? COLOR.primary : isActive ? COLOR.primaryBg : COLOR.surface,
                border: `2px solid ${isDone ? COLOR.primary : isActive ? COLOR.primary : COLOR.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <s.Icon size={13} color={isDone ? "#fff" : isActive ? COLOR.primary : COLOR.inkMuted} />
              </div>
              <span style={{
                fontSize: 12, fontWeight: isActive ? 600 : 400,
                color: isDone || isActive ? COLOR.ink : COLOR.inkMuted,
                whiteSpace: "nowrap",
              }}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: 2,
                background: isDone ? COLOR.primary : COLOR.border, margin: "0 12px",
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
