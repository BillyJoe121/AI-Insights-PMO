import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { buildIngestionBatch } from "../domain/pmo/ingestionBatch.js";
import { importPeriodFiles, resetPmoStore, usePmoStore } from "../domain/pmo/store";
import { BatchUploadPanel } from "./data-ingestion/BatchUploadPanel";
import { RecentUploads } from "./data-ingestion/RecentUploads";
import { TemplatePanel } from "./data-ingestion/TemplatePanel";

type UploadState = "idle" | "selected" | "uploading" | "done";

export function DataIngestion() {
  const store = usePmoStore();
  const [period, setPeriod] = useState(store.currentPeriod);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewBatch = useMemo(
    () => files.length > 0 ? buildIngestionBatch(period, files) : null,
    [files, period],
  );

  const handleFilesSelect = (nextFiles: File[]) => {
    if (nextFiles.length === 0) return;
    setFiles(nextFiles);
    setUploadState("selected");
    setLastResult(null);
  };

  const confirmUpload = async () => {
    if (files.length === 0) return;
    setUploadState("uploading");
    try {
      const result = await importPeriodFiles(period, files);
      setUploadState("done");

      if (result.mode === "csv_direct") {
        const { errors, warnings, info } = result.store.validation.summary;
        setLastResult(`${result.store.projects.length} proyectos cargados desde CSV - ${errors} errores - ${warnings} advertencias - ${info} N/A admitidos`);
        if (errors > 0) toast.warning(`Lote CSV procesado con ${errors} errores bloqueantes`);
        else toast.success(`Lote CSV procesado correctamente para ${period}`);
        return;
      }

      if (result.mode === "needs_review") {
        setLastResult("Lote registrado con archivos bloqueados o sin conversion definida. Requiere revision antes de enviarse a IA.");
        toast.warning("Lote registrado para revision");
        return;
      }

      setLastResult("Lote registrado y listo para Edge Function. Los PDF/CSV se procesaran uno a uno con pmo-ingestion-v1.");
      toast.info("Lote listo para procesamiento IA");
    } catch (error) {
      setUploadState("selected");
      toast.error(error instanceof Error ? error.message : "No fue posible preparar el lote");
    }
  };

  const reset = () => {
    setFiles([]);
    setUploadState("idle");
    setLastResult(null);
  };

  return (
    <div style={{ padding: 24, maxWidth: 1280, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 22, color: "#2C3E50", marginBottom: 6 }}>
        Ingesta de Datos del Periodo
      </h1>
      <p style={{ fontSize: 13, color: "#5C6F82", margin: "0 0 20px" }}>
        Carga mensual por lote para CSV/PDF, preparacion de conversion documental y procesamiento Edge-ready para HU-01, HU-02, HU-03 y HU-04.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(360px, 0.9fr)", gap: 16, marginBottom: 16 }}>
        <BatchUploadPanel
          period={period}
          setPeriod={setPeriod}
          files={files}
          uploadState={uploadState}
          dragOver={dragOver}
          setDragOver={setDragOver}
          lastResult={lastResult}
          previewBatch={previewBatch}
          fileInputRef={fileInputRef}
          onFilesSelect={handleFilesSelect}
          onConfirm={confirmUpload}
          onReset={reset}
          onRestoreDemo={resetPmoStore}
        />
        <TemplatePanel />
      </div>

      <RecentUploads uploads={store.uploads} batches={store.ingestionBatches ?? []} />
    </div>
  );
}
