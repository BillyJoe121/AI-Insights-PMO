# Definicion del Esquema

Este documento registra las tablas, atributos, relaciones y consideraciones de base de datos que surgen durante el desarrollo. Su objetivo es facilitar la construccion posterior del esquema en Supabase sin perder decisiones tomadas por HU.

Las entradas deben actualizarse solo cuando una modificacion cambie o agregue necesidades de datos.

---

## Entrada inicial - 2026-05-20 - HU-01 a HU-05

Contexto: se implemento el bloque HU-01 a HU-05 con store local. Este esquema propuesto traduce esa funcionalidad a tablas futuras para Supabase.

### Entidades principales detectadas

1. Periodos de reporte.
2. Cargas de archivo por periodo.
3. Snapshots de proyectos por periodo.
4. Snapshots consolidados por portafolio.
5. Issues de validacion por proyecto/campo.
6. Archivos fuente almacenados.

### Tabla: `report_periods`

Representa un periodo mensual de reporte.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador interno del periodo. |
| `period_label` | text | Si | Etiqueta funcional, por ejemplo `Mayo 2025`. |
| `period_year` | integer | Si | Anio del periodo. |
| `period_month` | integer | Si | Mes numerico 1-12. |
| `status` | text | Si | Estado: `draft`, `validated`, `published`, `superseded`, `reopened`. |
| `active_upload_id` | uuid | No | Carga vigente para el periodo. |
| `created_at` | timestamptz | Si | Fecha de creacion. |
| `updated_at` | timestamptz | Si | Fecha de ultima actualizacion. |
| `published_at` | timestamptz | No | Fecha de cierre/publicacion. |

Relaciones:

- `report_periods.active_upload_id` referencia `period_uploads.id`.
- Un periodo puede tener muchas cargas.

Consideraciones:

- `period_year + period_month` debe ser unico para evitar duplicidad de periodo activo.
- Una correccion sobre periodo publicado debe crear nueva carga y marcar la anterior como reemplazada o mantener versionamiento.

### Tabla: `period_uploads`

Representa cada carga de archivo maestro.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador de la carga. |
| `period_id` | uuid | Si | Periodo asociado. |
| `file_id` | uuid | No | Archivo fuente asociado. |
| `file_name` | text | Si | Nombre original del archivo. |
| `file_format` | text | Si | Formato: `csv`, `xlsx`, etc. |
| `template_version` | text | No | Version de plantilla usada. |
| `uploaded_by` | uuid | No | Usuario que realizo la carga. |
| `uploaded_at` | timestamptz | Si | Fecha de carga. |
| `status` | text | Si | `processed`, `with_errors`, `failed`, `superseded`. |
| `project_count` | integer | Si | Numero de proyectos normalizados. |
| `validation_error_count` | integer | Si | Errores bloqueantes. |
| `validation_warning_count` | integer | Si | Advertencias. |
| `validation_info_count` | integer | Si | Observaciones informativas, por ejemplo N/A admitido. |
| `raw_metadata` | jsonb | No | Metadatos del procesamiento. |

Relaciones:

- Muchas cargas pertenecen a un periodo.
- Una carga puede tener muchos snapshots de proyecto.
- Una carga puede tener muchos issues de validacion.

### Tabla: `source_files`

Representa archivos guardados en Supabase Storage.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador del archivo. |
| `bucket` | text | Si | Bucket de storage. |
| `storage_path` | text | Si | Ruta dentro del bucket. |
| `original_name` | text | Si | Nombre original del archivo. |
| `mime_type` | text | No | Tipo MIME. |
| `size_bytes` | bigint | No | Peso del archivo. |
| `checksum` | text | No | Hash para trazabilidad y duplicados. |
| `created_at` | timestamptz | Si | Fecha de registro. |

Consideraciones:

- Bucket sugerido: `pmo-period-files`.
- Ruta sugerida: `{tenant_id}/{period_year}-{period_month}/{upload_id}/{original_name}`.

### Tabla: `project_snapshots`

