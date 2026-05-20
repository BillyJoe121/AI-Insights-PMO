import { useState } from "react";
import { Bug, CheckCircle2, Link as LinkIcon, RefreshCw, XCircle } from "lucide-react";
import { toast } from "sonner";
import { usePmoStore } from "../../domain/pmo/store";
import { card, h2, HuTag } from "./qualityStyles";

export function LinksTab() {
  const { currentPeriod } = usePmoStore();
  const [revalidating, setRevalidating] = useState(false);
  const [links, setLinks] = useState([
    { id: 1, portfolio: "Estratégico", label: `Indicadores detallados — ${currentPeriod}`, url: "https://intranet.coomeva.com/pmo/indicadores", status: "ok" },
    { id: 2, portfolio: "Empresas", label: `Actividades y logros — ${currentPeriod}`, url: "https://intranet.coomeva.com/pmo/actividades", status: "ok" },
    { id: 3, portfolio: "Global", label: "Glosario corporativo de siglas", url: "https://intranet.coomeva.com/glosario", status: "broken" },
  ]);

  const revalidateAll = () => {
    setRevalidating(true);
    setTimeout(() => {
      setLinks((prev) => prev.map((link) => ({ ...link, status: link.url.includes("glosario") ? "broken" : "ok" })));
      setRevalidating(false);
      toast.success("Revalidación completada");
    }, 700);
  };

  return (
    <div style={card}>
      <h3 style={h2}><LinkIcon size={14} color="#008A4E" /> Enlaces y Anexos del Informe <HuTag code="HU-36" /><HuTag code="HU-37" /></h3>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: "#5C6F82" }}>{links.filter((link) => link.status === "ok").length} OK · {links.filter((link) => link.status === "broken").length} rotos</div>
        <button onClick={revalidateAll} disabled={revalidating} style={{
          display: "inline-flex", alignItems: "center", gap: 6, background: "#008A4E", color: "#fff",
          border: "none", borderRadius: 6, padding: "7px 14px", cursor: revalidating ? "wait" : "pointer",
          fontSize: 12, fontWeight: 700, opacity: revalidating ? 0.7 : 1,
        }}>
          <RefreshCw size={13} /> {revalidating ? "Revalidando..." : "Revalidar todos"}
        </button>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {links.map((link) => (
          <div key={link.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, border: "1px solid #E2E8F0", borderRadius: 8, background: "#fff" }}>
            {link.status === "ok" ? <CheckCircle2 size={14} color="#1F7A3D" /> : <XCircle size={14} color="#C0392B" />}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{link.label}</div>
              <div style={{ fontSize: 11, color: "#5C6F82" }}>{link.url}</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#5C6F82" }}>{link.portfolio}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorsTab() {
  const { uploads, currentPeriod, validation } = usePmoStore();
  const log = [
    { id: 1, ts: uploads[0]?.uploadedAt ?? new Date().toISOString(), level: "info", module: "Ingesta", msg: `Periodo activo ${currentPeriod} con ${uploads[0]?.projects ?? 0} proyectos` },
    { id: 2, ts: uploads[0]?.uploadedAt ?? new Date().toISOString(), level: validation.hasBlockingErrors ? "error" : "info", module: "Validación", msg: `${validation.summary.errors} errores, ${validation.summary.warnings} advertencias, ${validation.summary.info} N/A admitidos` },
  ];
  const color = (level: string) => level === "error" ? "#C0392B" : level === "warn" ? "#A86A00" : "#1F7A3D";

  return (
    <div style={card}>
      <h3 style={h2}><Bug size={14} color="#008A4E" /> Bitácora de Errores del Sistema <HuTag code="HU-56" /></h3>
      <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 12 }}>
        {log.map((event) => (
          <div key={event.id} style={{ display: "grid", gridTemplateColumns: "190px 70px 110px 1fr", gap: 10, padding: "8px 0", borderBottom: "1px solid #F4F6F8" }}>
            <span style={{ color: "#5C6F82" }}>{new Date(event.ts).toLocaleString("es-CO")}</span>
            <span style={{ color: color(event.level), fontWeight: 700, textTransform: "uppercase" }}>{event.level}</span>
            <span style={{ color: "#2C3E50" }}>{event.module}</span>
            <span style={{ color: "#2C3E50" }}>{event.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
