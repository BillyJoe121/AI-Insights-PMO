# Ruta de Desarrollo

Este documento organiza la conversion del mockup actual en un producto real. La ruta combina la lista inicial de trabajo con los elementos adicionales necesarios para que el producto sea usable, seguro, testeable y mantenible.

## 1. Alinear HUs, usabilidad y alcance funcional

Objetivo: asegurar que cada flujo visible en el mockup responda a una historia de usuario real y tenga comportamiento completo.

Tareas:

- Consolidar las historias de usuario actuales.
- Mapear cada HU contra las pantallas existentes.
- Identificar botones, formularios, acciones y navegaciones que hoy sean solo mockup.
- Definir criterios de aceptacion por HU.
- Definir estados obligatorios por pantalla: loading, error, empty, success, permisos insuficientes y archivo invalido.
- Detectar dependencias de datos, storage, IA y edge functions por cada flujo.

Entregables:

- Matriz `HU -> Pantalla -> Accion -> Datos -> Storage -> Edge Function -> IA -> Resultado esperado -> Pruebas`.
- Lista priorizada de flujos reales a implementar.
- Criterios de aceptacion funcionales y visuales.

## 2. Definir arquitectura tecnica base

Objetivo: dejar clara la estructura del producto antes de implementar backend o IA.

Arquitectura prevista:

- Frontend con Vite/React.
- Base de datos para entidades principales y trazabilidad.
- Data Storage para archivos fuente, plantillas, evidencias e informes generados.
- Edge Functions para logica segura de backend.
- API de IA consumida desde backend, no directamente desde el frontend.
- Logs, auditoria y pruebas desde el inicio.

Tareas:

- Definir ambientes: local, desarrollo y produccion.
- Definir variables de entorno necesarias.
- Separar responsabilidades entre frontend, edge functions, database, storage e IA.
- Definir convenciones de nombres para tablas, buckets, funciones y archivos.
- Definir estrategia de migraciones y seeds.

Entregables:

- Diagrama logico de arquitectura.
- Inventario de variables `.env`.
- Convenciones tecnicas del proyecto.

## 3. Modelar la base de datos

Objetivo: crear el modelo de datos que soporta las HUs y los procesos de IA.

Tareas:

- Definir entidades principales: usuarios, proyectos, archivos, plantillas, prompts, ejecuciones IA, informes, logs y estados de procesamiento.
- Definir relaciones entre entidades.
- Definir estados de negocio para archivos, analisis e informes.
- Definir indices necesarios.
- Definir politicas de acceso y Row Level Security si aplica.
- Crear migraciones reproducibles.
- Crear seeds de datos de prueba.

Entregables:

- Modelo entidad-relacion.
- Migraciones de database.
- Seeds iniciales.
- Politicas de seguridad sobre datos.

## 4. Crear Data Storage

Objetivo: manejar archivos reales de entrada, plantillas y salidas generadas.

Tareas:

- Definir buckets necesarios.
- Definir estructura de rutas por usuario, proyecto, tipo de archivo y ejecucion.
- Definir tipos de archivo permitidos.
- Definir limites de tamano.
- Definir reglas de acceso y permisos.
- Definir relacion entre archivos almacenados y registros en database.
- Definir lifecycle o limpieza de archivos temporales.

Entregables:

- Buckets configurados.
- Politicas de acceso.
- Convencion de rutas.
- Validaciones de archivo.

## 5. Crear Edge Functions

Objetivo: mover la logica critica al backend y conectar frontend, database, storage e IA de forma segura.

Tareas:

- Definir una edge function por proceso real, no por boton aislado.
- Crear funciones para carga, validacion y registro de archivos.
- Crear funciones para procesamiento de archivos.
- Crear funciones para ejecuciones IA.
- Crear funciones para generacion de informes.
- Crear funciones para recuperacion de resultados e historiales.
- Implementar validacion de entrada y salida.
- Implementar manejo de errores consistente.
- Implementar logs por ejecucion.
- Proteger secrets y API keys.

Entregables:

- Edge functions versionadas.
- Contratos de entrada y salida.
- Manejo estandar de errores.
- Logs por funcion.

## 6. Conectar API de IA

Objetivo: integrar IA como servicio controlado, medible y testeable.

Tareas:

