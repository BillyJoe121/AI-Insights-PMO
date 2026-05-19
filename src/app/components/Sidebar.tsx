import { useState } from "react";
import {
  LayoutDashboard, FolderKanban, BarChart3, FileText,
  Settings, ChevronLeft, ChevronRight, AlertTriangle, TrendingUp,
  Building2, BookOpen, BrainCircuit, Shield, DollarSign, Database, UploadCloud,
} from "lucide-react";
import { Badge } from "./ui/badge";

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

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const navGroups = [
  {
    label: "Portafolio",
    items: [
      { id: "dashboard" as View, label: "Dashboard General", icon: LayoutDashboard },
      { id: "data-ingestion" as View, label: "Ingesta de Datos", icon: UploadCloud },
      { id: "data-quality" as View, label: "Calidad de Datos", icon: Database },
      { id: "portfolio-estrategico" as View, label: "Portafolio Estratégico", icon: TrendingUp },
      { id: "portfolio-empresas" as View, label: "Portafolio Empresas", icon: Building2 },
      { id: "projects" as View, label: "Proyectos", icon: FolderKanban },
    ],
  },
  {
    label: "Análisis",
    items: [
      { id: "narratives" as View, label: "Narrativas por Proyecto", icon: BookOpen },
      { id: "risks" as View, label: "Riesgos y Novedades", icon: AlertTriangle, badge: "3" },
      { id: "budget" as View, label: "Visualizaciones PMO", icon: DollarSign },
      { id: "analytics" as View, label: "Analítica Avanzada IA", icon: BrainCircuit },
    ],
  },
  {
    label: "Informes",
    items: [
      { id: "report" as View, label: "Generar Informe", icon: BarChart3 },
      { id: "governance" as View, label: "Gobierno y Auditoría", icon: Shield },
      { id: "settings" as View, label: "Configuración", icon: Settings },
    ],
  },
];

export function Sidebar({ activeView, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? 64 : 240,
        minWidth: collapsed ? 64 : 240,
        background: "#ffffff",
        borderRight: "1px solid #E2E8F0",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.2s ease",
        boxShadow: "2px 0 8px rgba(0,0,0,0.04)",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? "16px 12px" : "16px 20px",
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          gap: 10,
          minHeight: 64,
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: "linear-gradient(135deg, #008A4E 0%, #81BD01 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span style={{ color: "#fff", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14 }}>C</span>
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 13, color: "#008A4E", lineHeight: 1.2 }}>
              COOMEVA
            </div>
            <div style={{ fontSize: 10, color: "#5C6F82", fontWeight: 500 }}>PMO Corporativa</div>
          </div>
        )}
      </div>

      {/* Period */}
      {!collapsed && (
        <div style={{ padding: "10px 20px 8px", borderBottom: "1px solid #E2E8F0" }}>
          <div style={{ fontSize: 10, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Período</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>Mayo 2025</div>
        </div>
      )}

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <div
                style={{
                  padding: "8px 20px 4px",
                  fontSize: 10,
                  fontWeight: 700,
                  color: "#5C6F82",
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                }}
              >
                {group.label}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  title={collapsed ? item.label : undefined}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: collapsed ? "9px 16px" : "9px 20px",
                    border: "none",
                    background: isActive ? "#E8F5EE" : "transparent",
                    borderLeft: isActive ? "3px solid #008A4E" : "3px solid transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.12s",
                    color: isActive ? "#008A4E" : "#5C6F82",
                    marginBottom: 1,
                  }}
                  onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "#F4F6F8"; }}
                  onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
                >
                  <Icon size={16} style={{ flexShrink: 0 }} />
                  {!collapsed && (
                    <span style={{ fontSize: 12, fontWeight: isActive ? 600 : 400, flex: 1, whiteSpace: "nowrap" }}>
                      {item.label}
                    </span>
                  )}
                  {!collapsed && (item as { badge?: string }).badge && (
                    <Badge
                      title={item.id === "risks" ? `${(item as { badge?: string }).badge} riesgos sin revisar este período` : undefined}
                      style={{
                        background: "#E74C3C",
                        color: "#fff",
                        fontSize: 9,
                        padding: "1px 6px",
                        borderRadius: 10,
                        cursor: "help",
                      }}
                    >
                      {(item as { badge?: string }).badge}
                    </Badge>
                  )}
                </button>
              );
            })}
            {!collapsed && <div style={{ height: 6 }} />}
          </div>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          position: "absolute",
          right: -12,
          top: "50%",
          transform: "translateY(-50%)",
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: "#008A4E",
          border: "2px solid #fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
          zIndex: 20,
        }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* User Footer */}
      {!collapsed && (
        <div
          style={{
            padding: "10px 20px",
            borderTop: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "#E8F5EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 700,
              color: "#008A4E",
              flexShrink: 0,
            }}
          >
            JD
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>Jefe de PMO</div>
            <div style={{ fontSize: 10, color: "#5C6F82" }}>pmo@coomeva.com.co</div>
          </div>
        </div>
      )}
    </aside>
  );
}
