import { useEffect, useState } from "react";
import { AlertTriangle, Bug, CheckCircle2, FileWarning, Link as LinkIcon, ShieldAlert, Truck } from "lucide-react";
import { usePmoStore } from "../domain/pmo/store";
import { AnomaliesTab } from "./data-quality/AnomaliesTab";
import { ProvidersTab } from "./data-quality/ProvidersTab";
import { ErrorsTab, LinksTab } from "./data-quality/LinksAndErrorsTabs";
import { ValidationTab } from "./data-quality/ValidationTab";

type TabId = "validation" | "anomalies" | "providers" | "links" | "errors";

const TABS: { id: TabId; label: string; hu: string; icon: typeof ShieldAlert }[] = [
  { id: "validation", label: "Validación de Campos", hu: "HU-05", icon: FileWarning },
  { id: "anomalies", label: "Detección de Anomalías", hu: "HU-06", icon: ShieldAlert },
  { id: "providers", label: "Riesgos de Proveedor", hu: "HU-21", icon: Truck },
  { id: "links", label: "Enlaces y Anexos", hu: "HU-36", icon: LinkIcon },
  { id: "errors", label: "Bitácora de Errores", hu: "HU-56", icon: Bug },
];

export function DataQualityOperations() {
  const store = usePmoStore();
  const [tab, setTab] = useState<TabId>("validation");
  const [pendingAnomalies, setPendingAnomalies] = useState(0);

  useEffect(() => {
    const initial = store.projects.filter((project: any) => {
      const overBudget = project.budgetPlanned > 0 && project.budgetExecuted / project.budgetPlanned > 1.05;
      const deteriorated = project.health !== null && project.previousHealth !== null && project.previousHealth - project.health >= 10;
      return overBudget || deteriorated;
    }).length;
    setPendingAnomalies(initial);
  }, [store.projects]);

  return (
    <div style={{ padding: 24, maxWidth: 1280, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", marginBottom: 6 }}>
        Calidad de Datos y Operación
      </h1>
      <p style={{ fontSize: 13, color: "#5C6F82", margin: "0 0 16px" }}>
        Ingesta, validación, anomalías, dependencias de proveedor, enlaces y bitácora — HU-01, HU-05, HU-06, HU-21, HU-36, HU-56
      </p>

      <PeriodBanner pending={pendingAnomalies} blocking={store.validation.hasBlockingErrors} />

      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 14px", borderRadius: 8, cursor: "pointer",
                background: active ? "#008A4E" : "#fff",
                color: active ? "#fff" : "#5C6F82",
                border: `1px solid ${active ? "#008A4E" : "#E2E8F0"}`,
                fontSize: 12, fontWeight: 600,
              }}
            >
              <Icon size={13} />
              {item.label}
              <span style={{
                fontSize: 9, fontWeight: 700, background: active ? "#ffffff30" : "#E8F5EE",
                color: active ? "#fff" : "#008A4E", padding: "1px 5px", borderRadius: 4, marginLeft: 2,
              }}>{item.hu}</span>
            </button>
          );
        })}
      </div>

      {tab === "validation" && <ValidationTab />}
      {tab === "anomalies" && <AnomaliesTab onPendingChange={setPendingAnomalies} />}
      {tab === "providers" && <ProvidersTab />}
      {tab === "links" && <LinksTab />}
      {tab === "errors" && <ErrorsTab />}
    </div>
  );
}

function PeriodBanner({ pending, blocking }: { pending: number; blocking: boolean }) {
  const ok = pending === 0 && !blocking;
  const bg = ok ? "#E8F5EE" : "#FEF6E7";
  const fg = ok ? "#008A4E" : "#A86A00";
  const border = ok ? "#008A4E" : "#F1C40F";
  return (
    <div style={{
      background: bg, border: `1px solid ${border}`, borderRadius: 10,
      padding: "12px 18px", marginBottom: 20,
      display: "flex", alignItems: "center", gap: 12,
    }}>
      {ok ? <CheckCircle2 size={20} color={fg} /> : <AlertTriangle size={20} color={fg} />}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: fg }}>
          {ok ? "Listo para generar informe" : `${blocking ? "Validación bloqueante" : `${pending} anomalías pendientes`}`}
        </div>
        <div style={{ fontSize: 11, color: "#5C6F82" }}>
          Validación, anomalías y enlaces se calculan sobre la última carga real del período.
        </div>
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color: fg, background: "#fff", padding: "4px 10px", borderRadius: 20, border: `1px solid ${border}` }}>
        {ok ? "Operación verde" : "Acción requerida"}
      </span>
    </div>
  );
}
