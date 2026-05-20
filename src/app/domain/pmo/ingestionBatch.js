export const PROMPT_VERSION = "pmo-ingestion-v1";
export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024;

const FORMAT_BY_EXTENSION = {
  ".csv": "csv",
  ".pdf": "pdf",
  ".doc": "word",
  ".docx": "word",
  ".xls": "excel",
  ".xlsx": "excel",
  ".ppt": "powerpoint",
  ".pptx": "powerpoint",
};

const CONVERSION_TARGET_BY_FORMAT = {
  word: "pdf",
  excel: "csv",
  powerpoint: "pdf",
};

export function getFileExtension(fileName = "") {
  const index = fileName.lastIndexOf(".");
  return index >= 0 ? fileName.slice(index).toLowerCase() : "";
}

export function detectSourceFormat(file) {
  const extension = getFileExtension(file.name);
  if (FORMAT_BY_EXTENSION[extension]) return FORMAT_BY_EXTENSION[extension];
  if (file.type === "text/csv") return "csv";
  if (file.type === "application/pdf") return "pdf";
  return "unknown";
}

export function classifySourceFile(file, index = 0, uploadedAt = new Date().toISOString()) {
  const format = detectSourceFormat(file);
  const supportedForAi = format === "csv" || format === "pdf";
  const conversionTarget = CONVERSION_TARGET_BY_FORMAT[format] ?? null;
  const overLimit = Number(file.size ?? 0) > MAX_FILE_SIZE_BYTES;
  const conversionStatus = supportedForAi ? "not_required" : conversionTarget ? "pending" : "unsupported";
  const processingStatus = overLimit
    ? "blocked"
    : supportedForAi
      ? "pending"
      : conversionTarget
        ? "awaiting_conversion"
        : "unsupported";

  return {
    id: buildSourceFileId(file.name, index, uploadedAt),
    name: file.name,
    sizeBytes: Number(file.size ?? 0),
    mimeType: file.type || "application/octet-stream",
    detectedFormat: format,
    supportedForAi,
    conversionStatus,
    conversionTarget,
    processingStatus,
    sequenceNumber: index + 1,
    promptVersion: supportedForAi ? PROMPT_VERSION : null,
    overLimit,
  };
}

export function buildIngestionBatch(period, files, uploadedAt = new Date().toISOString()) {
  const sourceFiles = Array.from(files).map((file, index) => classifySourceFile(file, index, uploadedAt));
  const summary = summarizeSourceFiles(sourceFiles);
  const status = resolveBatchStatus(summary);

  return {
    id: buildBatchId(period, uploadedAt),
    period,
    createdAt: uploadedAt,
    status,
    promptVersion: PROMPT_VERSION,
    processingMode: summary.fileCount === summary.csvCount ? "csv_direct" : "ai_pdf_csv",
    sourceFiles,
    summary,
    edgeFunctionPlan: buildEdgeFunctionPlan(summary),
  };
}

export function summarizeSourceFiles(sourceFiles) {
  return sourceFiles.reduce((summary, file) => {
    summary.fileCount += 1;
    if (file.detectedFormat === "csv") summary.csvCount += 1;
    if (file.detectedFormat === "pdf") summary.pdfCount += 1;
    if (file.supportedForAi && !file.overLimit) summary.aiReadyCount += 1;
    if (file.conversionStatus === "pending") summary.conversionPendingCount += 1;
    if (file.conversionStatus === "unsupported" || file.overLimit) summary.blockedCount += 1;
    return summary;
  }, {
    fileCount: 0,
    csvCount: 0,
    pdfCount: 0,
    aiReadyCount: 0,
    conversionPendingCount: 0,
    blockedCount: 0,
  });
}

export function canProcessLocally(batch) {
  return batch.summary.fileCount > 0
    && batch.summary.fileCount === batch.summary.csvCount
    && batch.summary.blockedCount === 0;
}

export function canSendToAi(batch) {
  return batch.summary.aiReadyCount > 0 && batch.summary.blockedCount === 0;
}

export function describeBatchStatus(status) {
  const labels = {
    csv_direct_ready: "CSV listo para procesar",
    ready_for_ai: "Listo para Edge Function",
    conversion_required: "Requiere conversion",
    needs_review: "Requiere revision",
    empty: "Sin archivos",
  };
  return labels[status] ?? status;
}

function resolveBatchStatus(summary) {
  if (summary.fileCount === 0) return "empty";
  if (summary.blockedCount > 0) return "needs_review";
  if (summary.conversionPendingCount > 0) return "conversion_required";
  if (summary.fileCount === summary.csvCount) return "csv_direct_ready";
  return "ready_for_ai";
}

function buildEdgeFunctionPlan(summary) {
  const plan = ["ingestion-create-batch", "ingestion-register-file"];
  if (summary.conversionPendingCount > 0) plan.push("ingestion-convert-file");
  if (summary.aiReadyCount > 0) plan.push("ingestion-process-next-file");
  plan.push("ingestion-finalize-batch");
  return plan;
}

function buildBatchId(period, uploadedAt) {
  return `batch-${slugify(period)}-${slugify(uploadedAt)}`;
}

function buildSourceFileId(fileName, index, uploadedAt) {
  return `file-${index + 1}-${slugify(fileName)}-${slugify(uploadedAt)}`;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
