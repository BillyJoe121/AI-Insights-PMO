import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import { projects } from "../data/mockData";
import { COLOR, FONT_HEAD } from "../shared/tokens";
import { NarrativeCard } from "./narratives/NarrativeCard";
import { GlossaryPanel } from "./narratives/GlossaryPanel";
import { ValueDeliverablesBanner } from "./narratives/ValueDeliverablesBanner";
import { NarrativeFilters } from "./narratives/NarrativeFilters";
import { isValueDeliverable } from "./narratives/phases";

export function ProjectNarratives() {
  const [portfolioFilter, setPortfolioFilter] = useState("Todos");
  const [phaseFilter, setPhaseFilter] = useState("Todas");
  const [showGlossary, setShowGlossary] = useState(false);

  const filtered = useMemo(
    () => projects.filter((p) => {
      const matchPortfolio = portfolioFilter === "Todos" || p.portfolio === portfolioFilter;
      const matchPhase = phaseFilter === "Todas" || p.phase === phaseFilter;
      return matchPortfolio && matchPhase;
    }),
    [portfolioFilter, phaseFilter],
  );

  const valueDeliverables = useMemo(
    () => projects.filter((p) => p.published && isValueDeliverable(p.novedad)),
    [],
  );

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20, maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, color: COLOR.ink, margin: 0 }}>
            Narrativas por Proyecto
          </h1>
          <p style={{ fontSize: 13, color: COLOR.inkMuted, margin: "4px 0 0" }}>
            Análisis detallado generado por IA, adaptado a la fase de cada proyecto — HU-24 a HU-29
          </p>
        </div>
        <button
          onClick={() => setShowGlossary(!showGlossary)}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "8px 14px", border: `1px solid ${COLOR.info}`, borderRadius: 8,
            background: showGlossary ? COLOR.infoBg : "transparent",
            color: COLOR.info, fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}
        >
          <BookOpen size={14} />
          Glosario PMO
        </button>
      </div>

      {showGlossary && <GlossaryPanel />}
      <ValueDeliverablesBanner projects={valueDeliverables} />

      <NarrativeFilters
        portfolio={portfolioFilter} onPortfolioChange={setPortfolioFilter}
        phase={phaseFilter} onPhaseChange={setPhaseFilter}
        count={filtered.length}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((project) => <NarrativeCard key={project.id} project={project} />)}
      </div>
    </div>
  );
}
