import { useRef, useState } from "react";
import {
  UploadCloud, CheckCircle2, AlertTriangle, FileSpreadsheet,
  Calendar, History, Download, Send, X,
} from "lucide-react";
import { toast } from "sonner";
import { downloadBlob, generateCsvFromRows } from "../shared/download";

const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #E2E8F0",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
};

const h2: React.CSSProperties = {
  fontFamily: "Montserrat, sans-serif",
  fontWeight: 700,
  fontSize: 14,
  color: "#2C3E50",
  margin: "0 0 12px",
  display: "flex",
  alignItems: "center",
  gap: 8,
};

function HuTag({ code }: { code: string }) {
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, color: "#008A4E", background: "#E8F5EE",
      border: "1px solid #008A4E30", borderRadius: 4, padding: "1px 6px",
    }}>{code}</span>
  );
}

const REQUIRED_FIELDS = [
  { key: "id",                    label: "ID Proyecto",        sample: "P001" },
  { key: "name",                  label: "Nombre del proyecto", sample: "Transformación Digital" },
  { key: "portfolio",             label: "Portafolio",          sample: "Estratégico / Empresas" },
  { key: "phase",                 label: "Fase",                sample: "Inicio / Planeación / Ejecución / Cierre" },
  { key: "health",                label: "Salud (%)",           sample: "0 — 100" },
  { key: "timeCompliance",        label: "Cumplimiento tiempo", sample: "0 — 100" },
  { key: "costCompliance",        label: "Cumplimiento costo",  sample: "0 — 100" },
  { key: "milestonesCompliance",  label: "Cumplimiento hitos",  sample: "0 — 100" },
  { key: "budgetPlanned",         label: "Presupuesto plan.",   sample: "Número entero (COP)" },
  { key: "budgetExecuted",        label: "Presupuesto ejec.",   sample: "Número entero (COP)" },
];

type UploadState = "idle" | "selected" | "uploading" | "done";

const RECENT = [
  { period: "Mayo 2025",    projects: 24, status: "Publicado", when: "2025-05-31 08:14", by: "Jefe de PMO" },
  { period: "Abril 2025",   projects: 23, status: "Publicado", when: "2025-04-30 17:42", by: "Jefe de PMO" },
  { period: "Marzo 2025",   projects: 22, status: "Publicado", when: "2025-03-31 18:10", by: "Analista PMO" },
  { period: "Febrero 2025", projects: 21, status: "Publicado", when: "2025-02-28 16:58", by: "Analista PMO" },
];

function downloadTemplate() {
  const headers = REQUIRED_FIELDS.map((f) => f.key);
  const sampleRow = REQUIRED_FIELDS.map((f) => f.sample);
  const csv = generateCsvFromRows(headers, [sampleRow]);
  downloadBlob(csv, "plantilla-pmo-v2.1.csv", "text/csv;charset=utf-8");
  toast.success("Plantilla PMO v2.1 descargada");
}

