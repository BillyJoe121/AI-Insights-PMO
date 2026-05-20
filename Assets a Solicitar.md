# Assets a Solicitar

Este documento registra informacion, definiciones, plantillas, guias, criterios o insumos que se deben solicitar o aclarar para completar las HUs con menor incertidumbre.

Las entradas se agregan al final o se actualizan puntualmente cuando una modificacion cambia una necesidad existente. No se debe borrar historico sin motivo.

---

## Entrada inicial - 2026-05-20 - HU-01 a HU-05

Contexto: se implemento el primer bloque funcional en frontend con persistencia local, ingesta CSV, normalizacion, consolidacion por portafolio, regla de publicacion, historico mensual y validacion de campos obligatorios.

### Assets o definiciones pendientes

| ID | HU | Asset / aclaracion requerida | Motivo | Prioridad | Estado |
| --- | --- | --- | --- | --- | --- |
| AST-001 | HU-01 | Plantilla oficial PMO validada por negocio en formato CSV/XLSX | La app ya genera una plantilla CSV operativa, pero se requiere confirmar nombres finales de columnas, obligatoriedad y orden oficial. | Alta | Pendiente |
| AST-002 | HU-01 | Definicion precisa de "presupuesto en caja" y "presupuesto total" | Se modelaron como `budgetCash` y `budgetTotal`; falta confirmar si son valores por proyecto, por portafolio o ambos. | Alta | Pendiente |
| AST-003 | HU-01/HU-03 | Catalogo de estados de proyecto: autorizado, publicado, monitoreado, en preparacion, cerrado, suspendido | La regla actual usa `authorized`, `published` y `monitored`; falta confirmar catalogo corporativo y equivalencias desde fuentes reales. | Alta | Pendiente |
| AST-004 | HU-01 | Decision de soporte para XLS/XLSX | La funcionalidad real quedo en CSV para no simular lectura de Excel. Se necesita confirmar si Excel es obligatorio y si se procesara en frontend o edge function. | Media | Pendiente |
| AST-005 | HU-02 | Reglas de normalizacion de nombres de portafolio | Se normaliza "Estrategico" a "Estrategico" con acento y "Empresas"; falta confirmar alias reales esperados. | Media | Pendiente |
| AST-006 | HU-03 | Criterio de inclusion en consolidado ejecutivo | La regla implementada incluye proyectos autorizados, publicados y monitoreados. Se requiere aprobacion funcional de esa regla. | Alta | Pendiente |
| AST-007 | HU-04 | Historico real de al menos 3 periodos | El sistema puede comparar snapshots, pero se necesitan archivos reales de meses previos para validar comportamiento mensual y acumulado anual. | Alta | Pendiente |
| AST-008 | HU-04 | Regla de correccion de periodos publicados | En frontend se reemplaza el snapshot visible; falta definir si en produccion se versiona, se reabre o se crea una nueva carga correctiva. | Alta | Pendiente |
| AST-009 | HU-05 | Matriz de severidad de validaciones | Se manejan `error`, `warning` e `info`; falta confirmar que campos bloquean generacion y cuales son solo advertencias. | Alta | Pendiente |
| AST-010 | HU-05 | Casos oficiales de N/A permitido | Se permite N/A en indicadores para Inicio y Planeacion. Falta validar si tambien aplica a otros estados o fases. | Alta | Pendiente |
| AST-011 | HU-01 a HU-05 | Guia de permisos por rol para carga, validacion y correccion | Necesaria antes de llevar la persistencia a Supabase con RLS. | Media | Pendiente |
| AST-012 | HU-01 a HU-05 | Datos de auditoria requeridos por carga | Falta confirmar si se debe guardar usuario, area, origen del archivo, version de plantilla, comentario de carga y aprobador. | Media | Pendiente |

### Plantilla operativa actual

La plantilla CSV generada por el sistema usa los campos definidos en `src/app/domain/pmo/schema.js`:

- `id`
- `name`
- `portfolio`
- `phase`
- `authorized`
- `published`
- `monitored`
- `manager`
- `budgetCash`
- `budgetTotal`
- `budgetPlanned`
- `budgetExecuted`
- `timeCompliance`
- `costCompliance`
- `milestonesCompliance`
- `health`
- `novedad`
- `risks`
- `actions`
- `nextActivities`
- `deviations`
- `causes`
- `previousHealth`

