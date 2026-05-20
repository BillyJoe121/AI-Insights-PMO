# Guia Edge Functions

Este documento registra como deben disenarse las Edge Functions para que funcionen correctamente con el codigo del proyecto y cumplan las HUs implementadas.

Las entradas se actualizan solo cuando una modificacion cambie contratos, reglas, tablas o flujos backend.

---

## Entrada inicial - 2026-05-20 - HU-01 a HU-05

Contexto: HU-01 a HU-05 fueron implementadas en frontend usando una capa de dominio PMO en `src/app/domain/pmo`. La version productiva debe mover procesamiento critico a Edge Functions, Supabase Database y Supabase Storage.

### Principios obligatorios

- El frontend no debe calcular reglas criticas como unica fuente de verdad en produccion.
- Las Edge Functions deben reutilizar o replicar fielmente las reglas de dominio:
  - contrato de plantilla,
  - parsing,
  - normalizacion,
  - validacion,
  - regla de publicacion,
  - consolidacion,
  - snapshots historicos.
- Toda Edge Function debe validar input y output.
- Toda Edge Function debe registrar logs operativos y errores recuperables.
- Toda respuesta debe ser estructurada y consumible por el frontend sin inferencias ambiguas.

### Modulos de dominio actuales a preservar

| Archivo frontend | Uso actual | Uso esperado en backend |
| --- | --- | --- |
| `schema.js` | Define campos del archivo maestro y plantilla CSV. | Fuente del contrato de ingesta. |
| `csv.js` | Parser CSV y exportador. | Parser base para CSV; XLSX puede agregarse en backend. |
| `normalize.js` | Normaliza portafolios, fases, booleanos, presupuestos e indicadores. | Normalizacion antes de insertar snapshots. |
| `validation.js` | Valida campos obligatorios y N/A metodologico. | Validacion oficial antes de permitir generacion. |
| `consolidation.js` | Calcula portafolios, snapshots y comparaciones. | Calculo oficial persistido. |
| `repository.js` | Simula repositorio local. | Debe reemplazarse por operaciones Supabase. |

### Edge Function 1: `ingestion-upload-period-file`

Objetivo:

- Recibir archivo del periodo.
- Guardarlo en Storage.
- Parsear y normalizar proyectos.
- Crear carga, snapshots, issues de validacion y consolidados.
- Devolver resumen al frontend.

HU cubiertas:

- HU-01
- HU-02
- HU-03
- HU-04
- HU-05

Entrada sugerida:

```json
{
  "period": {
    "label": "Mayo 2025",
    "year": 2025,
    "month": 5
  },
  "file": {
    "name": "portafolio-mayo-2025.csv",
    "contentBase64": "....",
    "mimeType": "text/csv",
    "sizeBytes": 12345
  },
  "templateVersion": "PMO-v2.1"
}
```

Validaciones de entrada:

- `period.label`, `period.year` y `period.month` son obligatorios.
- `file.name` es obligatorio.
- `file.contentBase64` es obligatorio.
- `file.sizeBytes` no debe superar el limite definido por producto.
- Formatos permitidos inicialmente: `csv`.
- Si se habilita XLS/XLSX, el parsing debe hacerse en Edge Function, no simularse en frontend.

Flujo interno:

1. Autenticar usuario.
2. Validar permisos de carga.
3. Crear o recuperar `report_periods`.
4. Guardar archivo en bucket `pmo-period-files`.
5. Crear registro en `source_files`.
6. Crear registro inicial en `period_uploads` con estado `processing`.
7. Parsear archivo.
8. Normalizar proyectos.
9. Validar proyectos.
10. Insertar `project_snapshots`.
11. Insertar `validation_issues`.
12. Calcular `portfolio_snapshots`.
13. Actualizar `period_uploads` con estado final:
    - `processed` si no hay errores bloqueantes.
    - `with_errors` si hay errores.
    - `failed` si no pudo procesarse.
14. Actualizar `report_periods.active_upload_id` si la carga queda como vigente.
15. Devolver resumen.

Respuesta exitosa sugerida:

```json
{
  "ok": true,
  "periodId": "uuid",
  "uploadId": "uuid",
  "status": "processed",
  "summary": {
    "projects": 24,
    "authorizedProjects": 24,
    "publishedProjects": 20,
    "monitoredProjects": 18,
    "validation": {
      "errors": 0,
      "warnings": 2,
      "info": 4
    }
  },
  "canGenerateReport": true
}
```

Respuesta con errores de validacion:

