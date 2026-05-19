import { Search, Filter } from "lucide-react";
import { Input } from "../ui/input";
import type { Portfolio, ProjectPhase, HealthStatus } from "../../data/mockData";
import { COLOR, SHADOW_CARD } from "../../shared/tokens";

const selectStyle: React.CSSProperties = {
  border: `1px solid ${COLOR.border}`, borderRadius: 6,
  padding: "6px 10px", fontSize: 12, color: COLOR.ink,
  background: "#fff", cursor: "pointer",
};

interface Props {
  search: string;
  onSearch: (s: string) => void;
  portfolioFilter: Portfolio | "Todos";
  onPortfolioChange: (v: Portfolio | "Todos") => void;
  phaseFilter: ProjectPhase | "Todas";
  onPhaseChange: (v: ProjectPhase | "Todas") => void;
  healthFilter: HealthStatus | "Todos";
  onHealthChange: (v: HealthStatus | "Todos") => void;
  resultsCount: number;
}

export function ProjectsFilterBar({
  search, onSearch, portfolioFilter, onPortfolioChange,
  phaseFilter, onPhaseChange, healthFilter, onHealthChange, resultsCount,
}: Props) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: 16,
      border: `1px solid ${COLOR.border}`, boxShadow: SHADOW_CARD,
      display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap",
    }}>
      <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
        <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: COLOR.inkMuted }} />
        <Input
          placeholder="Buscar por proyecto o gerente..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          style={{ paddingLeft: 32, fontSize: 13, height: 36 }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <Filter size={14} color={COLOR.inkMuted} />
        <select value={portfolioFilter} onChange={(e) => onPortfolioChange(e.target.value as Portfolio | "Todos")} style={selectStyle}>
          <option value="Todos">Todos los portafolios</option>
          <option value="Estratégico">Estratégico</option>
          <option value="Empresas">Empresas</option>
        </select>
      </div>

      <select value={phaseFilter} onChange={(e) => onPhaseChange(e.target.value as ProjectPhase | "Todas")} style={selectStyle}>
        <option value="Todas">Todas las fases</option>
        <option value="Inicio">Inicio</option>
        <option value="Planeación">Planeación</option>
        <option value="Ejecución">Ejecución</option>
        <option value="Cierre">Cierre</option>
      </select>

      <select value={healthFilter} onChange={(e) => onHealthChange(e.target.value as HealthStatus | "Todos")} style={selectStyle}>
        <option value="Todos">Todos los estados</option>
        <option value="verde">Verde</option>
        <option value="amarillo">Amarillo</option>
        <option value="rojo">Rojo</option>
        <option value="na">N/A</option>
      </select>

      <div style={{ fontSize: 12, color: COLOR.inkMuted, marginLeft: "auto" }}>
        {resultsCount} resultado{resultsCount !== 1 ? "s" : ""}
      </div>
    </div>
  );
}
