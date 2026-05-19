import { useState } from "react";
import { COLOR, FONT_HEAD } from "../shared/tokens";
import { buildSections } from "./report/buildSections";
import { StepperHeader } from "./report/StepperHeader";
import { ConfigStep } from "./report/ConfigStep";
import { DataLoadedStep } from "./report/DataLoadedStep";
import { IndicatorsStep } from "./report/IndicatorsStep";
import { GeneratingStep } from "./report/GeneratingStep";
import { ReviewStep } from "./report/ReviewStep";
import { ExportStep } from "./report/ExportStep";
import type {
  Step, ToneOption, AudienceOption, VersionType, ReportSection,
} from "./report/types";

interface LinkEntry { label: string; url: string }

export function ReportGeneratorV2() {
  const [step, setStep] = useState<Step>("config");
  const [tone, setTone] = useState<ToneOption>("ejecutivo");
  const [audience, setAudience] = useState<AudienceOption>("presidencia");
  const [versionType, setVersionType] = useState<VersionType>("completa");
  const [sections, setSections] = useState<ReportSection[]>([]);
  const [progress, setProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState("");
  const [links, setLinks] = useState<LinkEntry[]>([
    { label: "Informe Detallado Estratégico — SharePoint", url: "https://intranet.coomeva.com.co/pmo/estrategico/mayo2025" },
    { label: "Tablero Power BI — Portafolio Empresas", url: "https://intranet.coomeva.com.co/pmo/empresas/dashboard" },
  ]);
  const [showLinksEditor, setShowLinksEditor] = useState(false);
  const [observations, setObservations] = useState("");

  const startFlow = () => setStep("data-loaded");

  const runGeneration = async () => {
    const built = buildSections(tone, audience);
    setStep("generating");
    setProgress(0);
    for (let i = 0; i < built.length; i++) {
      setCurrentSection(built[i].label);
      setProgress(Math.round(((i + 1) / built.length) * 100));
      await new Promise((r) => setTimeout(r, 350));
    }
    setSections(built);
    setStep("review");
  };

  const approvedCount = sections.filter((s) => s.enabled && s.approved).length;

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
      <div>
        <h1 style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 22, color: COLOR.ink, margin: 0 }}>
          Generador Inteligente de Informes
        </h1>
        <p style={{ fontSize: 13, color: COLOR.inkMuted, margin: "4px 0 0" }}>
          Motor narrativo IA con revisión humana, trazabilidad de datos y control editorial — HU-38 a HU-47
        </p>
      </div>

      {step !== "config" && <StepperHeader step={step} />}

      {step === "config" && (
        <ConfigStep
          tone={tone} setTone={setTone}
          audience={audience} setAudience={setAudience}
          versionType={versionType} setVersionType={setVersionType}
          links={links} setLinks={setLinks}
          showLinksEditor={showLinksEditor} setShowLinksEditor={setShowLinksEditor}
          onGenerate={startFlow}
        />
      )}

      {step === "data-loaded" && (
        <DataLoadedStep
          onNext={() => setStep("indicators")}
          onBack={() => setStep("config")}
        />
      )}

      {step === "indicators" && (
        <IndicatorsStep
          onNext={runGeneration}
          onBack={() => setStep("data-loaded")}
        />
      )}

      {step === "generating" && (
        <GeneratingStep progress={progress} currentSection={currentSection} />
      )}

      {step === "review" && (
        <ReviewStep
          sections={sections} setSections={setSections}
          observations={observations} setObservations={setObservations}
          onGoToExport={() => setStep("export")}
        />
      )}

      {step === "export" && (
        <ExportStep
          tone={tone} audience={audience} versionType={versionType}
          approvedCount={approvedCount}
          onBack={() => setStep("review")}
          onNew={() => setStep("config")}
        />
      )}
    </div>
  );
}