### Decisiones temporales tomadas

- La ingesta real soporta CSV oficial.
- XLS/XLSX no se simula; queda pendiente definir soporte.
- El store actual persiste en `localStorage`; la migracion a Supabase debe conservar el contrato de dominio.
- La generacion de informe debe quedar bloqueada cuando existan errores de validacion obligatorios.

---

## Ajuste de enfoque - 2026-05-20 - HU-01 a HU-04 con IA y multiarchivo

Contexto: se aclara que la HU-01 no debe limitarse a cargar una tabla estructurada. La informacion mensual de proyectos, portafolios y presupuestos puede venir en multiples tipos de archivo: PDF, CSV, Word, Excel u otros documentos corporativos. Para la integracion con IA, el minimo funcional debe recibir CSV y PDF; otros formatos deberian convertirse a PDF o CSV antes de enviarse a IA.

### Nuevos assets, aclaraciones y propuestas

| ID | HU | Asset / aclaracion requerida | Motivo | Prioridad | Estado |
| --- | --- | --- | --- | --- | --- |
| AST-013 | HU-01 a HU-04 | Documentos reales de ejemplo en PDF y CSV | Se necesitan archivos representativos para disenar y probar el prompt de extraccion con IA. Deben incluir proyectos, portafolios, presupuestos, estados de publicacion/monitoreo e historico. | Alta | Pendiente |
| AST-014 | HU-01 a HU-04 | Documentos reales de ejemplo en Word y Excel | Aunque el minimo sera PDF/CSV, se requiere entender formatos frecuentes para proponer conversion automatica a PDF o CSV. | Alta | Pendiente |
| AST-015 | HU-01 a HU-04 | Prompt guia para extraccion incremental de datos PMO | La Edge Function debera llamar a IA archivo por archivo y pasarle el JSON acumulado anterior para que continue completando informacion sin perder contexto. | Alta | Pendiente |
| AST-016 | HU-01 a HU-04 | Plantilla JSON objetivo para extraccion IA | Se debe definir el esquema exacto que la IA debe devolver: datos HU-01, consolidado HU-02, regla/estado HU-03 e historico HU-04. | Alta | Pendiente |
| AST-017 | HU-01 a HU-04 | Criterios de resolucion de conflictos entre archivos | Si un PDF y un CSV reportan valores distintos para el mismo proyecto, debe definirse que fuente prevalece o si se marca para revision humana. | Alta | Pendiente |
| AST-018 | HU-01 | Limites funcionales de cantidad y peso de archivos por periodo | El flujo propone procesar archivos 1 a 1 para no superar 150 segundos por Edge Function; se requiere definir limites por carga. | Media | Pendiente |
| AST-019 | HU-01 | Guia corporativa de conversion documental | Nueva funcionalidad propuesta: convertir archivos no soportados por IA a PDF o CSV antes de procesarlos. Se debe definir si la conversion sera automatica, manual o mediante servicio externo. | Alta | Propuesta |
| AST-020 | HU-01 a HU-04 | Ejemplos de salida esperada generada por IA | Se requiere validar que la IA identifique autorizados, publicados, monitoreados, portafolios, presupuestos e historico con el nivel de detalle correcto. | Alta | Pendiente |

### Funcionalidad nueva propuesta: conversion de archivos a PDF o CSV

Nombre sugerido: `Normalizacion documental de insumos PMO`.

Objetivo:

- Permitir que el usuario cargue documentos en formatos frecuentes como Word, Excel, PowerPoint u otros.
- Convertir esos archivos a PDF o CSV antes de enviarlos al flujo de IA.
- Mantener trazabilidad entre archivo original, archivo convertido y datos extraidos.

Alcance minimo:

- Recibir PDF.
- Recibir CSV.
- Guardar archivo original.
- Si el archivo no es PDF/CSV, marcarlo como pendiente de conversion o enviarlo a un proceso de conversion.
- Procesar con IA solo archivos en formato admitido.

Alcance posterior:

- Convertir Word a PDF.
- Convertir Excel a CSV cuando tenga estructura tabular clara.
- Convertir PowerPoint a PDF si contiene reportes o tableros.
- Extraer tablas de PDF cuando sea necesario.

