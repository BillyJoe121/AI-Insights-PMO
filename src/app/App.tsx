import { useState, useRef } from "react";
import { Sidebar, type View } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { ProjectsTable } from "./components/ProjectsTable";
import { PortfolioDetail } from "./components/PortfolioDetail";
import { ReportGeneratorV2 } from "./components/ReportGeneratorV2";
import { RisksView } from "./components/RisksView";
import { ProjectNarratives } from "./components/ProjectNarratives";
import { AnalyticsIntelligence } from "./components/AnalyticsIntelligence";
import { GovernanceView } from "./components/GovernanceView";
import { BudgetCharts } from "./components/BudgetCharts";
import { DataQualityOperations } from "./components/DataQualityOperations";
import { DataIngestion } from "./components/DataIngestion";
import {
  Bell,
  Search,
  HelpCircle,
  X,
  CheckCircle2,
  AlertTriangle,
  Info,
} from "lucide-react";
import { Toaster, toast } from "sonner";

const VIEW_LABELS: Record<View, string> = {
  dashboard: "Dashboard General",
  "portfolio-estrategico": "Portafolio Estratégico",
  "portfolio-empresas": "Portafolio Empresas",
  projects: "Proyectos",
  narratives: "Narrativas por Proyecto",
  risks: "Riesgos y Novedades",
  budget: "Visualizaciones PMO",
  analytics: "Analítica Avanzada IA",
  report: "Generador de Informes",
  governance: "Gobierno y Auditoría",
  "data-quality": "Calidad de Datos y Operación",
  "data-ingestion": "Ingesta de Datos del Período",
  settings: "Configuración",
};

const NOTIFICATIONS = [
  {
    id: 1,
    icon: AlertTriangle,
    color: "#E74C3C",
    bg: "#FDEDEC",
    title: "3 riesgos críticos sin acción",
    time: "Hace 2 h",
    read: false,
  },
  {
    id: 2,
    icon: Info,
    color: "#3498DB",
    bg: "#EBF5FB",
    title: "Anomalía detectada en P014",
    time: "Hace 4 h",
    read: false,
  },
  {
    id: 3,
    icon: CheckCircle2,
    color: "#008A4E",
    bg: "#E8F5EE",
    title: "Informe Mayo 2025 publicado",
    time: "Ayer 14:20",
    read: true,
  },
];

const SEARCH_ITEMS: {
  label: string;
  view: View;
  sub: string;
}[] = [
  {
    label: "Dashboard General",
    view: "dashboard",
    sub: "Vista principal del portafolio",
  },
  {
    label: "Portafolio Estratégico",
    view: "portfolio-estrategico",
    sub: "Proyectos del portafolio estratégico",
  },
  {
    label: "Portafolio Empresas",
    view: "portfolio-empresas",
    sub: "Proyectos del portafolio de empresas",
  },
  {
    label: "Proyectos",
    view: "projects",
    sub: "Tabla de todos los proyectos",
  },
  {
    label: "Narrativas",
    view: "narratives",
    sub: "Narrativas por proyecto",
  },
  {
    label: "Riesgos y Novedades",
    view: "risks",
    sub: "Registro de riesgos activos",
  },
  {
    label: "Visualizaciones PMO",
    view: "budget",
    sub: "Gráficos presupuestales",
  },
  {
    label: "Analítica Avanzada IA",
    view: "analytics",
    sub: "Patrones y conclusiones IA",
  },
  {
    label: "Generador de Informes",
    view: "report",
    sub: "Motor narrativo de informes",
  },
  {
    label: "Gobierno y Auditoría",
    view: "governance",
    sub: "Versiones y trazabilidad",
  },
  {
    label: "Calidad de Datos",
    view: "data-quality",
    sub: "Validación y anomalías",
  },
  {
    label: "Ingesta de Datos",
    view: "data-ingestion",
    sub: "Carga mensual del archivo",
  },
  {
    label: "Configuración",
    view: "settings",
    sub: "Parámetros del sistema PMO",
  },
];

