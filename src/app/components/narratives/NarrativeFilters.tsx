import type { ProjectPhase } from "../../data/mockData";
import { COLOR } from "../../shared/tokens";
import { FilterPill } from "../../shared/ui";
import { PHASE_NARRATIVE } from "./phases";

interface Props {
  portfolio: string;
  onPortfolioChange: (v: string) => void;
  phase: string;
  onPhaseChange: (v: string) => void;
  count: number;
}

export function NarrativeFilters({ portfolio, onPortfolioChange, phase, onPhaseChange, count }: Props) {
  return (
    <div style={{
      background: "#fff", borderRadius: 10, padding: "12px 16px",
      border: `1px solid ${COLOR.border}`, display: "flex",
      alignItems: "center", gap: 12,
    }}>
      <span style={{ fontSize: 12, color: COLOR.inkMuted }}>Filtrar:</span>
      {["Todos", "Estratégico", "Empresas"].map((opt) => (
        <FilterPill key={opt} active={portfolio === opt} onClick={() => onPortfolioChange(opt)}>
          {opt}
        </FilterPill>
      ))}
      <div style={{ width: 1, height: 18, background: COLOR.border }} />
      {(["Todas", "Inicio", "Planeación", "Ejecución", "Cierre"] as const).map((ph) => {
        const theme = ph !== "Todas" ? PHASE_NARRATIVE[ph as ProjectPhase] : undefined;
        return (
          <FilterPill
            key={ph}
            active={phase === ph}
            onClick={() => onPhaseChange(ph)}
            color={theme?.color}
            bg={theme?.bg}
          >
            {ph}
          </FilterPill>
        );
      })}
      <div style={{ marginLeft: "auto", fontSize: 12, color: COLOR.inkMuted }}>{count} proyectos</div>
    </div>
  );
}