- Definir proveedor, modelo y configuracion inicial.
- Crear capa interna de servicio para llamadas IA.
- Versionar prompts.
- Definir prompts por caso de uso.
- Definir esquemas esperados de respuesta.
- Validar respuestas antes de guardarlas o mostrarlas.
- Implementar limites de costo, reintentos y timeouts.
- Registrar tokens, costos estimados, errores y duracion.
- Evitar llamadas IA directas desde el frontend.

Entregables:

- Servicio IA reutilizable.
- Prompts versionados.
- Validadores de salida.
- Logs de ejecucion IA.

## 7. Crear plantillas, prompts y archivos de prueba

Objetivo: convertir los insumos del producto en activos controlados y reutilizables.

Tareas:

- Crear archivos de prueba representativos.
- Crear prompts base para cada edge function que use IA.
- Crear plantillas para informes finales.
- Crear ejemplos de salida esperada.
- Crear fixtures para pruebas automatizadas.
- Versionar plantillas y prompts.
- Definir criterios de calidad para informes generados.

Entregables:

- Carpeta de fixtures.
- Carpeta de prompts.
- Carpeta de plantillas.
- Casos de prueba funcionales.
- Ejemplos de informes finales.

## 8. Conectar frontend con backend real

Objetivo: reemplazar datos mockeados por datos reales sin degradar la experiencia de usuario.

Tareas:

- Identificar todos los mocks actuales.
- Sustituir mocks por llamadas reales.
- Implementar estados de UI: loading, error, empty, success, permisos insuficientes y archivo invalido.
- Conectar formularios a validaciones reales.
- Conectar carga y descarga de archivos.
- Conectar historial de ejecuciones e informes.
- Mantener una experiencia fluida en flujos largos de IA.

Entregables:

- Pantallas conectadas a datos reales.
- Estados visuales completos.
- Flujos principales operables de punta a punta.

## 9. Seguridad, permisos y gobierno de datos

Objetivo: proteger datos, archivos, prompts, outputs y credenciales.

Tareas:

- Configurar autenticacion si el producto requiere usuarios reales.
- Definir roles y permisos.
- Aplicar politicas RLS en database.
- Aplicar politicas de storage.
- Validar inputs en frontend y backend.
- Proteger secrets en variables de entorno.
- Implementar limites de uso o rate limits donde aplique.
- Evitar exposicion de archivos privados o resultados de otros usuarios.

Entregables:

- Matriz de permisos.
- Politicas de database y storage.
- Checklist de seguridad.

## 10. Observabilidad y logs

Objetivo: poder diagnosticar errores, costos, tiempos y resultados de procesos reales.

Tareas:

- Registrar ejecuciones de edge functions.
- Registrar ejecuciones IA.
- Registrar estado de procesamiento de archivos.
- Registrar errores recuperables y errores fatales.
- Registrar duracion, tokens, modelo usado y costo estimado.
- Crear vistas o consultas para depuracion.
- Definir retencion de logs.

Entregables:

- Tabla o mecanismo de logs.
- Dashboard o consultas basicas de diagnostico.
- Trazabilidad por usuario, proyecto y ejecucion.

## 11. Testing y control de calidad

Objetivo: asegurar que los flujos criticos funcionen de forma repetible.

Tareas:

- Crear pruebas unitarias para utilidades y validadores.
- Crear pruebas de edge functions.
- Crear pruebas de integracion con database y storage.
- Crear pruebas de prompts con fixtures.
- Crear pruebas de flujos principales del frontend.
- Validar outputs IA contra esquemas y criterios de calidad.
- Probar errores esperados: archivo invalido, permisos insuficientes, fallo IA, timeout y datos incompletos.

Entregables:

- Suite de pruebas.
- Fixtures y snapshots.
- Checklist QA por HU.

## 12. Preparacion para despliegue

Objetivo: dejar el producto listo para ambientes reales.

Tareas:

- Definir scripts de build, test y deploy.
- Validar variables de entorno por ambiente.
- Documentar comandos de instalacion y ejecucion.
- Verificar migraciones en ambiente limpio.
- Verificar buckets y politicas en ambiente limpio.
- Ejecutar smoke tests.
- Documentar proceso de rollback.

Entregables:

- Guia de despliegue.
- Checklist de release.
- Smoke tests.

