import { useSyncExternalStore } from "react";
import { projects as seedProjects, monthlyHistory } from "../../data/mockData";
import {
  clearStore,
  createInitialStore,
  importCsvFilesPeriod,
  importCsvPeriod,
  loadStore,
  registerAiIngestionBatch,
  saveStore,
} from "./repository.js";
import { buildIngestionBatch, canProcessLocally } from "./ingestionBatch.js";

const fallbackStore = createInitialStore(seedProjects, monthlyHistory);
const listeners = new Set<() => void>();

let currentStore = loadStore(
  typeof window === "undefined" ? undefined : window.localStorage,
  fallbackStore,
);

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return currentStore;
}

function setStore(nextStore: typeof currentStore) {
  currentStore = nextStore;
  saveStore(typeof window === "undefined" ? undefined : window.localStorage, currentStore);
  emit();
}

export function usePmoStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export async function importPeriodFile(period: string, file: File) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (extension !== ".csv") {
    throw new Error("El procesamiento real disponible en esta versión usa CSV. Descarga la plantilla oficial y vuelve a cargarla en CSV.");
  }
  const text = await file.text();
  const nextStore = importCsvPeriod(currentStore, period, text, file.name);
  setStore(nextStore);
  return nextStore;
}

export async function importPeriodFiles(period: string, files: File[]) {
  if (files.length === 0) {
    throw new Error("Selecciona al menos un archivo para crear el lote de ingesta.");
  }

  const selectedAt = new Date().toISOString();
  const batch = buildIngestionBatch(period, files, selectedAt);
  if (batch.summary.blockedCount > 0) {
    const nextStore = registerAiIngestionBatch(currentStore, period, files, selectedAt);
    setStore(nextStore);
    return { mode: "needs_review", batch, store: nextStore };
  }

  if (canProcessLocally(batch)) {
    const csvFiles = await Promise.all(files.map(async (file) => ({
      fileName: file.name,
      csvText: await file.text(),
    })));
    const nextStore = importCsvFilesPeriod(currentStore, period, csvFiles);
    setStore(nextStore);
    return { mode: "csv_direct", batch, store: nextStore };
  }

  const nextStore = registerAiIngestionBatch(currentStore, period, files, selectedAt);
  setStore(nextStore);
  return { mode: "edge_ready", batch, store: nextStore };
}

export function resetPmoStore() {
  clearStore(typeof window === "undefined" ? undefined : window.localStorage);
  currentStore = fallbackStore;
  emit();
}

export function getPmoStoreSnapshot() {
  return currentStore;
}
