import type { RefObject } from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FileText,
  RefreshCw,
  Send,
  UploadCloud,
  X,
} from "lucide-react";
import { describeBatchStatus } from "../../domain/pmo/ingestionBatch.js";
import { HuTag } from "./HuTag";
import { card, formatSize, h2, primaryButton, secondaryButton, statusTone } from "./styles";

type UploadState = "idle" | "selected" | "uploading" | "done";

export function BatchUploadPanel({
  period,
  setPeriod,
  files,
  uploadState,
  dragOver,
  setDragOver,
  lastResult,
  previewBatch,
  fileInputRef,
  onFilesSelect,
  onConfirm,
  onReset,
  onRestoreDemo,
}: {
  period: string;
  setPeriod: (value: string) => void;
  files: File[];
  uploadState: UploadState;
  dragOver: boolean;
  setDragOver: (value: boolean) => void;
  lastResult: string | null;
  previewBatch: any;
  fileInputRef: RefObject<HTMLInputElement>;
  onFilesSelect: (files: File[]) => void;
  onConfirm: () => void;
  onReset: () => void;
  onRestoreDemo: () => void;
}) {
  return (
    <div style={card}>
      <h3 style={h2}>
        <UploadCloud size={15} color="#008A4E" /> Crear lote de ingesta <HuTag code="HU-01" /><HuTag code="HU-02" /><HuTag code="HU-03" />
      </h3>

      <label style={{ fontSize: 11, color: "#5C6F82", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
        <Calendar size={12} /> Periodo de reporte
      </label>
      <input
        value={period}
        onChange={(event) => setPeriod(event.target.value)}
        style={{
          width: "100%",
          padding: "8px 10px",
          border: "1px solid #E2E8F0",
          borderRadius: 6,
          fontSize: 12,
          marginTop: 4,
          marginBottom: 14,
          boxSizing: "border-box",
        }}
      />

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".csv,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
        style={{ display: "none" }}
        onChange={(event) => {
          onFilesSelect(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />

      <div
        onDragOver={(event) => { event.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragOver(false);
          onFilesSelect(Array.from(event.dataTransfer.files));
        }}
        style={{
          border: `2px dashed ${uploadState === "done" ? "#008A4E" : dragOver ? "#3498DB" : files.length > 0 ? "#008A4E" : "#E2E8F0"}`,
          borderRadius: 10,
          padding: 22,
          textAlign: "center",
          background: uploadState === "done" ? "#F0FBF5" : dragOver ? "#EBF5FB" : files.length > 0 ? "#FAFFF8" : "#FAFBFC",
          transition: "all 0.2s",
        }}
      >
        <DropContent
          files={files}
          uploadState={uploadState}
          lastResult={lastResult}
          fileInputRef={fileInputRef}
          onConfirm={onConfirm}
          onReset={onReset}
          onRestoreDemo={onRestoreDemo}
        />
      </div>

      {previewBatch && <BatchPreview batch={previewBatch} />}
    </div>
  );
}

function DropContent({
  files,
  uploadState,
  lastResult,
  fileInputRef,
  onConfirm,
  onReset,
  onRestoreDemo,
}: {
  files: File[];
  uploadState: UploadState;
  lastResult: string | null;
  fileInputRef: RefObject<HTMLInputElement>;
  onConfirm: () => void;
  onReset: () => void;
  onRestoreDemo: () => void;
}) {
  if (uploadState === "uploading") {
    return (
      <>
        <div style={{ width: 32, height: 32, border: "3px solid #008A4E", borderTop: "3px solid transparent", borderRadius: "50%", margin: "0 auto 10px", animation: "spin 0.8s linear infinite" }} />
        <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#008A4E" }}>Preparando lote...</div>
        <div style={{ fontSize: 11, color: "#5C6F82", marginTop: 4 }}>Clasificando archivos y generando plan Edge-ready</div>
      </>
    );
  }

  if (uploadState === "done") {
    return (
      <>
        <CheckCircle2 size={32} color="#008A4E" style={{ marginBottom: 8 }} />
        <div style={{ fontWeight: 700, color: "#008A4E", fontSize: 13, marginBottom: 4 }}>Lote registrado</div>
        <div style={{ fontSize: 12, color: "#2C3E50", marginBottom: 6 }}>{files.length} archivo(s) preparados</div>
        {lastResult && <div style={{ fontSize: 12, color: "#5C6F82", marginBottom: 12 }}>{lastResult}</div>}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onRestoreDemo} style={secondaryButton("#A86A00", "#FEF6E7", "#F1C40F60")}>
            <RefreshCw size={12} /> Restaurar demo
          </button>
          <button onClick={onReset} style={secondaryButton("#5C6F82", "#fff", "#E2E8F0")}><X size={12} /> Nuevo lote</button>
        </div>
      </>
    );
  }

  if (files.length > 0) {
    return (
      <>
        <FileText size={32} color="#008A4E" style={{ marginBottom: 8 }} />
        <div style={{ fontWeight: 700, color: "#2C3E50", fontSize: 13, marginBottom: 4 }}>Archivos seleccionados</div>
        <div style={{ fontSize: 12, color: "#2C3E50", marginBottom: 12 }}>{files.length} archivo(s) del periodo</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onConfirm} style={primaryButton}><Send size={13} /> Confirmar lote</button>
          <button onClick={onReset} style={secondaryButton("#5C6F82", "#fff", "#E2E8F0")}>Cancelar</button>
        </div>
      </>
    );
  }

  return (
    <>
      <UploadCloud size={32} color="#008A4E" style={{ marginBottom: 8 }} />
      <div style={{ fontWeight: 700, color: "#2C3E50", fontSize: 13, marginBottom: 4 }}>Arrastra los insumos del mes</div>
      <div style={{ fontSize: 11, color: "#5C6F82", marginBottom: 12 }}>Minimo PDF/CSV - Word, Excel y PowerPoint quedan marcados para conversion</div>
      <button onClick={() => fileInputRef.current?.click()} style={primaryButton}>Seleccionar archivos</button>
    </>
  );
}

function BatchPreview({ batch }: { batch: any }) {
  const tone = statusTone(describeBatchStatus(batch.status));
  return (
    <div style={{ marginTop: 14, display: "grid", gap: 12 }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 12,
        padding: "10px 12px",
        background: tone.background,
        border: `1px solid ${tone.border}`,
        borderRadius: 8,
        color: tone.color,
        fontSize: 12,
        fontWeight: 700,
      }}>
        <span>{describeBatchStatus(batch.status)}</span>
        <span>{batch.promptVersion}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
        <Metric label="Archivos" value={batch.summary.fileCount} />
        <Metric label="PDF/CSV IA" value={batch.summary.aiReadyCount} />
        <Metric label="Conversion" value={batch.summary.conversionPendingCount} />
        <Metric label="Revision" value={batch.summary.blockedCount} />
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        {batch.sourceFiles.map((file: any) => <SourceFileRow key={file.id} file={file} />)}
      </div>

      <div style={{ padding: "10px 12px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8 }}>
        <div style={{ fontSize: 11, color: "#5C6F82", fontWeight: 700, marginBottom: 6 }}>Plan de Edge Functions</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {batch.edgeFunctionPlan.map((step: string) => (
            <span key={step} style={{ fontSize: 10, color: "#2C3E50", background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "3px 8px" }}>
              {step}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ border: "1px solid #E2E8F0", borderRadius: 8, padding: 10, background: "#fff" }}>
      <div style={{ fontSize: 18, fontWeight: 800, color: "#2C3E50", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 10, color: "#5C6F82", marginTop: 4 }}>{label}</div>
    </div>
  );
}

function SourceFileRow({ file }: { file: any }) {
  const status = file.overLimit ? "bloqueado" : file.supportedForAi ? "listo IA" : file.conversionTarget ? `convertir a ${file.conversionTarget}` : "sin soporte";
  const tone = statusTone(status);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 10, alignItems: "center", border: "1px solid #E2E8F0", borderRadius: 8, padding: 10 }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#2C3E50", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{file.name}</div>
        <div style={{ fontSize: 10, color: "#5C6F82", marginTop: 2 }}>{file.detectedFormat.toUpperCase()} - {formatSize(file.sizeBytes)}</div>
      </div>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 700, color: tone.color, background: tone.background, border: `1px solid ${tone.border}`, borderRadius: 14, padding: "3px 8px" }}>
        {file.overLimit && <AlertTriangle size={11} />} {status}
      </span>
    </div>
  );
}