## Orden recomendado de ejecucion

1. Alinear HUs, usabilidad y alcance funcional.
2. Definir arquitectura tecnica base.
3. Modelar la base de datos.
4. Crear Data Storage.
5. Crear Edge Functions.
6. Conectar API de IA.
7. Crear plantillas, prompts y archivos de prueba.
8. Conectar frontend con backend real.
9. Implementar seguridad, permisos y gobierno de datos.
10. Implementar observabilidad y logs.
11. Crear testing y control de calidad.
12. Preparar despliegue.

## Primer entregable operativo

El primer trabajo concreto deberia ser la matriz:

`HU -> Pantalla -> Accion -> Datos -> Storage -> Edge Function -> IA -> Resultado esperado -> Pruebas`

Esta matriz sera la base para convertir el mockup en una lista de implementaciones reales, priorizadas y verificables.

---

## Registro de avance - 2026-05-20 - Bloque funcional HU-01 a HU-05

Objetivo del bloque: validar las primeras 5 historias funcionales de la Vision de Producto y determinar que le falta al sistema para operar al 100% como generador real de informes PMO.

Alcance revisado:

- HU-01. Cargar informacion base del periodo.
- HU-02. Consolidar proyectos por portafolio.
- HU-03. Identificar el estado de publicacion del proyecto.
- HU-04. Registrar datos mensuales historicos.
- HU-05. Validar consistencia de campos obligatorios.

### Estado general encontrado

El sistema ya tiene una representacion visual clara del flujo inicial:

- Pantalla de ingesta del periodo.
- Selector de periodo.
- Carga de archivo XLSX, XLS o CSV.
- Descarga de plantilla CSV.
- Tabla de cargas recientes.
- Datos mockeados de proyectos con portafolio, fase, presupuesto, publicacion, indicadores y salud.
- Consolidacion visual por portafolio.
- Validacion visual de campos obligatorios.
- Historico mockeado para tendencias mensuales.

Sin embargo, el bloque aun funciona principalmente como prototipo frontend. No existe todavia persistencia real, parser de archivos, storage, database, edge functions, reglas versionadas ni validaciones bloqueantes conectadas al flujo de generacion del informe.

### Matriz funcional inicial

| HU | Cobertura actual | Brecha para 100% funcional |
| --- | --- | --- |
| HU-01 | Existe pantalla de ingesta, selector de periodo, validacion basica de extension/tamano y plantilla descargable. | Falta parsear el archivo real, validar estructura, cargar proyectos del mes, separar presupuesto en caja vs presupuesto total, identificar autorizados/publicados/monitoreados desde datos fuente, guardar carga y errores en backend. |
| HU-02 | Existe agrupacion por portafolio desde `mockData` y calculo de resumen con `calcPortfolioSummary`. | Falta clasificacion editable/importada, recalculo persistente cuando cambie un proyecto, soporte real de nuevos proyectos, reglas de normalizacion de nombres de portafolio y pruebas. |
| HU-03 | Existe campo `published` en el mock y algunos consolidados excluyen proyectos no publicados. | Falta regla formal de negocio para "publicado", trazabilidad del estado, exclusion configurable del consolidado ejecutivo, conteo por portafolio desde backend y distincion entre autorizado, publicado y monitoreado. |
| HU-04 | Existe arreglo `monthlyHistory` y tabla visual de cargas recientes. | Falta almacenamiento historico mensual real, versionamiento de cargas, comparacion confiable contra mes anterior, comparacion contra acumulado anual y bloqueo/inmutabilidad real de periodos publicados. |
| HU-05 | Existe pestana de validacion que detecta null, undefined o vacio en tiempo, costo, hitos, salud, fase y portafolio. | Falta validar contra el archivo cargado, detectar texto "N/A" ademas de null, emitir errores por proyecto/campo, bloquear generacion cuando aplique, persistir observaciones y distinguir N/A permitido vs error metodologico. |

### Hallazgos por historia

#### HU-01. Cargar informacion base del periodo

Avance:

- La pantalla `DataIngestion` permite seleccionar periodo y archivo.
- Se aceptan extensiones `.xlsx`, `.xls` y `.csv`.
- Se valida tamano maximo de 20 MB.
- Se puede descargar una plantilla CSV con campos minimos.

Incidencias:

