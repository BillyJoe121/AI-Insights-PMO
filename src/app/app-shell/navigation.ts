import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Building2,
  Database,
  DollarSign,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Shield,
  TrendingUp,
  UploadCloud,
} from "lucide-react";

export type View =
  | "dashboard"
  | "portfolio-estrategico"
  | "portfolio-empresas"
  | "projects"
  | "narratives"
  | "risks"
  | "budget"
  | "analytics"
  | "report"
  | "governance"
  | "data-quality"
  | "data-ingestion"
  | "settings";

export const VIEW_LABELS: Record<View, string> = {
  dashboard: "Dashboard General",
  "portfolio-estrategico": "Portafolio Estrategico",
  "portfolio-empresas": "Portafolio Empresas",
  projects: "Proyectos",
  narratives: "Narrativas por Proyecto",
  risks: "Riesgos y Novedades",
  budget: "Visualizaciones PMO",
  analytics: "Analitica Avanzada IA",
  report: "Generador de Informes",
  governance: "Gobierno y Auditoria",
  "data-quality": "Calidad de Datos y Operacion",
  "data-ingestion": "Ingesta de Datos del Periodo",
  settings: "Configuracion",
};

export const SEARCH_ITEMS: Array<{ label: string; view: View; sub: string }> = [
  { label: "Dashboard General", view: "dashboard", sub: "Vista principal del portafolio" },
  { label: "Portafolio Estrategico", view: "portfolio-estrategico", sub: "Proyectos del portafolio estrategico" },
  { label: "Portafolio Empresas", view: "portfolio-empresas", sub: "Proyectos del portafolio de empresas" },
  { label: "Proyectos", view: "projects", sub: "Tabla de todos los proyectos" },
  { label: "Narrativas", view: "narratives", sub: "Narrativas por proyecto" },
  { label: "Riesgos y Novedades", view: "risks", sub: "Registro de riesgos activos" },
  { label: "Visualizaciones PMO", view: "budget", sub: "Graficos presupuestales" },
  { label: "Analitica Avanzada IA", view: "analytics", sub: "Patrones y conclusiones IA" },
  { label: "Generador de Informes", view: "report", sub: "Motor narrativo de informes" },
  { label: "Gobierno y Auditoria", view: "governance", sub: "Versiones y trazabilidad" },
  { label: "Calidad de Datos", view: "data-quality", sub: "Validacion y anomalias" },
  { label: "Ingesta de Datos", view: "data-ingestion", sub: "Carga mensual por lote" },
  { label: "Configuracion", view: "settings", sub: "Parametros del sistema PMO" },
];

export const NAV_GROUPS = [
  {
    label: "Portafolio",
    items: [
      { id: "dashboard" as View, label: "Dashboard General", icon: LayoutDashboard },
      { id: "data-ingestion" as View, label: "Ingesta de Datos", icon: UploadCloud },
      { id: "data-quality" as View, label: "Calidad de Datos", icon: Database },
      { id: "portfolio-estrategico" as View, label: "Portafolio Estrategico", icon: TrendingUp },
      { id: "portfolio-empresas" as View, label: "Portafolio Empresas", icon: Building2 },
      { id: "projects" as View, label: "Proyectos", icon: FolderKanban },
    ],
  },
  {
    label: "Analisis",
    items: [
      { id: "narratives" as View, label: "Narrativas por Proyecto", icon: BookOpen },
      { id: "risks" as View, label: "Riesgos y Novedades", icon: AlertTriangle, badge: "3" },
      { id: "budget" as View, label: "Visualizaciones PMO", icon: DollarSign },
      { id: "analytics" as View, label: "Analitica Avanzada IA", icon: BrainCircuit },
    ],
  },
  {
    label: "Informes",
    items: [
      { id: "report" as View, label: "Generar Informe", icon: BarChart3 },
      { id: "governance" as View, label: "Gobierno y Auditoria", icon: Shield },
      { id: "settings" as View, label: "Configuracion", icon: Settings },
    ],
  },
];