function SearchModal({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: (v: View) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.trim()
    ? SEARCH_ITEMS.filter(
        (i) =>
          i.label.toLowerCase().includes(query.toLowerCase()) ||
          i.sub.toLowerCase().includes(query.toLowerCase()),
      )
    : SEARCH_ITEMS;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: 80,
        zIndex: 1000,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          width: 540,
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "14px 18px",
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <Search size={16} color="#5C6F82" />
          <input
            ref={inputRef}
            autoFocus
            placeholder="Buscar sección, proyecto o indicador..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: 14,
              color: "#2C3E50",
            }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#5C6F82",
              }}
            >
              <X size={14} />
            </button>
          )}
          <kbd
            style={{
              fontSize: 10,
              color: "#5C6F82",
              background: "#F4F6F8",
              border: "1px solid #E2E8F0",
              borderRadius: 4,
              padding: "2px 6px",
            }}
          >
            Esc
          </kbd>
        </div>
        <div style={{ maxHeight: 340, overflowY: "auto" }}>
          {filtered.length === 0 ? (
            <div
              style={{
                padding: 24,
                textAlign: "center",
                fontSize: 13,
                color: "#5C6F82",
              }}
            >
              Sin resultados para «{query}»
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.view}
                onClick={() => {
                  onNavigate(item.view);
                  onClose();
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "12px 18px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  borderBottom: "1px solid #F4F6F8",
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#F4F6F8")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    "transparent")
                }
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#2C3E50",
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{ fontSize: 11, color: "#5C6F82" }}
                >
                  {item.sub}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationsPanel({
  onClose,
}: {
  onClose: () => void;
}) {
  const [items, setItems] = useState(NOTIFICATIONS);
  const markAll = () =>
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const unread = items.filter((n) => !n.read).length;

  return (
    <div
      style={{
        position: "fixed",
        top: 52,
        right: 16,
        width: 340,
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #E2E8F0",
        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        zIndex: 500,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontWeight: 700,
            fontSize: 13,
            color: "#2C3E50",
          }}
        >
          Notificaciones{" "}
          {unread > 0 && (
            <span
              style={{
                marginLeft: 6,
                background: "#E74C3C",
                color: "#fff",
                borderRadius: "50%",
                padding: "1px 6px",
                fontSize: 10,
              }}
            >
              {unread}
            </span>
          )}
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          {unread > 0 && (
            <button
              onClick={markAll}
              style={{
                fontSize: 11,
                color: "#008A4E",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              Marcar todas leídas
            </button>
          )}
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#5C6F82",
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>
      {items.map((n) => {
        const Icon = n.icon;
        return (
          <div
            key={n.id}
            style={{
              padding: "12px 18px",
              borderBottom: "1px solid #F4F6F8",
              background: n.read ? "#fff" : "#FAFFFE",
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: n.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon size={15} color={n.color} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: n.read ? 400 : 600,
                  color: "#2C3E50",
                }}
              >
                {n.title}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#5C6F82",
                  marginTop: 2,
                }}
              >
                {n.time}
              </div>
            </div>
            {!n.read && (
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#008A4E",
                  marginTop: 4,
                  flexShrink: 0,
                }}
              />
            )}
          </div>
        );
      })}
      {items.length === 0 && (
        <div
          style={{
            padding: 24,
            textAlign: "center",
            fontSize: 13,
            color: "#5C6F82",
          }}
        >
          Sin notificaciones pendientes
        </div>
      )}
    </div>
  );
}