Representa el estado normalizado de cada proyecto en una carga/periodo.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador del snapshot. |
| `period_id` | uuid | Si | Periodo del snapshot. |
| `upload_id` | uuid | Si | Carga que origino el snapshot. |
| `source_row` | integer | No | Fila del archivo fuente. |
| `project_code` | text | Si | Codigo funcional del proyecto, por ejemplo `P001`. |
| `name` | text | Si | Nombre del proyecto. |
| `portfolio` | text | Si | `Estrategico` o `Empresas`. |
| `phase` | text | Si | `Inicio`, `Planeacion`, `Ejecucion`, `Cierre`. |
| `authorized` | boolean | Si | Proyecto autorizado. |
| `published` | boolean | Si | Proyecto publicado segun regla de negocio. |
| `monitored` | boolean | Si | Proyecto monitoreado por PMO. |
| `manager` | text | No | Responsable. |
| `budget_cash` | numeric | Si | Presupuesto en caja. |
| `budget_total` | numeric | Si | Presupuesto total. |
| `budget_planned` | numeric | Si | Presupuesto planeado. |
| `budget_executed` | numeric | Si | Presupuesto ejecutado. |
| `time_compliance` | numeric | No | Cumplimiento de tiempo. |
| `cost_compliance` | numeric | No | Cumplimiento de costo. |
| `milestones_compliance` | numeric | No | Cumplimiento de hitos. |
| `health` | numeric | No | Salud del proyecto. |
| `health_status` | text | Si | `verde`, `amarillo`, `rojo`, `na`. |
| `novedad` | text | No | Novedad del periodo. |
| `risks` | text[] | No | Riesgos normalizados. |
| `actions` | text[] | No | Acciones normalizadas. |
| `next_activities` | text[] | No | Proximas actividades. |
| `deviations` | text | No | Desviaciones. |
| `causes` | text | No | Causas. |
| `previous_health` | numeric | No | Salud del periodo anterior desde fuente. |
| `raw_payload` | jsonb | No | Fila original o normalizada completa. |

Relaciones:

- `project_snapshots.period_id` referencia `report_periods.id`.
- `project_snapshots.upload_id` referencia `period_uploads.id`.

Indices sugeridos:

- `(period_id, project_code)`.
- `(period_id, portfolio)`.
- `(period_id, published, monitored)`.
- `(upload_id)`.

### Tabla: `portfolio_snapshots`

Representa consolidado por portafolio para un periodo/carga.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador del consolidado. |
| `period_id` | uuid | Si | Periodo asociado. |
| `upload_id` | uuid | Si | Carga asociada. |
| `portfolio` | text | Si | Portafolio consolidado. |
| `total_projects` | integer | Si | Total de proyectos en el portafolio. |
| `published_projects` | integer | Si | Total publicados. |
| `monitored_projects` | integer | Si | Total monitoreados. |
| `executive_projects` | integer | Si | Total incluidos en consolidado ejecutivo. |
| `budget_cash` | numeric | Si | Presupuesto en caja consolidado. |
| `budget_total` | numeric | Si | Presupuesto total consolidado. |
| `avg_time_compliance` | numeric | Si | Promedio de tiempo. |
| `avg_cost_compliance` | numeric | Si | Promedio de costo. |
| `avg_milestones_compliance` | numeric | Si | Promedio de hitos. |
| `avg_health` | numeric | Si | Promedio de salud. |
| `phase_counts` | jsonb | Si | Conteo por fase. |
| `created_at` | timestamptz | Si | Fecha de calculo. |

Restriccion sugerida:

- Unico `(period_id, upload_id, portfolio)`.

### Tabla: `validation_issues`

Representa observaciones de validacion por proyecto/campo.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador del issue. |
| `period_id` | uuid | Si | Periodo asociado. |
| `upload_id` | uuid | Si | Carga asociada. |
| `project_snapshot_id` | uuid | No | Proyecto afectado. |
| `project_code` | text | No | Codigo de proyecto para trazabilidad. |
| `source_row` | integer | No | Fila de archivo. |
| `field_name` | text | Si | Campo observado. |
| `severity` | text | Si | `error`, `warning`, `info`. |
| `message` | text | Si | Mensaje funcional. |
| `rule_code` | text | No | Codigo de regla de validacion. |
| `status` | text | Si | `open`, `resolved`, `ignored`, `accepted`. |
| `resolved_by` | uuid | No | Usuario que resolvio. |
| `resolved_at` | timestamptz | No | Fecha de resolucion. |

Consideraciones:

- Los errores bloquean generacion.
- Las advertencias permiten continuar si negocio lo aprueba.
- Los `info` registran casos como N/A metodologicamente admitido.