export function DataIngestion() {
  const [period, setPeriod] = useState("Mayo 2025");
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [file, setFile] = useState<{ name: string; size: string } | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFileSelect = (f: File) => {
    const allowed = [".xlsx", ".xls", ".csv"];
    const ext = f.name.slice(f.name.lastIndexOf(".")).toLowerCase();
    if (!allowed.includes(ext)) {
      toast.error("Formato no válido. Use XLSX o CSV.");
      return;
    }
    if (f.size > 20 * 1024 * 1024) {
      toast.error("El archivo supera el límite de 20 MB.");
      return;
    }
    setFile({ name: f.name, size: formatSize(f.size) });
    setUploadState("selected");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFileSelect(f);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFileSelect(f);
  };

  const confirmUpload = () => {
    if (!file) return;
    setUploadState("uploading");
    // TODO: replace with real API call → POST /api/ingestion/upload
    setTimeout(() => {
      setUploadState("done");
      toast.success(`Archivo «${file.name}» procesado correctamente para el período ${period}`);
    }, 1500);
  };

  const reset = () => {
    setFile(null);
    setUploadState("idle");
  };

  return (
    <div style={{ padding: 24, maxWidth: 1280, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", marginBottom: 6 }}>
        Ingesta de Datos del Período
      </h1>
      <p style={{ fontSize: 13, color: "#5C6F82", margin: "0 0 20px" }}>
        Carga mensual del archivo maestro de proyectos. Una vez procesado, los pasos de calidad de datos y generación del informe quedan disponibles — HU-01, HU-02, HU-03, HU-04
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={card}>
          <h3 style={h2}>
            <UploadCloud size={15} color="#008A4E" /> Cargar archivo del período <HuTag code="HU-01" /><HuTag code="HU-04" />
          </h3>

          <label style={{ fontSize: 11, color: "#5C6F82", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
            <Calendar size={12} /> Período de reporte
          </label>
          <input
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            style={{
              width: "100%", padding: "8px 10px", border: "1px solid #E2E8F0",
              borderRadius: 6, fontSize: 12, marginTop: 4, marginBottom: 14, boxSizing: "border-box",
            }}
          />

          {/* Hidden real file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            style={{ display: "none" }}
            onChange={handleInputChange}
          />

          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            style={{
              border: `2px dashed ${uploadState === "done" ? "#008A4E" : dragOver ? "#3498DB" : file ? "#008A4E" : "#E2E8F0"}`,
              borderRadius: 10, padding: 24, textAlign: "center",
              background: uploadState === "done" ? "#F0FBF5" : dragOver ? "#EBF5FB" : file ? "#FAFFF8" : "#FAFBFC",
              transition: "all 0.2s",
            }}
          >
            {uploadState === "done" ? (
              <>
                <CheckCircle2 size={32} color="#008A4E" style={{ marginBottom: 8 }} />
                <div style={{ fontWeight: 700, color: "#008A4E", fontSize: 13, marginBottom: 4 }}>
                  Archivo procesado correctamente
                </div>
                <div style={{ fontSize: 12, color: "#2C3E50", fontFamily: "monospace", marginBottom: 12 }}>
                  {file?.name} · {file?.size}
                </div>
                <button
                  onClick={reset}
                  style={{
                    background: "#fff", color: "#5C6F82",
                    border: "1px solid #E2E8F0", borderRadius: 6,
                    padding: "6px 14px", cursor: "pointer", fontSize: 11, fontWeight: 600,
                    display: "inline-flex", alignItems: "center", gap: 6,
                  }}
                >
                  <X size={12} /> Nueva carga
                </button>
              </>
            ) : uploadState === "uploading" ? (
              <>
                <div style={{ width: 32, height: 32, border: "3px solid #008A4E", borderTop: "3px solid transparent", borderRadius: "50%", margin: "0 auto 10px", animation: "spin 0.8s linear infinite" }} />
                <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#008A4E" }}>Procesando archivo…</div>
                <div style={{ fontSize: 11, color: "#5C6F82", marginTop: 4 }}>Validando campos y detectando anomalías</div>
              </>
            ) : file ? (
              <>
                <FileSpreadsheet size={32} color="#008A4E" style={{ marginBottom: 8 }} />
                <div style={{ fontWeight: 700, color: "#2C3E50", fontSize: 13, marginBottom: 4 }}>
                  Archivo seleccionado
                </div>
                <div style={{ fontSize: 12, color: "#2C3E50", fontFamily: "monospace", marginBottom: 12 }}>
                  {file.name} · {file.size}
                </div>
                <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                  <button
                    onClick={confirmUpload}
                    style={{
                      background: "#008A4E", color: "#fff", border: "none",
                      borderRadius: 6, padding: "8px 18px", cursor: "pointer",
                      fontSize: 12, fontWeight: 600,
                      display: "inline-flex", alignItems: "center", gap: 6,
                    }}
                  >
                    <Send size={13} /> Confirmar y procesar
                  </button>
                  <button
                    onClick={reset}
                    style={{
                      background: "#fff", color: "#5C6F82",
                      border: "1px solid #E2E8F0", borderRadius: 6,
                      padding: "8px 14px", cursor: "pointer", fontSize: 11, fontWeight: 600,
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </>
            ) : (
              <>
                <UploadCloud size={32} color="#008A4E" style={{ marginBottom: 8 }} />
                <div style={{ fontWeight: 700, color: "#2C3E50", fontSize: 13, marginBottom: 4 }}>
                  Arrastra el archivo de proyectos del mes
                </div>
                <div style={{ fontSize: 11, color: "#5C6F82", marginBottom: 12 }}>
                  XLSX o CSV · máximo 20 MB · Plantilla PMO v2.1
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    background: "#008A4E", color: "#fff", border: "none",
                    borderRadius: 6, padding: "8px 18px", cursor: "pointer",
                    fontSize: 12, fontWeight: 600,
                  }}
                >
                  Seleccionar archivo
                </button>
              </>
            )}
          </div>

          <div style={{
            marginTop: 14, padding: "10px 12px",
            background: "#EBF5FB", border: "1px solid #3498DB30",
            borderRadius: 8, fontSize: 11, color: "#2C3E50",
          }}>
            <b style={{ color: "#3498DB" }}>Siguiente paso:</b> al confirmar la carga, los módulos de validación (HU-05), detección de anomalías (HU-06) y consolidación por portafolio (HU-02) se ejecutan automáticamente.
          </div>
        </div>

        <div style={card}>
          <h3 style={h2}>
            <FileSpreadsheet size={15} color="#008A4E" /> Plantilla PMO v2.1 — Campos requeridos
          </h3>
          <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 12px" }}>
            La plantilla oficial define los campos mínimos para que la ingesta sea válida. Descárguela antes de preparar el archivo del período.
          </p>
          <div style={{ maxHeight: 280, overflowY: "auto", border: "1px solid #E2E8F0", borderRadius: 8 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
              <thead style={{ position: "sticky", top: 0 }}>
                <tr style={{ background: "#F4F6F8", textAlign: "left", color: "#5C6F82" }}>
                  <th style={{ padding: 8 }}>Campo</th>
                  <th style={{ padding: 8 }}>Etiqueta</th>
                  <th style={{ padding: 8 }}>Formato esperado</th>
                </tr>
              </thead>
              <tbody>
                {REQUIRED_FIELDS.map((f) => (
                  <tr key={f.key} style={{ borderTop: "1px solid #F4F6F8" }}>
                    <td style={{ padding: 8, fontFamily: "monospace", color: "#2C3E50" }}>{f.key}</td>
                    <td style={{ padding: 8, color: "#2C3E50" }}>{f.label}</td>
                    <td style={{ padding: 8, color: "#5C6F82" }}>{f.sample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={downloadTemplate}
            style={{
              marginTop: 12, display: "inline-flex", alignItems: "center", gap: 6,
              background: "#fff", color: "#008A4E", border: "1px solid #008A4E",
              borderRadius: 6, padding: "8px 14px", cursor: "pointer",
              fontSize: 12, fontWeight: 600,
            }}
          >
            <Download size={13} /> Descargar plantilla CSV
          </button>
        </div>
      </div>

      <div style={card}>
        <h3 style={h2}>
          <History size={15} color="#008A4E" /> Cargas Recientes
        </h3>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ background: "#F4F6F8", textAlign: "left", color: "#5C6F82" }}>
              <th style={{ padding: 10 }}>Período</th>
              <th style={{ padding: 10 }}>Proyectos</th>
              <th style={{ padding: 10 }}>Subido por</th>
              <th style={{ padding: 10 }}>Fecha de carga</th>
              <th style={{ padding: 10 }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {RECENT.map((r) => (
              <tr key={r.period} style={{ borderTop: "1px solid #F4F6F8" }}>
                <td style={{ padding: 10, fontWeight: 600, color: "#2C3E50" }}>{r.period}</td>
                <td style={{ padding: 10, color: "#5C6F82" }}>{r.projects}</td>
                <td style={{ padding: 10, color: "#5C6F82" }}>{r.by}</td>
                <td style={{ padding: 10, color: "#5C6F82", fontFamily: "monospace" }}>{r.when}</td>
                <td style={{ padding: 10 }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    fontSize: 11, fontWeight: 700, color: "#1F7A3D",
                    background: "#EAF7EE", padding: "2px 10px", borderRadius: 20,
                    border: "1px solid #27AE6040",
                  }}>
                    <CheckCircle2 size={11} /> {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{
          marginTop: 14, padding: "10px 12px",
          background: "#FEF6E7", border: "1px solid #F1C40F40",
          borderRadius: 8, fontSize: 11, color: "#2C3E50",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <AlertTriangle size={14} color="#A86A00" />
          Las cargas históricas son inmutables: para corregir un período publicado, suba una nueva versión que quedará registrada en Gobierno y Auditoría (HU-44).
        </div>
      </div>
    </div>
  );
}