### Flujo funcional corregido para HU-01 a HU-04

1. El usuario carga uno o varios archivos del periodo.
2. El sistema guarda cada archivo original.
3. El sistema valida si el archivo es PDF o CSV.
4. Si no lo es, se registra necesidad de conversion a PDF o CSV.
5. La Edge Function procesa los archivos uno a uno para no agotar el limite de 150 segundos.
6. En cada llamada se envia a la IA:
   - archivo actual,
   - prompt guia,
   - plantilla JSON objetivo,
   - JSON acumulado del llamado anterior.
7. La IA devuelve el JSON enriquecido con nueva informacion detectada.
8. El sistema valida y normaliza la respuesta.
9. Se guarda el resultado acumulado en base de datos.
10. Con el JSON final se construyen:
    - datos base del periodo,
    - proyectos por portafolio,
    - estado de publicacion/monitoreo,
    - historico y snapshots del periodo.

---

## Actualizacion - 2026-05-20 - Prompt inicial de ingesta HU-01 a HU-03

Se creo el primer prompt operativo para IA:

- Archivo: `prompts/Prompt 1 Ingesta de datos.md`
- Version: `pmo-ingestion-v1`
- Edge Function objetivo: `ingestion-process-next-file`
- HUs cubiertas directamente: HU-01, HU-02 y HU-03.

Impacto sobre assets pendientes:

- AST-015 queda parcialmente cubierto con un primer prompt guia versionado.
- AST-016 queda parcialmente cubierto para HU-01 a HU-03 mediante una salida basada en operaciones atomicas, no en reescritura del JSON acumulado.

Assets que siguen pendientes para validar este prompt:

| ID | HU | Asset / aclaracion requerida | Motivo | Prioridad | Estado |
| --- | --- | --- | --- | --- | --- |
| AST-021 | HU-01 a HU-03 | Set de documentos reales PDF/CSV para probar `pmo-ingestion-v1` | Se necesita validar si las operaciones atomicas extraen correctamente proyectos, portafolios, presupuestos, estados autorizado/publicado/monitoreado, exclusiones ejecutivas y conflictos. | Alta | Pendiente |
| AST-022 | HU-03 | Aprobacion humana de la regla final de proyecto publicado | El prompt puede proponer reglas candidatas, pero la regla oficial debe ser aprobada por negocio antes de automatizar exclusiones ejecutivas. | Alta | Pendiente |

---

## Actualizacion - 2026-05-20 - Frontend de lote multiarchivo

Se llevo la pantalla de ingesta hacia el flujo deseado definido para HU-01 a HU-03:

- Permite seleccionar multiples archivos.
- Acepta PDF y CSV como formatos minimos del flujo IA.
- Identifica Word, Excel y PowerPoint como archivos que requieren conversion a PDF/CSV.
- Marca archivos desconocidos o mayores al limite como pendientes de revision.
- Para lotes solo CSV, mantiene procesamiento local como fallback estructurado.
- Para lotes con PDF, registra el lote como listo para Edge Function sin fingir extraccion local de PDF.

Nuevos assets o aclaraciones pendientes:

| ID | HU | Asset / aclaracion requerida | Motivo | Prioridad | Estado |
| --- | --- | --- | --- | --- | --- |
| AST-023 | HU-01 a HU-03 | Contrato final de respuesta de `ingestion-process-next-file` para el frontend | La UI ya muestra lote y plan Edge-ready; falta definir el payload real que devolvera backend con operaciones aplicadas, conflictos, faltantes y progreso por archivo. | Alta | Pendiente |
| AST-024 | HU-01 | Politica final de limite de tamano por archivo y por lote | El frontend usa 20 MB por archivo como limite actual; negocio/tecnologia debe confirmar limite productivo y tratamiento de lotes grandes. | Media | Pendiente |

---

## Actualizacion - 2026-05-20 - Refactor estructural de App y Sidebar

Se subdividieron `src/app/App.tsx` y `src/app/components/ui/sidebar.tsx` para cumplir la regla de archivos menores a 450 lineas y preparar la modularidad de las siguientes epicas.

No se identificaron nuevos assets funcionales a solicitar. La refactorizacion no cambia criterios de aceptacion, formatos de entrada, plantillas, prompts ni datos de negocio.