// Inline-editable settings value
function EditableValue({
  value,
  onSave,
}: {
  value: string;
  onSave: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (editing) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSave(draft);
              setEditing(false);
            }
            if (e.key === "Escape") {
              setDraft(value);
              setEditing(false);
            }
          }}
          style={{
            fontSize: 12,
            border: "1px solid #008A4E",
            borderRadius: 4,
            padding: "2px 7px",
            width: 120,
          }}
        />
        <button
          onClick={() => {
            onSave(draft);
            setEditing(false);
            toast.success("Parámetro guardado");
          }}
          style={{
            fontSize: 10,
            color: "#fff",
            background: "#008A4E",
            border: "none",
            borderRadius: 4,
            padding: "2px 8px",
            cursor: "pointer",
          }}
        >
          Guardar
        </button>
        <button
          onClick={() => {
            setDraft(value);
            setEditing(false);
          }}
          style={{
            fontSize: 10,
            color: "#5C6F82",
            background: "#F4F6F8",
            border: "1px solid #E2E8F0",
            borderRadius: 4,
            padding: "2px 8px",
            cursor: "pointer",
          }}
        >
          Cancelar
        </button>
      </div>
    );
  }

  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 8 }}
    >
      <span
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "#2C3E50",
        }}
      >
        {draft}
      </span>
      <button
        onClick={() => setEditing(true)}
        style={{
          fontSize: 10,
          color: "#008A4E",
          background: "#E8F5EE",
          border: "1px solid #008A4E30",
          borderRadius: 4,
          padding: "1px 7px",
          cursor: "pointer",
        }}
      >
        Editar
      </button>
    </div>
  );
}

