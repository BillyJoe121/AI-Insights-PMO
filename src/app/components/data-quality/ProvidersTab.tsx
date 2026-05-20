import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Truck } from "lucide-react";
import { usePmoStore } from "../../domain/pmo/store";
import { card, h2, HuTag, Pill } from "./qualityStyles";

const KEYWORDS = ["proveedor", "tercero", "contratista", "vendor", "suministro", "subcontratista", "tcs"];

export function ProvidersTab() {
  const { projects } = usePmoStore();
  const grouped = useMemo(() => {
    return projects
      .map((project: any) => {
        const items = [...project.risks, project.deviations, project.causes]
          .filter(Boolean)
          .filter((text) => KEYWORDS.some((keyword) => text.toLowerCase().includes(keyword)));
        if (items.length === 0) return null;
        return {
          project: project.name,
          portfolio: project.portfolio,
          items,
          recurrent: items.length > 1,
          action: project.actions[0] ?? "Sin acción asignada",
        };
      })
      .filter(Boolean);
  }, [projects]);
  const [expanded, setExpanded] = useState<string | null>(grouped[0]?.project ?? null);

  return (
    <div style={card}>
      <h3 style={h2}><Truck size={14} color="#008A4E" /> Riesgos por Dependencia de Proveedores <HuTag code="HU-21" /></h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 16px" }}>
        Detección de menciones a proveedores y terceros en riesgos, causas y desviaciones del período cargado.
      </p>
      <div style={{ display: "grid", gap: 8 }}>
        {grouped.map((item: any) => {
          const open = expanded === item.project;
          return (
            <div key={item.project} style={{ border: "1px solid #E2E8F0", borderRadius: 8, background: "#fff", overflow: "hidden" }}>
              <div onClick={() => setExpanded(open ? null : item.project)} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                cursor: "pointer", background: open ? "#F4F6F8" : "#fff",
              }}>
                {open ? <ChevronDown size={16} color="#5C6F82" /> : <ChevronRight size={16} color="#5C6F82" />}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#2C3E50" }}>{item.project}</div>
                  <div style={{ fontSize: 11, color: "#5C6F82" }}>{item.portfolio} · {item.items.length} menciones detectadas</div>
                </div>
                {item.recurrent ? <Pill tone="high">Recurrente</Pill> : <Pill tone="low">Aislada</Pill>}
              </div>
              {open && (
                <div style={{ padding: "10px 14px 14px 38px", borderTop: "1px solid #F4F6F8" }}>
                  {item.items.map((text: string, index: number) => (
                    <div key={index} style={{ fontSize: 12, color: "#2C3E50", padding: "8px 10px", background: "#F9FBFC", border: "1px solid #E2E8F0", borderRadius: 6, marginBottom: 8 }}>
                      <b style={{ color: "#5C6F82", marginRight: 6 }}>#{index + 1}</b>{text}
                    </div>
                  ))}
                  <div style={{ fontSize: 11, color: "#5C6F82" }}><b>Acción asociada:</b> {item.action}</div>
                </div>
              )}
            </div>
          );
        })}
        {grouped.length === 0 && <div style={{ padding: 16, textAlign: "center", color: "#5C6F82", fontSize: 12 }}>Sin menciones de proveedor detectadas.</div>}
      </div>
    </div>
  );
}