```json
{
  "ok": true,
  "periodId": "uuid",
  "uploadId": "uuid",
  "status": "with_errors",
  "summary": {
    "projects": 24,
    "validation": {
      "errors": 3,
      "warnings": 1,
      "info": 2
    }
  },
  "canGenerateReport": false
}
```

Errores tecnicos esperados:

- Archivo vacio.
- Formato no permitido.
- Columnas obligatorias ausentes.
- Archivo corrupto.
- Usuario sin permisos.
- Fallo de Storage.
- Fallo de insert en database.

### Edge Function 2: `period-validation-summary`

Objetivo:

- Obtener validacion vigente de un periodo/carga.
- Alimentar pantalla de calidad de datos.

Entrada:

```json
{
  "periodId": "uuid",
  "uploadId": "uuid"
}
```

Salida:

```json
{
  "ok": true,
  "hasBlockingErrors": false,
  "summary": {
    "totalProjects": 24,
    "completeProjects": 20,
    "errors": 0,
    "warnings": 2,
    "info": 4
  },
  "issues": [
    {
      "projectCode": "P004",
      "projectName": "Data Warehouse Corporativo",
      "field": "timeCompliance",
      "severity": "info",
      "message": "Tiempo en N/A admitido para fase Planeacion"
    }
  ]
}
```

Consideraciones:

- Esta funcion no recalcula si no es necesario; consulta issues persistidos.
- Puede aceptar parametro `recalculate: true` solo para usuarios autorizados.

### Edge Function 3: `portfolio-consolidates-get`

Objetivo:

- Entregar consolidados por portafolio para dashboard y detalle de portafolio.

Entrada:

```json
{
  "periodId": "uuid",
  "uploadId": "uuid"
}
```

Salida:

```json
{
  "ok": true,
  "portfolios": [
    {
      "portfolio": "Estrategico",
      "totalProjects": 10,
      "publishedProjects": 8,
      "monitoredProjects": 8,
      "executiveProjects": 8,
      "budgetCash": 1200000000,
      "budgetTotal": 1800000000,
      "avgTimeCompliance": 88,
      "avgCostCompliance": 91,
      "avgMilestonesCompliance": 86,
      "avgHealth": 89,
      "phaseCounts": {
        "Inicio": 1,
        "Planeacion": 2,
        "Ejecucion": 6,
        "Cierre": 1
      }
    }
  ]
}
```

### Edge Function 4: `period-history-get`

Objetivo:

- Consultar historico mensual para comparar contra mes anterior y acumulado anual.

Entrada:

```json
{
  "year": 2025,
  "untilPeriodId": "uuid"
}
```

Salida:

```json
{
  "ok": true,
  "history": [
    {
      "period": "Abril 2025",
      "totalHealth": 82,
      "estrategicoHealth": 88,
      "empresasHealth": 76,
      "avgTimeCompliance": 84,
      "avgCostCompliance": 90,
      "avgMilestonesCompliance": 80
    }
  ],
  "comparison": {
    "previousPeriod": "Abril 2025",
    "healthDelta": 2,
    "timeDelta": 1,
    "costDelta": 0,
    "milestonesDelta": 3
  },
  "yearToDate": {
    "year": 2025,
    "periods": 5,
    "avgHealth": 83
  }
}
```

### Contrato de bloqueo para generacion de informe

La generacion de informe debe consultar validacion antes de iniciar.

Regla:

- Si `hasBlockingErrors = true`, no se debe permitir generar informe.
- Las advertencias pueden mostrarse para confirmacion humana.
- Los casos `info` no bloquean.

### Logs minimos por Edge Function

Cada ejecucion debe registrar:

- `function_name`
- `user_id`
- `period_id`
- `upload_id`
- `status`
- `started_at`
- `finished_at`
- `duration_ms`
- `error_code`
- `error_message`
- `input_summary`
- `output_summary`

### Seguridad y RLS

Antes de produccion:

- Validar JWT de Supabase.
- Usar service role solo dentro de Edge Function, nunca en frontend.
- Aplicar RLS para lectura/escritura por rol.
- No devolver archivos privados directamente; devolver URLs firmadas si aplica.

### Pruebas esperadas de Edge Functions

- Carga CSV valida.
- Carga con columnas faltantes.
- Carga con N/A permitido.
- Carga con N/A invalido.
- Cambio de portafolio y recalculo.
- Proyecto no publicado excluido del consolidado ejecutivo.
- Historico contra periodo anterior.
- Usuario sin permisos.
- Archivo demasiado grande.
- Archivo corrupto.

---

