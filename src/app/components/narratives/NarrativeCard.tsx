import { useState } from "react";
import {
  ChevronDown, ChevronUp, Star, AlertTriangle, ArrowRight,
  Target, CheckCircle2, Info, Layers, BookOpen,
} from "lucide-react";
import { getHealthColor, getHealthBg, formatCurrency, type Project } from "../../data/mockData";
import { detectGlossaryTerms } from "../../data/glossary";
import { COLOR, FONT_HEAD } from "../../shared/tokens";
import { IndicatorChip, PhaseTag, PortfolioTag } from "../../shared/ui";
import { PHASE_NARRATIVE, isValueDeliverable, buildPhaseNarrative } from "./phases";

const sectionLabel: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, color: COLOR.inkMuted,
  textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10,
};

function ValueBadge() {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      fontSize: 10, color: COLOR.primaryLime, background: "#F0FBF0",
      padding: "2px 8px", borderRadius: 20, fontWeight: 600,
      border: `1px solid ${COLOR.primaryLime}40`,
    }}>
      <Star size={9} />
      Entregable de Valor
    </span>
  );
}

function BudgetExecution({ project }: { project: Project }) {
  const pct = Math.round((project.budgetExecuted / project.budgetPlanned) * 100);
  const over = project.budgetExecuted > project.budgetPlanned;
  return (
    <div>
      <div style={sectionLabel}>Ejecución Presupuestal</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: COLOR.inkMuted }}>Planeado</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: COLOR.ink }}>{formatCurrency(project.budgetPlanned)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: COLOR.inkMuted }}>Ejecutado</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: over ? COLOR.danger : COLOR.primary }}>
            {formatCurrency(project.budgetExecuted)}
          </span>
        </div>
        <div style={{ height: 8, borderRadius: 4, background: COLOR.border, overflow: "hidden" }}>
          <div style={{
            width: `${Math.min(pct, 100)}%`, height: "100%",
            background: over ? COLOR.danger : COLOR.primary, borderRadius: 4,
          }} />
        </div>
        <div style={{ fontSize: 11, color: COLOR.inkMuted, textAlign: "right" }}>{pct}% de ejecución</div>
      </div>
    </div>
  );
}

