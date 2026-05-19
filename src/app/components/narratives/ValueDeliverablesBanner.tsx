import { Star } from "lucide-react";
import type { Project } from "../../data/mockData";
import { COLOR } from "../../shared/tokens";

export function ValueDeliverablesBanner({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <div style={{
      background: "linear-gradient(135deg, #E8F5EE 0%, #F0FBF0 100%)",
      borderRadius: 12, padding: "16px 20px",
      border: `1px solid ${COLOR.primaryLime}40`,
      display: "flex", gap: 16, alignItems: "center",
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10, background: COLOR.primaryLime,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <Star size={20} color="#fff" />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLOR.ink, marginBottom: 4 }}>
          Entregables de Valor del Período (HU-29)
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {projects.map((p) => (
            <span key={p.id} style={{
              fontSize: 11, color: COLOR.primary, background: "#fff",
              padding: "3px 10px", borderRadius: 20, border: `1px solid ${COLOR.primary}30`,
              fontWeight: 500,
            }}>
              {p.name.split(" ").slice(0, 3).join(" ")}…
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
