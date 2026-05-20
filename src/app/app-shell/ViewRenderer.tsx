import { AnalyticsIntelligence } from "../components/AnalyticsIntelligence";
import { BudgetCharts } from "../components/BudgetCharts";
import { Dashboard } from "../components/Dashboard";
import { DataIngestion } from "../components/DataIngestion";
import { DataQualityOperations } from "../components/DataQualityOperations";
import { GovernanceView } from "../components/GovernanceView";
import { PortfolioDetail } from "../components/PortfolioDetail";
import { ProjectNarratives } from "../components/ProjectNarratives";
import { ProjectsTable } from "../components/ProjectsTable";
import { ReportGeneratorV2 } from "../components/ReportGeneratorV2";
import { RisksView } from "../components/RisksView";
import { SettingsView } from "./SettingsView";
import type { View } from "./navigation";

export function ViewRenderer({
  activeView,
  onNavigate,
}: {
  activeView: View;
  onNavigate: (view: View) => void;
}) {
  if (activeView === "dashboard") return <Dashboard onNavigate={onNavigate} />;
  if (activeView === "portfolio-estrategico") return <PortfolioDetail portfolio="Estrategico" />;
  if (activeView === "portfolio-empresas") return <PortfolioDetail portfolio="Empresas" />;
  if (activeView === "projects") return <ProjectsTable />;
  if (activeView === "narratives") return <ProjectNarratives />;
  if (activeView === "risks") return <RisksView />;
  if (activeView === "budget") return <BudgetCharts />;
  if (activeView === "analytics") return <AnalyticsIntelligence onNavigateToReport={() => onNavigate("report")} />;
  if (activeView === "report") return <ReportGeneratorV2 />;
  if (activeView === "governance") return <GovernanceView />;
  if (activeView === "data-quality") return <DataQualityOperations />;
  if (activeView === "data-ingestion") return <DataIngestion />;
  return <SettingsView />;
}