- La confirmacion de carga usa una simulacion local con `setTimeout`; no hay endpoint real.
- El archivo seleccionado no se lee, no se parsea y no modifica el estado global del sistema.
- La plantilla no incluye campos necesarios para cumplir todo HU-01: estado autorizado, publicado, monitoreado, presupuesto en caja y presupuesto total.
- El presupuesto actual del mock usa `budgetPlanned` y `budgetExecuted`, pero no modela explicitamente presupuesto en caja y presupuesto total como pide la HU.

Deuda tecnica:

- Crear contrato de archivo maestro PMO v1: columnas obligatorias, tipos, catalogos permitidos y reglas de N/A.
- Crear parser CSV/XLSX compartido o backend.
- Crear `POST /ingestion/upload` en backend/edge function.
- Persistir archivo fuente en storage y resultado normalizado en database.

#### HU-02. Consolidar proyectos por portafolio

Avance:

- `calcPortfolioSummary(portfolio)` agrupa proyectos por portafolio y calcula totales, publicados, presupuesto, promedios y fases.
- Las vistas de dashboard y portafolio consumen esos consolidados.

Incidencias:

- El recalculo solo ocurre sobre datos importados estaticamente desde `mockData`.
- No existe edicion de clasificacion ni flujo de cambio de portafolio.
- No hay soporte real para inclusion de nuevos proyectos desde la ingesta.
- Los nombres de portafolio estan codificados como union TypeScript, lo cual ayuda al mock pero no resuelve normalizacion de datos reales.

Deuda tecnica:

- Definir entidad `portfolio` o catalogo controlado.
- Definir regla de normalizacion para valores fuente como "Estrategico", "Portafolio Estrategico", "Empresas", etc.
- Crear recalculo backend de consolidados por periodo.
- Agregar pruebas unitarias para agrupacion y cambios de clasificacion.

#### HU-03. Identificar estado de publicacion del proyecto

Avance:

- El modelo mock tiene `published: boolean`.
- El dashboard cuenta proyectos publicados y en preparacion.
- Los promedios de salud usan proyectos publicados con salud medible.
- La vista de detalle de portafolio filtra proyectos publicados.

Incidencias:

- No hay regla de negocio para derivar `published`.
- No existe separacion completa entre autorizado, publicado y monitoreado.
- Algunos listados muestran todos los proyectos y otros solo publicados, pero la regla no esta centralizada.
- No hay auditoria ni historico de cambios de estado.

Deuda tecnica:

- Crear estados formales: autorizado, publicado, monitoreado, en preparacion, cerrado/no aplica.
- Centralizar la funcion `isExecutiveIncluded(project, periodRules)`.
- Registrar cambios de estado por periodo.
- Mostrar conteos publicados por portafolio desde datos persistidos.

#### HU-04. Registrar datos mensuales historicos

Avance:

- Existe `monthlyHistory` para la grafica de evolucion.
- Existe tabla de cargas recientes.
- Hay textos de inmutabilidad para periodos publicados.

Incidencias:

- El historico es estatico y no nace de cargas reales.
- La tabla de cargas recientes esta hardcodeada.
- La comparacion se limita principalmente a salud mensual; no cubre tiempo, costo, hitos ni acumulado anual como requiere el producto.
- La inmutabilidad esta comunicada en UI pero no implementada como regla real.

Deuda tecnica:

- Crear tablas `report_periods`, `period_uploads`, `project_snapshots` y `portfolio_snapshots`.
- Guardar snapshots normalizados por periodo.
- Implementar comparadores: mes anterior y acumulado anual.
- Bloquear modificaciones directas sobre periodos publicados y manejar correcciones como nueva version.

#### HU-05. Validar consistencia de campos obligatorios

Avance:

- Existe pantalla de calidad de datos.
- La validacion revisa tiempo, costo, hitos, salud, fase y portafolio.
- Muestra campos faltantes por proyecto.
- Distingue visualmente N/A admitido en fases de Inicio o Planeacion.

Incidencias:

- Valida solo el arreglo `projects` mockeado, no el archivo cargado.
- Considera faltante solo `null`, `undefined` o string vacio; no detecta valores textuales como `"N/A"` en campos donde no aplique.
- No bloquea la generacion de informe cuando hay errores.
- No persiste las observaciones ni deja evidencia para auditoria.
- La validacion no esta integrada con el flujo de ingesta real.

