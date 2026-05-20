import { Download, FileSpreadsheet } from "lucide-react";
import { toast } from "sonner";
import { buildTemplateCsv, MASTER_FILE_FIELDS } from "../../domain/pmo/schema.js";
import { downloadBlob } from "../../shared/download";
import { card, h2, secondaryButton } from "./styles";

export function TemplatePanel() {
  return (
    <div style={card}>
      <h3 style={h2}><FileSpreadsheet size={15} color="#008A4E" /> Plantilla PMO v2.1</h3>
      <p style={{ fontSize: 12, color: "#5C6F82", margin: "0 0 12px" }}>
        CSV sigue siendo el contrato estructurado local. PDF se recibe como insumo para IA y otros formatos se preparan para conversion a PDF/CSV.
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
            {MASTER_FILE_FIELDS.map((field) => (
              <tr key={field.key} style={{ borderTop: "1px solid #F4F6F8" }}>
                <td style={{ padding: 8, fontFamily: "monospace", color: "#2C3E50" }}>{field.key}</td>
                <td style={{ padding: 8, color: "#2C3E50" }}>{field.label}</td>
                <td style={{ padding: 8, color: "#5C6F82" }}>{field.sample}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={downloadTemplate} style={{ ...secondaryButton("#008A4E", "#fff", "#008A4E"), marginTop: 12 }}>
        <Download size={13} /> Descargar plantilla CSV
      </button>
    </div>
  );
}

function downloadTemplate() {
  downloadBlob(buildTemplateCsv(), "plantilla-pmo-v2.1.csv", "text/csv;charset=utf-8");
  toast.success("Plantilla PMO v2.1 descargada");
}