### Reglas de negocio ya implementadas

- Proyecto publicado: requiere estar autorizado y marcado como publicado o tener estado fuente compatible con publicacion.
- Proyecto incluido en consolidado ejecutivo: autorizado + publicado + monitoreado.
- N/A permitido en indicadores: fase `Inicio` o `Planeacion`.
- N/A en indicadores de proyectos de ejecucion/cierre genera advertencia.
- Fase o portafolio no reconocido genera error.

### Consideraciones Supabase pendientes

- Definir si existira multi-tenant o una sola PMO.
- Definir tabla `profiles` y roles antes de RLS.
- Definir politicas por rol: cargar, validar, aprobar, publicar, solo lectura.
- Definir si snapshots publicados son inmutables por trigger o por politica de aplicacion.
- Definir si los arrays (`risks`, `actions`, `next_activities`) se guardan como `text[]`, `jsonb` o tablas hijas normalizadas.

---

## Ajuste de esquema - 2026-05-20 - HU-01 a HU-04 con IA y multiarchivo

Contexto: se aclara que la ingesta real debe soportar multiples archivos por periodo y que la IA procesara PDF/CSV uno a uno, acumulando una plantilla JSON entre llamadas. Tambien se propone conversion de archivos no soportados a PDF o CSV.

### Cambios conceptuales sobre el esquema inicial

- `period_uploads` no debe entenderse como una sola carga de archivo maestro, sino como una ejecucion de ingesta de periodo que puede contener varios archivos.
- `source_files` debe registrar archivo original, archivo convertido y estado de conversion/procesamiento.
- Se requiere persistir el JSON acumulado generado por IA por cada paso y al final del lote.
- Se requiere trazabilidad de extraccion: que archivo aporto que datos.

### Tabla nueva sugerida: `ingestion_batches`

Representa un lote de ingesta mensual, potencialmente compuesto por varios archivos.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador del lote. |
| `period_id` | uuid | Si | Periodo asociado. |
| `created_by` | uuid | No | Usuario que creo el lote. |
| `created_at` | timestamptz | Si | Fecha de creacion. |
| `status` | text | Si | `draft`, `processing`, `processed`, `with_errors`, `failed`, `cancelled`. |
| `file_count` | integer | Si | Numero de archivos del lote. |
| `processed_file_count` | integer | Si | Numero de archivos procesados por IA. |
| `active_upload_id` | uuid | No | Carga/resultante activa derivada del lote. |
| `final_extraction_id` | uuid | No | JSON final consolidado de IA. |
| `error_message` | text | No | Error general del lote. |

Relaciones:

- Un lote pertenece a `report_periods`.
- Un lote tiene muchos `source_files`.
- Un lote puede producir una o varias entradas en `ai_extraction_runs`.
- Un lote termina alimentando `period_uploads`, `project_snapshots` y `portfolio_snapshots`.

### Ajuste a tabla: `source_files`

Agregar o considerar estos campos:

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `batch_id` | uuid | Si | Lote de ingesta al que pertenece el archivo. |
| `file_role` | text | Si | `original`, `converted_pdf`, `converted_csv`. |
| `original_file_id` | uuid | No | Si es archivo convertido, referencia al archivo original. |
| `conversion_status` | text | Si | `not_required`, `pending`, `converted`, `failed`. |
| `processing_status` | text | Si | `pending`, `processing`, `processed`, `failed`, `skipped`. |
| `supported_for_ai` | boolean | Si | Indica si puede enviarse directamente a IA. |
| `detected_format` | text | No | Formato detectado por extension/MIME. |
| `page_count` | integer | No | Paginas si aplica a PDF. |
| `row_count` | integer | No | Filas si aplica a CSV. |

Consideraciones:

- PDF y CSV quedan como formatos minimos soportados por IA.
- Word/Excel/PowerPoint deben pasar por conversion antes del procesamiento IA.
- Debe preservarse el archivo original aunque exista una version convertida.

### Tabla nueva sugerida: `ai_extraction_runs`