function SettingsView() {
  const [sections] = useState([
    {
      title: "Metodología de Salud (HU-12)",
      items: [
        {
          label: "Ponderación Tiempo",
          value: "40%",
          editable: true,
        },
        {
          label: "Ponderación Costo",
          value: "30%",
          editable: true,
        },
        {
          label: "Ponderación Hitos (ICHR)",
          value: "30%",
          editable: true,
        },
      ],
    },
    {
      title: "Umbrales de Semáforo",
      items: [
        { label: "Verde", value: "≥ 85%", editable: true },
        {
          label: "Amarillo",
          value: "70% – 84%",
          editable: true,
        },
        { label: "Rojo", value: "< 70%", editable: true },
      ],
    },
    {
      title: "Tono y Estilo Narrativo (HU-46)",
      items: [
        {
          label: "Tono por defecto",
          value: "Ejecutivo",
          editable: true,
        },
        {
          label: "Audiencia por defecto",
          value: "Presidencia",
          editable: true,
        },
        {
          label: "Idioma",
          value: "Español Colombiano",
          editable: false,
        },
      ],
    },
    {
      title: "Control de Acceso (HU-51)",
      items: [
        {
          label: "Jefe PMO",
          value: "Cargar · Editar · Aprobar · Publicar",
        },
        { label: "Analista PMO", value: "Cargar · Editar" },
        { label: "Directivos", value: "Solo lectura" },
      ],
    },
    {
      title: "Configuración del Informe (HU-47)",
      items: [
        {
          label: "Ciudad sede",
          value: "Bogotá D.C.",
          editable: true,
        },
        { label: "Entidad", value: "Coomeva", editable: true },
        {
          label: "Área responsable",
          value: "PMO Corporativa",
          editable: true,
        },
        {
          label: "Máx. alertas ejecutivas",
          value: "4",
          editable: true,
        },
      ],
    },
    {
      title: "Parámetros IA (HU-54, HU-55)",
      items: [
        {
          label: "Modo anti-alucinación",
          value: "Activo — solo datos fuente",
        },
        {
          label: "Validación de coherencia",
          value: "Automática por sección",
        },
        {
          label: "Aprendizaje de observaciones",
          value: "Activado (HU-55)",
        },
        { label: "Versión del motor", value: "PMO-NLG v2.1" },
      ],
    },
  ]);

  // Local state for editable values per section+label
  const [values, setValues] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      sections.forEach((s) =>
        s.items.forEach((item) => {
          init[`${s.title}::${item.label}`] = item.value;
        }),
      );
      return init;
    },
  );

  return (
    <div
      style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}
    >
      <h1
        style={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 700,
          fontSize: 22,
          color: "#2C3E50",
          marginBottom: 8,
        }}
      >
        Configuración del Sistema PMO
      </h1>
      <p
        style={{
          fontSize: 13,
          color: "#5C6F82",
          margin: "0 0 24px",
        }}
      >
        Parámetros metodológicos, usuarios y plantillas del
        sistema — HU-12, HU-46, HU-47, HU-51
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {sections.map((section) => (
          <div
            key={section.title}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <h3
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: "#2C3E50",
                margin: "0 0 14px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {section.title}
            </h3>
            {section.items.map((item) => {
              const key = `${section.title}::${item.label}`;
              return (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "9px 0",
                    borderBottom: "1px solid #F4F6F8",
                  }}
                >
                  <span
                    style={{ fontSize: 12, color: "#5C6F82" }}
                  >
                    {item.label}
                  </span>
                  {(item as { editable?: boolean }).editable ? (
                    <EditableValue
                      value={values[key]}
                      onSave={(v) =>
                        setValues((prev) => ({
                          ...prev,
                          [key]: v,
                        }))
                      }
                    />
                  ) : (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#2C3E50",
                      }}
                    >
                      {values[key]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeView, setActiveView] =
    useState<View>("dashboard");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = NOTIFICATIONS.filter(
    (n) => !n.read,
  ).length;

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "#F4F6F8",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <Toaster position="bottom-right" richColors />
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
      />

      {/* Click-away overlay for notifications */}
      {notifOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 400 }}
          onClick={() => setNotifOpen(false)}
        />
      )}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Top Bar */}
        <header
          style={{
            background: "#fff",
            borderBottom: "1px solid #E2E8F0",
            padding: "0 24px",
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 12, color: "#5C6F82" }}>
              PMO
            </span>
            <span style={{ fontSize: 12, color: "#E2E8F0" }}>
              ›
            </span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#2C3E50",
              }}
            >
              {VIEW_LABELS[activeView]}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <button
              onClick={() => setSearchOpen(true)}
              style={{
                background: "transparent",
                border: "1px solid #E2E8F0",
                borderRadius: 6,
                padding: "5px 12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "#5C6F82",
              }}
            >
              <Search size={12} />
              Buscar...
              <kbd
                style={{
                  fontSize: 9,
                  color: "#5C6F82",
                  background: "#F4F6F8",
                  border: "1px solid #E2E8F0",
                  borderRadius: 3,
                  padding: "1px 5px",
                  marginLeft: 4,
                }}
              >
                ⌘K
              </kbd>
            </button>
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setNotifOpen((o) => !o)}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#5C6F82",
                  position: "relative",
                  padding: 5,
                }}
              >
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: 3,
                      right: 3,
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "#E74C3C",
                      border: "2px solid #fff",
                    }}
                  />
                )}
              </button>
              {notifOpen && (
                <NotificationsPanel
                  onClose={() => setNotifOpen(false)}
                />
              )}
            </div>
            <button
              onClick={() =>
                toast.info(
                  "Centro de Ayuda PMO — próximamente disponible",
                )
              }
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "#5C6F82",
                padding: 5,
              }}
            >
              <HelpCircle size={17} />
            </button>
          </div>
        </header>

        {/* Content */}
        <main style={{ flex: 1, overflowY: "auto" }}>
          {activeView === "dashboard" && (
            <Dashboard onNavigate={setActiveView} />
          )}
          {activeView === "portfolio-estrategico" && (
            <PortfolioDetail portfolio="Estratégico" />
          )}
          {activeView === "portfolio-empresas" && (
            <PortfolioDetail portfolio="Empresas" />
          )}
          {activeView === "projects" && <ProjectsTable />}
          {activeView === "narratives" && <ProjectNarratives />}
          {activeView === "risks" && <RisksView />}
          {activeView === "budget" && <BudgetCharts />}
          {activeView === "analytics" && (
            <AnalyticsIntelligence
              onNavigateToReport={() => setActiveView("report")}
            />
          )}
          {activeView === "report" && <ReportGeneratorV2 />}
          {activeView === "governance" && <GovernanceView />}
          {activeView === "data-quality" && (
            <DataQualityOperations />
          )}
          {activeView === "data-ingestion" && <DataIngestion />}
          {activeView === "settings" && <SettingsView />}
        </main>
      </div>

      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onNavigate={setActiveView}
        />
      )}
    </div>
  );
}