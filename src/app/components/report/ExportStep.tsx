import { useState } from "react";
import { CheckCircle, Download, RefreshCw, Copy, Check } from "lucide-react";
import { COLOR, FONT_HEAD } from "../../shared/tokens";
import { TONES, AUDIENCES, type ToneOption, type AudienceOption, type VersionType } from "./types";
import { downloadBlob } from "../../shared/download";
import { toast } from "sonner";

interface Props {
  tone: ToneOption;
  audience: AudienceOption;
  versionType: VersionType;
  approvedCount: number;
  onBack: () => void;
  onNew: () => void;
}

const FORMATS = [
  { format: "PDF Ejecutivo", icon: "📄", desc: "Portada, tablas, gráficos y estilos corporativos Coomeva. Listo para presidencia.", color: COLOR.danger, ext: "pdf", mime: "application/pdf" },
  { format: "Word Editable", icon: "📝", desc: "Documento editable con estructura y estilos PMO. Para ajustes finales en Word.", color: COLOR.info, ext: "docx", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { format: "Resumen PPT",   icon: "📊", desc: "Presentación ejecutiva de 10 slides con los indicadores clave del portafolio.", color: COLOR.warn, ext: "pptx", mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation" },
];

function buildReportContent(tone: ToneOption, audience: AudienceOption, versionType: VersionType): string {
  return `INFORME PMO CORPORATIVA — COOMEVA
Período: Mayo 2025 | ID: RPT-2025-05-v2
Tono: ${TONES[tone].label} | Audiencia: ${AUDIENCES[audience].label} | Versión: ${versionType === "corta" ? "Resumen Ejecutivo" : "Informe Completo"}

═══════════════════════════════════════
RESUMEN EJECUTIVO
El portafolio corporativo cierra mayo 2025 con una salud global del 84%.
3 proyectos en estado crítico requieren decisión ejecutiva.

INDICADORES DEL PORTAFOLIO
• Tiempo:   88%
• Costo:    82%
• Hitos:    86%
• Salud:    84%

Generado automáticamente por PMO-NLG v2.1
TODO: conectar a backend → GET /api/report/export?id=RPT-2025-05-v2&format={ext}
`;
}

export function ExportStep({ tone, audience, versionType, approvedCount, onBack, onNew }: Props) {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const summary = [
    { label: "ID Versión", value: "RPT-2025-05-v2" },
    { label: "Período", value: "Mayo 2025" },
    { label: "Tono", value: TONES[tone].label },
    { label: "Audiencia", value: AUDIENCES[audience].label },
    { label: "Tipo", value: versionType === "corta" ? "Resumen" : "Completo" },
    { label: "Estado", value: "Listo para publicar" },
  ];

  const handleExport = async (opt: typeof FORMATS[0]) => {
    setDownloading(opt.format);
    // TODO: replace with real API call → GET /api/report/export?id=RPT-2025-05-v2&format=pdf
    await new Promise((r) => setTimeout(r, 800));
    const content = buildReportContent(tone, audience, versionType);
    downloadBlob(content, `Informe-PMO-Mayo2025.${opt.ext}`, "text/plain;charset=utf-8");
    setDownloading(null);
    toast.success(`${opt.format} descargado correctamente (HU-41)`);
  };

  const copySummary = () => {
    const text = summary.map((i) => `${i.label}: ${i.value}`).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSummary(true);
      toast.success("Resumen copiado al portapapeles");
      setTimeout(() => setCopiedSummary(false), 2000);
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{
        background: COLOR.primaryBg, border: `1px solid ${COLOR.primary}`,
        borderRadius: 12, padding: "16px 20px",
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <CheckCircle size={22} color={COLOR.primary} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLOR.primary }}>
            Informe aprobado — listo para exportar
          </div>
          <div style={{ fontSize: 12, color: COLOR.inkMuted }}>
            {approvedCount} secciones aprobadas · Tono {TONES[tone].label} · {AUDIENCES[audience].label} · {versionType === "corta" ? "Versión Resumen" : "Versión Completa"}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {FORMATS.map((opt) => (
          <div
            key={opt.format}
            style={{
              background: "#fff", borderRadius: 12, padding: 20,
              border: `1px solid ${COLOR.border}`, textAlign: "center",
              transition: "border 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.border = `1px solid ${opt.color}60`}
            onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.border = `1px solid ${COLOR.border}`}
          >
            <div style={{ fontSize: 36, marginBottom: 10 }}>{opt.icon}</div>
            <div style={{
              fontSize: 14, fontWeight: 700, color: COLOR.ink,
              marginBottom: 6, fontFamily: FONT_HEAD,
            }}>
              {opt.format}
            </div>
            <div style={{ fontSize: 12, color: COLOR.inkMuted, marginBottom: 16 }}>{opt.desc}</div>
            <button
              onClick={() => handleExport(opt)}
              disabled={downloading === opt.format}
              style={{
                width: "100%", padding: 9, background: downloading === opt.format ? `${opt.color}80` : opt.color,
                color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 600,
                cursor: downloading === opt.format ? "wait" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}
            >
              <Download size={14} />
              {downloading === opt.format ? "Descargando…" : "Exportar (HU-41)"}
            </button>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLOR.border}` }}>
        <h3 style={{
          fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 14, color: COLOR.ink,
          margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8,
        }}>
          {copiedSummary ? <Check size={14} color={COLOR.primary} /> : <Copy size={14} color={COLOR.inkMuted} />}
          Versión que se guardará (HU-44)
          <button
            onClick={copySummary}
            style={{
              marginLeft: "auto", fontSize: 11, color: COLOR.inkMuted,
              background: "none", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 4,
            }}
          >
            {copiedSummary ? "Copiado ✓" : "Copiar"}
          </button>
        </h3>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {summary.map((item) => (
            <div key={item.label}>
              <div style={{ fontSize: 11, color: COLOR.inkMuted }}>{item.label}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLOR.ink }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={onBack}
          style={{
            padding: "10px 20px", border: `1px solid ${COLOR.border}`,
            borderRadius: 8, background: "#fff", fontSize: 13,
            cursor: "pointer", color: COLOR.inkMuted,
          }}
        >
          ← Volver a revisión
        </button>
        <button
          onClick={onNew}
          style={{
            padding: "10px 20px", border: `1px solid ${COLOR.primary}`,
            borderRadius: 8, background: COLOR.primaryBg, fontSize: 13,
            cursor: "pointer", color: COLOR.primary, fontWeight: 600,
            display: "flex", alignItems: "center", gap: 6,
          }}
        >
          <RefreshCw size={13} />
          Nuevo informe
        </button>
      </div>
    </div>
  );
}