## Ajuste de arquitectura - 2026-05-20 - HU-01 a HU-04 con IA y multiarchivo

Contexto: se aclara que la ingesta debe recibir insumos mensuales en multiples formatos. El minimo funcional debe aceptar PDF y CSV para enviarlos a IA. Otros formatos deben convertirse a PDF o CSV antes de entrar al flujo de extraccion. La IA debe procesar archivos uno a uno para evitar superar el limite aproximado de 150 segundos por Edge Function.

### Flujo productivo recomendado

1. El frontend crea un lote de ingesta para el periodo.
2. El frontend sube uno o varios archivos.
3. Cada archivo se guarda en Storage como archivo original.
4. El backend identifica si el archivo es PDF o CSV.
5. Si no es PDF/CSV, se envia a proceso de conversion o queda marcado como `conversion_status = pending`.
6. Una Edge Function orquestadora procesa archivos soportados uno a uno.
7. Para cada archivo se llama a IA con:
   - archivo actual,
   - prompt guia,
   - plantilla JSON objetivo,
   - JSON acumulado del paso anterior.
8. La IA devuelve un JSON acumulado enriquecido.
9. El backend valida estructura y consistencia del JSON.
10. Se guarda cada corrida en `ai_extraction_runs`.
11. Se registran hechos extraidos en `ai_extracted_facts`.
12. Al final del lote, el JSON final se normaliza hacia `project_snapshots`, `portfolio_snapshots` y `validation_issues`.
13. Se actualiza el historico del periodo para cumplir HU-04.

### Edge Function nueva: `ingestion-create-batch`

Objetivo:

- Crear un lote de ingesta para un periodo.
- Preparar el contenedor logico para multiples archivos.

HU cubiertas:

- HU-01
- HU-04

Entrada:

```json
{
  "period": {
    "label": "Mayo 2025",
    "year": 2025,
    "month": 5
  }
}
```

Salida:

```json
{
  "ok": true,
  "periodId": "uuid",
  "batchId": "uuid",
  "status": "draft"
}
```

Tablas afectadas:

- `report_periods`
- `ingestion_batches`

### Edge Function nueva: `ingestion-register-file`

Objetivo:

- Registrar archivo original.
- Guardarlo en Storage.
- Determinar si puede procesarse directamente por IA.
- Marcar conversion pendiente cuando aplique.

HU cubiertas:

- HU-01

Entrada:

```json
{
  "batchId": "uuid",
  "file": {
    "name": "informe-portafolio-mayo.pdf",
    "contentBase64": "...",
    "mimeType": "application/pdf",
    "sizeBytes": 1200000
  }
}
```

Salida:

```json
{
  "ok": true,
  "sourceFileId": "uuid",
  "supportedForAi": true,
  "conversionStatus": "not_required",
  "processingStatus": "pending"
}
```

Reglas:

- PDF: `supportedForAi = true`.
- CSV: `supportedForAi = true`.
- Word/Excel/PowerPoint: `supportedForAi = false` hasta conversion.
- Formato desconocido: rechazar o marcar no soportado segun politica.

Tablas afectadas:

- `source_files`
- `ingestion_batches`

### Edge Function nueva/propuesta: `ingestion-convert-file`

Objetivo:

- Convertir archivos no soportados a PDF o CSV.

HU cubiertas:

- HU-01

Entrada:

```json
{
  "sourceFileId": "uuid",
  "targetFormat": "pdf"
}
```

Salida:

```json
{
  "ok": true,
  "originalFileId": "uuid",
  "convertedFileId": "uuid",
  "targetFormat": "pdf",
  "conversionStatus": "converted"
}
```

Consideraciones:

- Esta funcion puede requerir un servicio externo o libreria especializada.
- Si la conversion no se implementa al inicio, debe quedar como `pending` y el usuario debe subir PDF/CSV.
- Excel con estructura tabular deberia convertirse preferiblemente a CSV.
- Word/PowerPoint deberian convertirse preferiblemente a PDF.

Tablas afectadas:

- `source_files`

### Edge Function nueva: `ingestion-process-next-file`

Objetivo:

- Procesar un solo archivo del lote con IA.
- Recibir el JSON acumulado anterior.
- Devolver y persistir el JSON acumulado actualizado.

HU cubiertas:

- HU-01
- HU-02
- HU-03
- HU-04

Entrada:

```json
{
  "batchId": "uuid",
  "sourceFileId": "uuid",
  "sequenceNumber": 1,
  "accumulatedJson": {
    "period": {},
    "projects": [],
    "portfolios": [],
    "publicationSummary": {},
    "history": []
  },
  "promptVersion": "pmo-ingestion-v1"
}
```