Representa cada llamada a IA para extraer informacion desde un archivo individual.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador de la llamada IA. |
| `batch_id` | uuid | Si | Lote de ingesta. |
| `period_id` | uuid | Si | Periodo asociado. |
| `source_file_id` | uuid | Si | Archivo procesado en esta llamada. |
| `sequence_number` | integer | Si | Orden de procesamiento dentro del lote. |
| `model` | text | Si | Modelo IA usado. |
| `prompt_version` | text | Si | Version del prompt/guia. |
| `input_json` | jsonb | Si | JSON acumulado recibido antes de procesar el archivo. |
| `output_json` | jsonb | Si | JSON devuelto por IA luego del archivo. |
| `status` | text | Si | `processing`, `processed`, `failed`, `needs_review`. |
| `started_at` | timestamptz | Si | Inicio de llamada. |
| `finished_at` | timestamptz | No | Fin de llamada. |
| `duration_ms` | integer | No | Duracion. |
| `tokens_input` | integer | No | Tokens de entrada. |
| `tokens_output` | integer | No | Tokens de salida. |
| `error_message` | text | No | Error si falla. |

Consideraciones:

- Cada llamada procesa un solo archivo para reducir riesgo de timeout de 150 segundos.
- `input_json` permite saber que llevaba acumulado el sistema antes de procesar el archivo.
- `output_json` permite auditar que agrego o modifico la IA.

### Tabla nueva sugerida: `ai_extracted_facts`

Representa hechos extraidos y su trazabilidad a archivo/fuente antes de convertirse en snapshot final.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador del hecho extraido. |
| `extraction_run_id` | uuid | Si | Llamada IA que produjo el dato. |
| `batch_id` | uuid | Si | Lote asociado. |
| `period_id` | uuid | Si | Periodo asociado. |
| `source_file_id` | uuid | Si | Archivo fuente. |
| `entity_type` | text | Si | `period`, `project`, `portfolio`, `budget`, `publication_status`, `historical_snapshot`. |
| `entity_key` | text | No | Codigo de proyecto, portafolio u otra llave funcional. |
| `field_name` | text | Si | Campo detectado. |
| `field_value` | jsonb | Si | Valor extraido. |
| `confidence` | numeric | No | Confianza reportada o calculada. |
| `page_or_row_ref` | text | No | Pagina, fila o referencia dentro del archivo. |
| `needs_review` | boolean | Si | Marca revision humana si hay baja confianza o conflicto. |

Consideraciones:

- Esta tabla ayuda a resolver conflictos entre archivos.
- Permite trazar cada dato final a la fuente documental.
- Puede alimentar luego gobierno y auditoria de IA.

### Ajuste a `period_uploads`

Agregar:

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `batch_id` | uuid | No | Lote multiarchivo que produjo la carga. |
| `extraction_mode` | text | Si | `csv_direct`, `ai_pdf_csv`, `converted_files`. |
| `final_extraction_json` | jsonb | No | JSON final usado para crear snapshots. |

### Implicacion para HU-04

El historico no debe guardarse solo como resultado de una fila CSV. Debe registrar:

- lote de ingesta,
- archivos fuente,
- llamadas IA,
- JSON final consolidado,
- snapshots generados,
- issues de validacion,
- version activa del periodo.

---

## Ajuste de esquema - 2026-05-20 - Operaciones atomicas de IA para HU-01 a HU-03

Contexto: se creo `prompts/Prompt 1 Ingesta de datos.md` para que la IA no devuelva el JSON acumulado completo, sino operaciones atomicas que el backend debe fusionar de forma deterministica. Esto evita que una llamada posterior resuma, borre o sobrescriba silenciosamente informacion extraida en llamadas previas.

### Tabla nueva sugerida: `ai_extraction_operations`

Representa cada operacion atomica propuesta por la IA durante una corrida de extraccion.