Deuda tecnica:

- Crear motor de validacion con resultado estructurado: periodo, proyecto, campo, severidad, regla, mensaje y resolucion.
- Distinguir `error`, `warning` y `info`.
- Agregar reglas por fase para N/A permitido.
- Conectar validacion como paso obligatorio antes de calculo de indicadores y generacion de informe.
- Crear pruebas con fixtures de archivo valido, campos faltantes, N/A permitido y N/A invalido.

### Incidencias transversales detectadas

- Varias cadenas visibles presentan caracteres mal codificados, por ejemplo `EstratÃ©gico`, `PlaneaciÃ³n` y simbolos convertidos. Esto afecta experiencia de usuario, reportes exportados y confianza ejecutiva.
- El producto todavia no tiene backend, database, storage ni API real.
- No hay suite de pruebas configurada en `package.json`; solo existen scripts `dev` y `build`.
- No hay tipos compartidos entre contrato de archivo, dominio PMO, validacion e informe.
- La logica funcional vive mezclada con componentes de UI, lo que dificultara probar y reutilizar reglas.

### Plan recomendado para llevar HU-01 a HU-05 a 100%

1. Definir contrato del archivo maestro PMO:
   - columnas obligatorias,
   - tipos,
   - catalogos,
   - reglas de N/A,
   - estados de publicacion y monitoreo,
   - presupuesto en caja y presupuesto total.

2. Separar dominio de UI:
   - crear `src/app/domain/projects`,
   - mover tipos `Project`, `Portfolio`, `ProjectPhase` y reglas de consolidacion,
   - crear validadores puros testeables.

3. Implementar parser y normalizador:
   - CSV/XLSX,
   - normalizacion de portafolio/fase/estado,
   - conversion de presupuestos y porcentajes,
   - reporte de filas invalidas.

4. Implementar persistencia:
   - storage para archivo original,
   - database para periodo, carga, proyectos normalizados, snapshots y validaciones.

5. Implementar edge functions iniciales:
   - `ingestion.uploadPeriodFile`,
   - `ingestion.validatePeriodData`,
   - `portfolio.calculateConsolidates`,
   - `periods.getHistory`.

6. Conectar frontend al backend:
   - reemplazar `mockData` por consultas reales,
   - mantener estados loading, error, empty y success,
   - bloquear informe si HU-05 tiene errores criticos.

7. Crear pruebas:
   - unitarias para normalizacion y validacion,
   - integracion para carga de periodo,
   - pruebas de regresion para consolidado por portafolio,
   - fixtures de Mayo 2025, Abril 2025 y acumulado anual.

### Resultado de la validacion del bloque

Estado del bloque HU-01 a HU-05: parcialmente cubierto como prototipo funcional de frontend, no listo para operacion real.

Prioridad recomendada: alta. Este bloque es la base de confiabilidad del producto; si la ingesta, consolidacion, publicacion, historico y validacion no son reales, las HUs posteriores de IA y narrativa pueden producir reportes visualmente correctos pero metodologicamente no confiables.

---

## Registro de implementacion - 2026-05-20 - HU-01 a HU-05 funcionales

Objetivo: llevar las primeras 5 HUs de la Vision de Producto a una funcionalidad operativa dentro del alcance actual del frontend, siguiendo `Reglas de Desarrollo.md`.

### Resultado implementado

Se creo una capa de dominio PMO reutilizable para separar reglas de negocio de la UI:

- `src/app/domain/pmo/schema.js`: contrato del archivo maestro, campos requeridos y plantilla CSV oficial.
- `src/app/domain/pmo/csv.js`: parser CSV real con soporte de comillas, saltos de linea y exportacion.
- `src/app/domain/pmo/normalize.js`: normalizacion de portafolio, fase, booleanos, presupuestos, indicadores, listas y estado de salud.
- `src/app/domain/pmo/consolidation.js`: consolidacion por portafolio, snapshot mensual, comparacion contra periodo anterior y acumulado anual.
- `src/app/domain/pmo/validation.js`: validacion HU-05 con errores, advertencias, N/A metodologico y bloqueo de generacion.
- `src/app/domain/pmo/repository.js`: store persistible con carga de periodo, historico, uploads y validacion.
- `src/app/domain/pmo/store.ts`: store reactivo conectado a `localStorage`.

