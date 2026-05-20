import { AlertTriangle, CheckCircle2, History } from "lucide-react";
import { describeBatchStatus } from "../../domain/pmo/ingestionBatch.js";
import { card, h2, statusTone } from "./styles";

export function RecentUploads({ uploads, batches }: { uploads: Array<Record<string, any>>; batches: Array<Record<string, any>> }) {
  return (
    <div style={card}>
      <h3 style={h2}><History size={15} color="#008A4E" /> Cargas y lotes recientes</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ background: "#F4F6F8", textAlign: "left", color: "#5C6F82" }}>
            <th style={{ padding: 10 }}>Periodo</th>
            <th style={{ padding: 10 }}>Origen</th>
            <th style={{ padding: 10 }}>Proyectos</th>
            <th style={{ padding: 10 }}>Fecha</th>
            <th style={{ padding: 10 }}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {uploads.map((upload) => <UploadRow key={upload.id} upload={upload} />)}
        </tbody>
      </table>

      {batches.length > 0 && (
        <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
          {batches.slice(0, 3).map((batch) => (
            <BatchRow key={batch.id} batch={batch} />
          ))}
        </div>
      )}

      <div style={{
        marginTop: 14,
        padding: "10px 12px",
        background: "#FEF6E7",
        border: "1px solid #F1C40F40",
        borderRadius: 8,
        fontSize: 11,
        color: "#2C3E50",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}>
        <AlertTriangle size={14} color="#A86A00" />
        Los lotes PDF/CSV quedan listos para que la Edge Function procese archivo por archivo con el prompt versionado.
      </div>
    </div>
  );
}

function UploadRow({ upload }: { upload: Record<string, any> }) {
  const tone = statusTone(upload.status);
  return (
    <tr style={{ borderTop: "1px solid #F4F6F8" }}>
      <td style={{ padding: 10, fontWeight: 600, color: "#2C3E50" }}>{upload.period}</td>
      <td style={{ padding: 10, color: "#5C6F82" }}>{upload.fileName ?? upload.extractionMode ?? "CSV"}</td>
      <td style={{ padding: 10, color: "#5C6F82" }}>{upload.projects}</td>
      <td style={{ padding: 10, color: "#5C6F82", fontFamily: "monospace" }}>{new Date(upload.uploadedAt).toLocaleString("es-CO")}</td>
      <td style={{ padding: 10 }}>
        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          fontSize: 11,
          fontWeight: 700,
          color: tone.color,
          background: tone.background,
          border: `1px solid ${tone.border}`,
          padding: "2px 10px",
          borderRadius: 20,
        }}>
          <CheckCircle2 size={11} /> {upload.status}
        </span>
      </td>
    </tr>
  );
}

function BatchRow({ batch }: { batch: Record<string, any> }) {
  const label = describeBatchStatus(batch.status);
  const tone = statusTone(label);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center", padding: "9px 10px", border: "1px solid #E2E8F0", borderRadius: 8 }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#2C3E50" }}>{batch.period}</div>
        <div style={{ fontSize: 10, color: "#5C6F82" }}>{batch.summary.fileCount} archivo(s) - {batch.promptVersion}</div>
      </div>
      <span style={{ fontSize: 10, fontWeight: 700, color: tone.color, background: tone.background, border: `1px solid ${tone.border}`, borderRadius: 14, padding: "3px 8px" }}>
        {label}
      </span>
    </div>
  );
}