function NextActivities({ items }: { items: string[] }) {
  const milestonePattern = /go-live|UAT|cierre|acta|Kick-off|go live/;
  return (
    <div>
      <div style={sectionLabel}>Próximas Actividades</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {items.map((act, i) => {
          const isMilestone = milestonePattern.test(act);
          return (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              {isMilestone
                ? <Target size={12} color={COLOR.primary} style={{ flexShrink: 0, marginTop: 2 }} />
                : <ArrowRight size={12} color={COLOR.inkMuted} style={{ flexShrink: 0, marginTop: 2 }} />}
              <span style={{ fontSize: 12, color: isMilestone ? COLOR.ink : COLOR.inkMuted, fontWeight: isMilestone ? 600 : 400 }}>
                {act}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DeviationsBlock({ project }: { project: Project }) {
  return (
    <div>
      <div style={sectionLabel}>Desviaciones y Causas (HU-28)</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ padding: "12px 14px", background: COLOR.warnBg, borderRadius: 10, border: `1px solid ${COLOR.warn}30` }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
            <AlertTriangle size={13} color={COLOR.warn} />
            <span style={{ fontSize: 11, fontWeight: 700, color: COLOR.warn }}>Desviación</span>
          </div>
          <p style={{ fontSize: 12, color: COLOR.inkMuted, lineHeight: 1.6, margin: 0 }}>{project.deviations}</p>
        </div>
        <div style={{ padding: "12px 14px", background: COLOR.surface, borderRadius: 10, border: `1px solid ${COLOR.border}` }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLOR.inkMuted, marginBottom: 6 }}>Causa Raíz</div>
          <p style={{ fontSize: 12, color: COLOR.inkMuted, lineHeight: 1.6, margin: 0 }}>{project.causes}</p>
        </div>
      </div>
      {project.actions.length > 0 && (
        <div style={{ marginTop: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLOR.inkMuted, marginBottom: 6 }}>Acciones Correctivas</div>
          {project.actions.map((action, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 4 }}>
              <CheckCircle2 size={12} color={COLOR.primary} style={{ flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: 12, color: COLOR.inkMuted }}>{action}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GlossaryTerms({ terms }: { terms: Array<{ term: string; definition: string }> }) {
  if (terms.length === 0) return null;
  return (
    <div style={{ borderTop: `1px solid ${COLOR.border}`, paddingTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
        <BookOpen size={13} color={COLOR.info} />
        <span style={{ fontSize: 11, fontWeight: 700, color: COLOR.info }}>
          Siglas y Términos Detectados (HU-26)
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {terms.map((g) => (
          <div key={g.term} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span style={{
              fontSize: 11, fontWeight: 700, color: COLOR.info, background: COLOR.infoBg,
              padding: "1px 8px", borderRadius: 4, flexShrink: 0,
            }}>
              {g.term}
            </span>
            <span style={{ fontSize: 12, color: COLOR.inkMuted }}>{g.definition}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HealthBadge({ project }: { project: Project }) {
  const c = getHealthColor(project.healthStatus);
  const bg = getHealthBg(project.healthStatus);
  return (
    <div style={{
      width: 52, height: 52, borderRadius: 12, background: bg,
      border: `2px solid ${c}60`, display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      {project.health !== null
        ? <span style={{ fontSize: 15, fontWeight: 700, color: c, fontFamily: FONT_HEAD }}>{project.health}%</span>
        : <span style={{ fontSize: 11, color: COLOR.inkMuted, fontWeight: 600 }}>N/A</span>}
    </div>
  );
}

export function NarrativeCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const phaseMeta = PHASE_NARRATIVE[project.phase];
  const allText = [project.novedad, ...project.risks, ...project.actions, project.deviations, project.causes].join(" ");
  const glossaryTerms = detectGlossaryTerms(allText);
  const hasValueDeliverable = isValueDeliverable(project.novedad);
  const hasDeviation =
    project.deviations &&
    project.deviations !== "Ninguna" &&
    project.deviations !== "Ninguna desviación. Proyecto en excelente desempeño." &&
    !project.deviations.startsWith("N/A");

  return (
    <div style={{
      background: "#fff", borderRadius: 12, border: `1px solid ${COLOR.border}`,
      boxShadow: "0 4px 12px rgba(0,0,0,0.04)", overflow: "hidden",
    }}>
      <div style={{ padding: "18px 24px", borderBottom: expanded ? `1px solid ${COLOR.border}` : "none" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          <HealthBadge project={project} />

          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: COLOR.inkMuted, fontWeight: 500 }}>{project.id}</span>
              <PhaseTag phase={project.phase} />
              <PortfolioTag portfolio={project.portfolio} />
              {hasValueDeliverable && <ValueBadge />}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: COLOR.ink, marginBottom: 4, fontFamily: FONT_HEAD }}>
              {project.name}
            </div>
            <div style={{ fontSize: 12, color: COLOR.inkMuted, lineHeight: 1.6 }}>
              {buildPhaseNarrative(project.name, project.phase, project.novedad)}
            </div>
          </div>

          {project.health !== null && (
            <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
              <IndicatorChip label="T" value={project.timeCompliance} title="Tiempo 40%" />
              <IndicatorChip label="C" value={project.costCompliance} title="Costo 30%" />
              <IndicatorChip label="H" value={project.milestonesCompliance} title="Hitos 30%" />
            </div>
          )}

          <button
            onClick={() => setExpanded(!expanded)}
            style={{ background: "transparent", border: "none", cursor: "pointer", color: COLOR.inkMuted, padding: 4, flexShrink: 0 }}
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{
            padding: "12px 16px", borderRadius: 10, background: phaseMeta.bg,
            border: `1px solid ${phaseMeta.color}30`,
            display: "flex", gap: 10, alignItems: "flex-start",
          }}>
            <Layers size={15} color={phaseMeta.color} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: phaseMeta.color, marginBottom: 3 }}>{phaseMeta.headline}</div>
              <div style={{ fontSize: 12, color: COLOR.inkMuted, lineHeight: 1.6 }}>{phaseMeta.focus}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <BudgetExecution project={project} />
            <NextActivities items={project.nextActivities} />
          </div>

          {hasDeviation && <DeviationsBlock project={project} />}
          <GlossaryTerms terms={glossaryTerms} />

          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            fontSize: 10, color: COLOR.inkMuted,
            borderTop: `1px dashed ${COLOR.border}`, paddingTop: 10,
          }}>
            <Info size={11} />
            <span>
              Narrativa generada por IA · Datos fuente: {project.id} · Período Mayo 2025 ·{" "}
              <span style={{ color: COLOR.info }}>Ver trazabilidad de fuentes</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