### HU-01. Cargar informacion base del periodo

Estado: implementada funcionalmente.

Cambios:

- La pantalla de ingesta procesa archivos CSV reales usando la plantilla oficial.
- La plantilla ahora incluye campos de periodo operativo: autorizado, publicado, monitoreado, presupuesto en caja, presupuesto total, presupuesto planeado y presupuesto ejecutado.
- La carga normaliza proyectos, presupuestos, indicadores y narrativas.
- El resultado de la carga actualiza el estado del sistema y queda persistido en `localStorage`.
- Se eliminaron simulaciones de procesamiento exitoso sin lectura real del archivo.

Decision tecnica:

- El procesamiento real queda soportado en CSV oficial. XLS/XLSX no se simula; si se requiere como formato operativo, debera incorporarse una libreria de parsing o procesarse desde backend/edge function.

### HU-02. Consolidar proyectos por portafolio

Estado: implementada funcionalmente.

Cambios:

- La consolidacion se calcula desde proyectos cargados, no desde datos estaticos.
- Se recalculan totales por portafolio, publicados, monitoreados, proyectos ejecutivos, presupuesto en caja, presupuesto total, promedios de indicadores y fases.
- Dashboard, tabla de proyectos y detalle de portafolio consumen el store actualizado.
- Si un proyecto cambia de portafolio en el CSV, el consolidado cambia al cargar el periodo.
- Se soporta inclusion de nuevos proyectos desde la carga del archivo.

### HU-03. Identificar estado de publicacion del proyecto

Estado: implementada funcionalmente.

Cambios:

- Se formalizo regla de negocio:
  - un proyecto publicado requiere estar autorizado y marcado como publicado o tener estado fuente compatible con publicacion;
  - un proyecto entra al consolidado ejecutivo cuando esta autorizado, publicado y monitoreado.
- Los conteos de dashboard y consolidado usan esa regla centralizada.
- La plantilla captura por separado autorizado, publicado y monitoreado.

### HU-04. Registrar datos mensuales historicos

Estado: implementada funcionalmente.

Cambios:

- Cada carga genera un snapshot mensual con totales, presupuestos, indicadores y salud por portafolio.
- El historico se guarda en `localStorage` y alimenta graficas y comparaciones.
- Se implemento comparacion contra el periodo anterior.
- Se implemento calculo acumulado anual desde snapshots disponibles.
- Las cargas recientes se alimentan del store real, no de una tabla hardcodeada.

### HU-05. Validar consistencia de campos obligatorios

Estado: implementada funcionalmente.

Cambios:

- La validacion opera sobre los proyectos cargados.
- Valida tiempo, costo, hitos, salud, fase y portafolio.
- Reporta errores, advertencias e informacion por proyecto/campo.
- Distingue N/A permitido para indicadores en Inicio y Planeacion.
- Bloquea conceptualmente la generacion cuando existen errores obligatorios.
- La pantalla de calidad de datos fue subdividida en componentes y ahora muestra validacion real del periodo cargado.

### Cumplimiento de reglas de desarrollo

Regla de archivos mayores a 450 lineas:

- `DataQualityOperations.tsx` superaba el limite y fue subdividido antes de dejar la funcionalidad final:
  - `DataQualityOperations.tsx`
  - `data-quality/ValidationTab.tsx`
  - `data-quality/AnomaliesTab.tsx`
  - `data-quality/ProvidersTab.tsx`
  - `data-quality/LinksAndErrorsTabs.tsx`
  - `data-quality/qualityStyles.tsx`
- `Dashboard.tsx` superaba el limite y fue reestructurado para quedar por debajo de 450 lineas.
- Los archivos todavia mayores a 450 lineas no fueron intervenidos en esta HU: `App.tsx`, `GovernanceView.tsx`, `components/ui/sidebar.tsx` y `imports/pasted_text/pmo-report-plan-1.md`.

Regla de pruebas unitarias:

- Se agrego `npm test` con Node Test Runner y cobertura nativa.
- Se agrego `src/app/domain/pmo/pmo.test.mjs`.
- Cobertura obtenida:
  - lineas: 99.81%
  - ramas: 88.06%
  - funciones: 100%