Salida:

```json
{
  "ok": true,
  "extractionRunId": "uuid",
  "sourceFileId": "uuid",
  "sequenceNumber": 1,
  "outputJson": {
    "period": {
      "label": "Mayo 2025"
    },
    "projects": [
      {
        "id": "P001",
        "name": "Transformacion Digital",
        "portfolio": "Estrategico",
        "authorized": true,
        "published": true,
        "monitored": true,
        "budgetCash": 1000000,
        "budgetTotal": 2000000
      }
    ],
    "portfolios": [],
    "publicationSummary": {},
    "history": []
  },
  "needsReview": false
}
```

Reglas:

- Procesar solo un archivo por llamada.
- No exceder el timeout de la plataforma.
- Guardar `inputJson` y `outputJson` completos.
- Validar que la respuesta de IA cumpla el JSON schema esperado.
- Si la IA detecta conflicto con datos previos, marcar `needsReview = true`.

### Edge Function nueva: `ingestion-finalize-batch`

Objetivo:

- Tomar el JSON final acumulado.
- Normalizarlo.
- Aplicar reglas de publicacion y consolidado.
- Guardar snapshots, validaciones e historico.

HU cubiertas:

- HU-01
- HU-02
- HU-03
- HU-04
- HU-05

Entrada:

```json
{
  "batchId": "uuid",
  "finalExtractionRunId": "uuid"
}
```

Salida:

```json
{
  "ok": true,
  "periodId": "uuid",
  "uploadId": "uuid",
  "status": "processed",
  "summary": {
    "projects": 24,
    "publishedProjects": 20,
    "portfolios": 2,
    "validation": {
      "errors": 0,
      "warnings": 3,
      "info": 4
    }
  },
  "canGenerateReport": true
}
```

Tablas afectadas:

- `period_uploads`
- `project_snapshots`
- `portfolio_snapshots`
- `validation_issues`
- `report_periods`
- `ingestion_batches`

### Plantilla JSON objetivo para prompt IA

El prompt debe pedir a la IA devolver siempre esta estructura, aun si algunos campos quedan vacios:

```json
{
  "period": {
    "label": "",
    "year": null,
    "month": null,
    "city": "",
    "sourceNotes": []
  },
  "projects": [
    {
      "id": "",
      "name": "",
      "portfolio": "",
      "phase": "",
      "authorized": null,
      "published": null,
      "monitored": null,
      "publicationEvidence": "",
      "manager": "",
      "budgetCash": null,
      "budgetTotal": null,
      "budgetPlanned": null,
      "budgetExecuted": null,
      "timeCompliance": null,
      "costCompliance": null,
      "milestonesCompliance": null,
      "health": null,
      "novedad": "",
      "risks": [],
      "actions": [],
      "nextActivities": [],
      "deviations": "",
      "causes": "",
      "previousHealth": null,
      "sourceRefs": []
    }
  ],
  "portfolios": [
    {
      "name": "",
      "totalProjects": null,
      "publishedProjects": null,
      "budgetCash": null,
      "budgetTotal": null,
      "sourceRefs": []
    }
  ],
  "publicationSummary": {
    "businessRuleCandidate": "",
    "publishedByPortfolio": [],
    "notPublishedExcluded": []
  },
  "history": [
    {
      "period": "",
      "portfolio": "",
      "health": null,
      "timeCompliance": null,
      "costCompliance": null,
      "milestonesCompliance": null,
      "sourceRefs": []
    }
  ],
  "conflicts": [],
  "missingData": []
}
```

### Reglas para el prompt IA

- No inventar datos.
- Mantener valores previos del `accumulatedJson` salvo que el archivo actual aporte evidencia mas clara.
- Agregar `sourceRefs` por cada dato relevante.
- Si hay conflicto, no sobrescribir silenciosamente; agregar entrada en `conflicts`.
- Si falta un dato requerido por HU-01 a HU-04, agregarlo a `missingData`.
- Diferenciar autorizado, publicado y monitoreado.
- Separar proyectos por portafolio.
- Reportar totales publicados por portafolio cuando aparezcan.
- Preservar el historico encontrado en documentos.

### Nota sobre la Edge Function inicial existente

La Edge Function `ingestion-upload-period-file` descrita anteriormente sigue siendo util para el caso `csv_direct`, pero el flujo productivo principal para multiples documentos debe evolucionar hacia:

1. `ingestion-create-batch`
2. `ingestion-register-file`
3. `ingestion-convert-file` cuando aplique
4. `ingestion-process-next-file` por cada archivo PDF/CSV
5. `ingestion-finalize-batch`

---

## Actualizacion - 2026-05-20 - Uso de `pmo-ingestion-v1`

Se agrega el prompt versionado `prompts/Prompt 1 Ingesta de datos.md` como guia inicial para la Edge Function `ingestion-process-next-file`.

### Cambio clave de contrato

La IA no debe devolver el JSON acumulado completo. Debe devolver un delta de operaciones atomicas.

Motivo:

- Evitar que una llamada posterior resuma informacion previa.
- Evitar borrados silenciosos de proyectos, portafolios o presupuestos.
- Permitir que el backend fusione datos con reglas deterministicas.
- Guardar evidencia por dato extraido.
- Separar extraccion IA de persistencia y reglas de negocio.

### Flujo recomendado dentro de `ingestion-process-next-file`

1. Recuperar `batch`, `period`, `source_file` y ultimo estado acumulado.
2. Construir el input del prompt con:
   - contexto del periodo,
   - metadata del archivo,
   - `accumulatedJson` como solo lectura,
   - reglas conocidas,
   - archivo actual PDF/CSV.
3. Llamar a IA usando `pmo-ingestion-v1`.
4. Validar que la respuesta sea JSON valido y no incluya texto externo.
5. Validar que la respuesta tenga solo:
   - `promptVersion`,
   - `sourceFileId`,
   - `sequenceNumber`,
   - `needsReview`,
   - `operations`,
   - `qualityChecks`.
6. Persistir la corrida en `ai_extraction_runs`.
7. Persistir cada operacion en `ai_extraction_operations`.
8. Aplicar operaciones permitidas al acumulado mediante reglas backend.
9. Marcar conflictos y faltantes para revision sin sobrescribir automaticamente.
10. Devolver resumen de operaciones al frontend.

### Regla de fusion backend

El backend debe tratar cada operacion como propuesta. Solo puede modificar el acumulado cuando:

- la operacion es valida contra schema;
- tiene evidencia en `sourceRefs`;
- no contradice un dato previo, o existe una regla de precedencia aprobada;
- su `confidence` supera el umbral definido;
- no requiere revision humana.

Las operaciones de conflicto, faltante o regla candidata deben guardarse, pero no deben cambiar snapshots ejecutivos automaticamente.

---

## Actualizacion - 2026-05-20 - Contrato consumido por frontend

El frontend ya prepara lotes con el siguiente comportamiento:

- CSV: procesable localmente como fallback estructurado.
- PDF: aceptado como archivo listo para IA.
- Word/Excel/PowerPoint: registrado como pendiente de conversion.
- Formato desconocido o archivo sobre limite: requiere revision.

### Expectativa para `ingestion-register-file`

La Edge Function debe devolver metadatos compatibles con la UI:

```json
{
  "sourceFileId": "uuid",
  "name": "reporte.pdf",
  "detectedFormat": "pdf",
  "supportedForAi": true,
  "conversionStatus": "not_required",
  "processingStatus": "pending",
  "sequenceNumber": 1,
  "promptVersion": "pmo-ingestion-v1"
}
```

### Expectativa para progreso de lote

El frontend necesita consultar o recibir:

```json
{
  "batchId": "uuid",
  "status": "ready_for_ai",
  "summary": {
    "fileCount": 2,
    "csvCount": 1,
    "pdfCount": 1,
    "aiReadyCount": 2,
    "conversionPendingCount": 0,
    "blockedCount": 0
  },
  "edgeFunctionPlan": [
    "ingestion-create-batch",
    "ingestion-register-file",
    "ingestion-process-next-file",
    "ingestion-finalize-batch"
  ]
}
```

### Pendiente backend

La UI todavia no ejecuta IA real. El siguiente paso de Edge Functions debe exponer el avance por archivo y devolver conteos de operaciones:

- operaciones aplicadas,
- operaciones con conflicto,
- faltantes,
- archivos pendientes,
- archivos fallidos,
- resultado final listo para consolidacion.

---

## Actualizacion - 2026-05-20 - Refactor estructural de App y Sidebar

Se subdividieron `src/app/App.tsx` y `src/app/components/ui/sidebar.tsx`.

Impacto sobre Edge Functions: ninguno.

La modificacion solo prepara el frontend para que nuevas epicas agreguen vistas y modulos sin inflar el shell principal. Los contratos de Edge Functions definidos previamente permanecen iguales.