| Campo | Tipo sugerido | Obligatorio | Descripcion |
| --- | --- | --- | --- |
| `id` | uuid | Si | Identificador interno de la operacion. |
| `extraction_run_id` | uuid | Si | Referencia a `ai_extraction_runs.id`. |
| `batch_id` | uuid | Si | Lote de ingesta asociado. |
| `period_id` | uuid | Si | Periodo de reporte asociado. |
| `source_file_id` | uuid | Si | Archivo que origino la operacion. |
| `operation_id_from_ai` | text | Si | Identificador entregado por IA, por ejemplo `op-001`. |
| `operation_type` | text | Si | Tipo: `add_project`, `update_project_field`, `mark_conflict`, etc. |
| `entity_type` | text | Si | Entidad afectada: `project`, `portfolio`, `budget`, `business_rule`. |
| `entity_key` | text | No | Llave funcional: codigo de proyecto, nombre de portafolio u otra referencia. |
| `field_name` | text | No | Campo afectado cuando aplique. |
| `proposed_value` | jsonb | Si | Valor propuesto por IA. |
| `previous_value` | jsonb | No | Valor previo detectado por el backend antes de aplicar la operacion. |
| `confidence` | numeric | Si | Confianza reportada por IA entre 0 y 1. |
| `needs_review` | boolean | Si | Marca revision humana. |
| `source_refs` | jsonb | Si | Evidencias: archivo, pagina, fila, seccion y texto soporte. |
| `status` | text | Si | `proposed`, `applied`, `rejected`, `conflict`, `needs_review`, `failed`. |
| `created_at` | timestamptz | Si | Fecha de creacion. |
| `applied_at` | timestamptz | No | Fecha en la que el backend aplico la operacion. |
| `error_message` | text | No | Error de validacion o aplicacion si falla. |

Relaciones:

- `ai_extraction_operations.extraction_run_id` referencia `ai_extraction_runs.id`.
- `ai_extraction_operations.batch_id` referencia `ingestion_batches.id`.
- `ai_extraction_operations.period_id` referencia `report_periods.id`.
- `ai_extraction_operations.source_file_id` referencia `source_files.id`.

Indices sugeridos:

- `(batch_id, status)`.
- `(period_id, entity_type, entity_key)`.
- `(extraction_run_id)`.
- `(source_file_id)`.

Consideraciones:

- El backend debe validar cada operacion contra un JSON Schema antes de persistirla.
- El backend debe aplicar operaciones idempotentes usando `operation_id_from_ai + extraction_run_id`.
- Las operaciones `mark_conflict` y `mark_missing_data` no deben modificar snapshots finales sin revision o regla explicita.
- Los snapshots finales deben derivarse de operaciones aplicadas, no directamente de texto libre de IA.

---

## Ajuste de esquema - 2026-05-20 - Estado frontend de lotes multiarchivo

Contexto: el frontend ya modela lotes de ingesta con multiples archivos y distingue entre CSV procesable localmente, PDF listo para IA, formatos convertibles y archivos que requieren revision.

### Campos de estado que debe soportar el esquema

Estos campos ya aparecen como contrato funcional en frontend y deben mantenerse al llevarlo a Supabase:

| Entidad | Campo | Valores usados | Consideracion |
| --- | --- | --- | --- |
| `ingestion_batches` | `status` | `csv_direct_ready`, `ready_for_ai`, `conversion_required`, `needs_review`, `empty` | Puede mapearse a estados backend mas amplios, pero el frontend necesita una equivalencia clara. |
| `ingestion_batches` | `processing_mode` | `csv_direct`, `ai_pdf_csv` | Distingue fallback local CSV del flujo principal con IA. |
| `source_files` | `detected_format` | `csv`, `pdf`, `word`, `excel`, `powerpoint`, `unknown` | Se calcula por extension/MIME y debe confirmarse en backend. |
| `source_files` | `supported_for_ai` | boolean | Verdadero para PDF/CSV. |
| `source_files` | `conversion_status` | `not_required`, `pending`, `unsupported` | Base para activar `ingestion-convert-file`. |
| `source_files` | `processing_status` | `pending`, `awaiting_conversion`, `blocked`, `unsupported` | Permite mostrar progreso por archivo. |
| `source_files` | `prompt_version` | `pmo-ingestion-v1` o null | Solo aplica a archivos que pueden enviarse a IA. |
| `source_files` | `sequence_number` | integer | Orden de procesamiento archivo por archivo. |

### Consideracion de compatibilidad

Mientras no exista Edge Function real, el frontend conserva un fallback `csv_direct` para lotes compuestos solo por CSV. Cuando el backend este disponible, ese fallback debe pasar a ser una ruta productiva controlada por `ingestion-finalize-batch` o mantenerse solo como modo local/demo.

---

## Actualizacion - 2026-05-20 - Refactor estructural de App y Sidebar

Se subdividieron `src/app/App.tsx` y `src/app/components/ui/sidebar.tsx`.

Impacto de esquema: ninguno.

La modificacion reorganiza shell, navegacion, busqueda, notificaciones, settings y componentes base de sidebar. No agrega tablas, atributos, relaciones ni estados persistentes nuevos.