- La cobertura supera el minimo de 85%.

Regla de componentes reutilizables:

- Se extrajeron componentes de calidad de datos.
- Se centralizo la logica reusable en dominio PMO.
- Se redujo duplicacion en validacion, consolidacion, parsing y normalizacion.

### Validaciones ejecutadas

- `npm test`: exitoso, 13 pruebas aprobadas.
- `npm run build`: exitoso.
- Advertencia restante: Vite reporta chunk mayor a 500 kB. No bloquea funcionalidad, pero se recomienda code splitting cuando se aborde optimizacion de performance.

### Estado final del bloque

HU-01 a HU-05 quedan funcionales en el entorno frontend actual con persistencia local y reglas de negocio testeadas. El siguiente paso natural para produccion sera reemplazar `localStorage` por database/storage/edge functions conservando la capa de dominio ya creada.

---

## Ajuste de ruta - 2026-05-20 - HU-01 a HU-04 con insumos documentales e IA

Se aclara el enfoque productivo esperado para HU-01 a HU-04:

- La informacion mensual no debe limitarse a una plantilla CSV.
- El usuario podra cargar multiples documentos del periodo: PDF, CSV y, en una fase posterior, Word, Excel, PowerPoint u otros formatos convertibles.
- El minimo funcional productivo debe aceptar PDF y CSV.
- Los formatos no soportados por IA deberan convertirse a PDF o CSV antes del procesamiento.
- La extraccion estructurada debera ejecutarse desde Edge Functions con IA.
- Los archivos se procesaran uno a uno para evitar superar el limite aproximado de 150 segundos por ejecucion.
- Cada llamada a IA recibira:
  - archivo actual,
  - prompt guia,
  - plantilla JSON objetivo,
  - JSON acumulado de la llamada anterior.
- La IA debera devolver el JSON acumulado enriquecido, sin inventar datos y registrando faltantes o conflictos.
- El JSON final se normalizara y persistira para cumplir HU-01, HU-02, HU-03 y HU-04.

Impacto sobre lo ya implementado:

- La implementacion CSV actual queda como primer contrato estructurado y base de pruebas.
- La capa de dominio PMO sigue siendo valida para normalizar, validar y consolidar la salida de IA.
- El flujo productivo requerira agregar lote multiarchivo, conversion documental, llamadas IA incrementales, trazabilidad por archivo y persistencia en Supabase.

Documentos actualizados:

- `Assets a Solicitar.md`: se agregaron documentos de ejemplo requeridos y la funcionalidad propuesta de conversion de archivos a PDF/CSV.
- `Definicion del Esquema.md`: se agregaron tablas y campos para lotes de ingesta, conversion, corridas IA y hechos extraidos.
- `Guia Edge functions.md`: se agrego el flujo multiarchivo con IA, JSON acumulado y funciones sugeridas.

---

## Registro de avance - 2026-05-20 - Prompt de ingesta IA HU-01 a HU-03

Se creo la carpeta `prompts` y el archivo `prompts/Prompt 1 Ingesta de datos.md`.

Objetivo del prompt:

- Procesar un unico PDF o CSV por llamada desde `ingestion-process-next-file`.
- Cubrir HU-01, HU-02 y HU-03.
- Extraer proyectos, portafolios, presupuestos y estados autorizado/publicado/monitoreado.
- Identificar exclusiones del consolidado ejecutivo por no publicacion.
- Devolver operaciones atomicas en vez de reescribir el JSON acumulado.

Decision tecnica registrada:

- La IA recibe `accumulatedJson` solo como contexto de lectura.
- La IA devuelve `operations` con evidencia, confianza y banderas de revision.
- El backend sera responsable de validar, fusionar, persistir y resolver conflictos.

Documentos actualizados por esta modificacion:

- `Assets a Solicitar.md`: se registro el prompt creado y los assets pendientes para validarlo con documentos reales.
- `Definicion del Esquema.md`: se agrego la tabla sugerida `ai_extraction_operations`.
- `Guia Edge functions.md`: se agrego el contrato operativo para usar `pmo-ingestion-v1`.

---

## Registro de implementacion - 2026-05-20 - Frontend Edge-ready para ingesta HU-01 a HU-03

Objetivo: llevar la pantalla de ingesta desde carga CSV unica hacia el estado deseado definido para lotes documentales con IA.

### Cambios implementados

- `DataIngestion.tsx` fue reducido a contenedor de estado y orquestacion.
- Se crearon componentes reutilizables en `src/app/components/data-ingestion`:
  - `BatchUploadPanel.tsx`
  - `TemplatePanel.tsx`
  - `RecentUploads.tsx`
  - `HuTag.tsx`
  - `styles.ts`
- Se creo `src/app/domain/pmo/ingestionBatch.js` para clasificar archivos, construir lotes y generar plan de Edge Functions.
- El frontend ahora acepta multiples archivos por lote.
- PDF y CSV quedan marcados como formatos soportados para IA.
- Word, Excel y PowerPoint quedan marcados como pendientes de conversion a PDF/CSV.
- Archivos desconocidos o mayores al limite quedan marcados para revision.
- Lotes solo CSV se procesan localmente como fallback estructurado.
- Lotes con PDF se registran como listos para Edge Function sin simular extraccion PDF en frontend.

### Alcance real alcanzado

HU-01 a HU-03 quedan mejor alineadas con el flujo productivo deseado en frontend, pero la extraccion real de PDF sigue pendiente de Edge Function e IA.

### Validaciones ejecutadas

- `npm test`: exitoso, 18 pruebas aprobadas.
- Cobertura:
  - lineas: 99.86%
  - ramas: 86.50%
  - funciones: 100%
- `npm run build`: exitoso.

Advertencia restante:

- Vite mantiene advertencia de chunk mayor a 500 kB. No bloquea la funcionalidad, pero debe abordarse en optimizacion/code splitting.

---

## Registro de refactorizacion - 2026-05-20 - App shell y Sidebar

Objetivo: subdividir `src/app/App.tsx` y `src/app/components/ui/sidebar.tsx`, que superaban ampliamente el limite de 450 lineas, sin perder funcionalidad ya implementada y preparando la app para las siguientes epicas.

### Cambios implementados en App

- `src/app/App.tsx` quedo como shell principal pequeno.
- Se creo `src/app/app-shell` para responsabilidades del shell:
  - `navigation.ts`: tipo `View`, labels, items de busqueda y grupos de navegacion.
  - `ViewRenderer.tsx`: renderizado centralizado de vistas.
  - `TopBar.tsx`: barra superior.
  - `SearchModal.tsx`: modal de busqueda.
  - `NotificationsPanel.tsx` y `notifications.ts`: notificaciones.
  - `SettingsView.tsx`, `EditableValue.tsx` y `settingsConfig.ts`: configuracion.

### Cambios implementados en Sidebar

- `src/app/components/ui/sidebar.tsx` quedo como archivo barrel de exports.
- Se creo `src/app/components/ui/sidebar` con modulos:
  - `context.tsx`: provider, contexto y hook.
  - `layout.tsx`: contenedor, trigger, rail e inset.
  - `sections.tsx`: header, footer, grupos, separadores y contenido.
  - `menu.tsx`: menu, botones, acciones, badges, skeleton y submenus.
- `src/app/components/Sidebar.tsx` ahora consume `NAV_GROUPS` desde `app-shell/navigation.ts`, evitando duplicar navegacion entre Sidebar y App.

### Resultado de modularidad

- Nuevas vistas deben registrarse principalmente en `navigation.ts` y `ViewRenderer.tsx`.
- Nuevas epicas no deberian modificar `App.tsx` salvo que cambie el comportamiento global del shell.
- Nuevos items de menu no deberian inflar `Sidebar.tsx`; deben entrar como configuracion en `NAV_GROUPS`.
- Los componentes base de sidebar quedan separados por responsabilidad y todos por debajo de 450 lineas.

### Validaciones ejecutadas

- `npm run build`: exitoso.
- `npm test`: exitoso, 18 pruebas aprobadas.
- Cobertura:
  - lineas: 99.86%
  - ramas: 86.50%
  - funciones: 100%

Advertencia restante:

- `GovernanceView.tsx` sigue por encima de 450 lineas, pero no fue intervenido en esta refactorizacion. Debera subdividirse antes de trabajar directamente sobre esa vista.
- Vite mantiene advertencia de chunk mayor a 500 kB. No bloquea funcionalidad.
