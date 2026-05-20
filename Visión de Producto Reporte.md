# Contenido {#contenido .TOC-Heading}

[**Paso 1. Entendimiento funcional del documento**
[1](#paso-1.-entendimiento-funcional-del-documento)](#paso-1.-entendimiento-funcional-del-documento)

[**Paso 2. Visión del producto a construir con IA**
[3](#paso-2.-visión-del-producto-a-construir-con-ia)](#paso-2.-visión-del-producto-a-construir-con-ia)

[**Paso 3. Mapa de módulos funcionales**
[3](#paso-3.-mapa-de-módulos-funcionales)](#paso-3.-mapa-de-módulos-funcionales)

[**Paso 4. Épicas y historias de usuario**
[4](#paso-4.-épicas-y-historias-de-usuario)](#paso-4.-épicas-y-historias-de-usuario)

[**ÉPICA 1. Ingesta y consolidación de datos del portafolio**
[4](#épica-1.-ingesta-y-consolidación-de-datos-del-portafolio)](#épica-1.-ingesta-y-consolidación-de-datos-del-portafolio)

[**ÉPICA 2. Validación y calidad de datos**
[6](#épica-2.-validación-y-calidad-de-datos)](#épica-2.-validación-y-calidad-de-datos)

[**ÉPICA 3. Cálculo automático de indicadores**
[7](#épica-3.-cálculo-automático-de-indicadores)](#épica-3.-cálculo-automático-de-indicadores)

[**ÉPICA 5. Identificación automática de mejores y peores desempeños**
[10](#épica-5.-identificación-automática-de-mejores-y-peores-desempeños)](#épica-5.-identificación-automática-de-mejores-y-peores-desempeños)

[**ÉPICA 6. Gestión de riesgos, novedades y acciones correctivas**
[11](#épica-6.-gestión-de-riesgos-novedades-y-acciones-correctivas)](#épica-6.-gestión-de-riesgos-novedades-y-acciones-correctivas)

[**ÉPICA 7. Generación del análisis detallado por portafolio**
[12](#épica-7.-generación-del-análisis-detallado-por-portafolio)](#épica-7.-generación-del-análisis-detallado-por-portafolio)

[**ÉPICA 8. Generación de análisis detallado por proyecto**
[13](#épica-8.-generación-de-análisis-detallado-por-proyecto)](#épica-8.-generación-de-análisis-detallado-por-proyecto)

[**ÉPICA 9. Clasificación por fases y estructura del portafolio**
[15](#épica-9.-clasificación-por-fases-y-estructura-del-portafolio)](#épica-9.-clasificación-por-fases-y-estructura-del-portafolio)

[**ÉPICA 10. Visualizaciones automáticas**
[16](#épica-10.-visualizaciones-automáticas)](#épica-10.-visualizaciones-automáticas)

[**ÉPICA 11. Enlaces, anexos y profundización**
[17](#épica-11.-enlaces-anexos-y-profundización)](#épica-11.-enlaces-anexos-y-profundización)

[**ÉPICA 12. Revisión humana y control editorial**
[18](#épica-12.-revisión-humana-y-control-editorial)](#épica-12.-revisión-humana-y-control-editorial)

[**ÉPICA 14. Gobierno, trazabilidad y auditoría del contenido generado
por IA**
[20](#épica-14.-gobierno-trazabilidad-y-auditoría-del-contenido-generado-por-ia)](#épica-14.-gobierno-trazabilidad-y-auditoría-del-contenido-generado-por-ia)

[**ÉPICA 16. Inteligencia analítica adicional**
[22](#épica-16.-inteligencia-analítica-adicional)](#épica-16.-inteligencia-analítica-adicional)

# **Paso 1. Entendimiento funcional del documento**

El informe no es solo un documento estático. En realidad, representa un
proceso de negocio con varios componentes:

1.  **Consolidación de datos del portafolio**

    -   cantidad de proyectos

    -   presupuesto año en curso

    -   presupuesto total

    -   proyectos publicados

    -   clasificación por portafolios

    -   clasificación por fases

2.  **Cálculo de indicadores**

    -   cumplimiento de tiempo

    -   cumplimiento de costo

    -   cumplimiento de hitos

    -   salud del proyecto / salud del portafolio

    -   reglas de ponderación del indicador de salud

3.  **Análisis ejecutivo automatizado**

    -   comportamiento del portafolio

    -   variación frente al mes anterior

    -   principales entregables de valor

    -   mejores y peores desempeños

    -   riesgos y novedades

    -   acciones correctivas

    -   cambios representativos

    -   conclusión ejecutiva

4.  **Análisis detallado por portafolio**

    -   portafolio estratégico

    -   portafolio empresas

5.  **Análisis detallado por proyecto**

    -   porcentaje por dimensión

    -   novedad del período

    -   desviaciones

    -   causas

    -   acciones

    -   próximas actividades

6.  **Visualización**

    -   tablas

    -   gráficos

    -   distribución por fases

    -   comparativos mensuales

    -   indicadores de cumplimiento

7.  **Narrativa corporativa**

    -   lenguaje ejecutivo

    -   formalidad

    -   explicación de siglas

    -   redacción con foco gerencial

8.  **Publicación y consulta**

    -   generación del informe

    -   enlaces a informes de detalle

    -   salida final en formato presentable

Esto quiere decir que, para que una IA lo desarrolle, no basta con pedir
"genera un informe"; hay que estructurar historias para que la solución
cubra **datos, lógica, redacción, visualización, control y
publicación**. El informe evidencia, por ejemplo, dos portafolios
principales, reglas explícitas para salud, diferenciación entre
proyectos en inicio, planeación, ejecución y cierre, y narrativas
específicas para proyectos con desviaciones, acciones y entregables.

# **Paso 2. Visión del producto a construir con IA**

**Objetivo del producto**

Construir una solución basada en inteligencia artificial que, a partir
de datos del portafolio y entradas estructuradas de los proyectos, sea
capaz de:

-   consolidar la información mensual,

-   calcular indicadores,

-   detectar variaciones relevantes,

-   redactar el informe ejecutivo,

-   generar análisis por portafolio y proyecto,

-   producir visualizaciones,

-   y exportar un informe final listo para socialización.

**Resultado esperado**

Un **Generador Inteligente de Informes de Portafolio PMO**, capaz de
producir informes similares al documento revisado, con trazabilidad,
consistencia metodológica y control humano.

# **Paso 3. Mapa de módulos funcionales**

A partir del documento, recomiendo estructurar la solución en estos
módulos:

1.  **Módulo de captura e integración de datos**

2.  **Módulo de validación y calidad de datos**

3.  **Módulo de cálculo de indicadores**

4.  **Módulo de análisis ejecutivo con IA**

5.  **Módulo de generación narrativa por proyecto**

6.  **Módulo de clasificación por fases y portafolios**

7.  **Módulo de gráficos y tablas**

8.  **Módulo de explicación de siglas y términos**

9.  **Módulo de generación del informe final**

10. **Módulo de revisión humana y aprobación**

11. **Módulo de versionamiento y trazabilidad**

12. **Módulo de enlaces y anexos**

# **Paso 4. Épicas y historias de usuario**

## **ÉPICA 1. Ingesta y consolidación de datos del portafolio**

**HU-01. Cargar información base del período**

**Como** analista PMO\
**Quiero** cargar la información mensual de proyectos, portafolios y
presupuestos\
**Para** que la IA pueda generar el informe del mes con base en datos
actualizados.

**Criterios de aceptación**

-   Debe permitir cargar período de reporte.

-   Debe permitir cargar proyectos del mes.

-   Debe permitir cargar presupuesto en caja y presupuesto total.

-   Debe identificar proyectos autorizados, publicados y monitoreados.

-   Debe separar proyectos por portafolio.

**HU-02. Consolidar proyectos por portafolio**

**Como** jefe de PMO\
**Quiero** que el sistema agrupe automáticamente los proyectos por tipo
de portafolio\
**Para** obtener los consolidados del portafolio estratégico y del
portafolio de empresas.

**Criterios de aceptación**

-   Debe permitir clasificar proyectos en portafolio estratégico y
    portafolio empresas.

-   Debe contar proyectos por cada portafolio.

-   Debe recalcular el consolidado si un proyecto cambia de
    clasificación.

-   Debe soportar inclusión de nuevos proyectos al portafolio, tal como
    ocurre en el informe con nuevas incorporaciones.

**HU-03. Identificar el estado de publicación del proyecto**

**Como** analista PMO\
**Quiero** que el sistema identifique qué proyectos están publicados\
**Para** incluir solo los proyectos que ya iniciaron gestión como
proyecto en el informe ejecutivo.

**Criterios de aceptación**

-   Debe tener una regla de negocio para proyecto publicado.

-   Debe excluir del consolidado ejecutivo los proyectos no publicados
    cuando aplique.

-   Debe mostrar el total de proyectos publicados por portafolio.

**HU-04. Registrar datos mensuales históricos**

**Como** PMO corporativa\
**Quiero** conservar la información de meses anteriores\
**Para** que la IA compare el comportamiento actual contra períodos
previos.

**Criterios de aceptación**

-   Debe almacenar histórico mensual.

-   Debe permitir comparar contra el mes inmediatamente anterior.

-   Debe soportar comparación contra acumulado del año.

## **ÉPICA 2. Validación y calidad de datos**

**HU-05. Validar consistencia de campos obligatorios**

**Como** usuario administrador\
**Quiero** que el sistema valide campos obligatorios antes de generar el
informe\
**Para** evitar narrativas incorrectas o incompletas.

**Criterios de aceptación**

-   Debe validar tiempo, costo, hitos, fase y portafolio.

-   Debe alertar proyectos con información N/A.

-   Debe indicar qué campos faltan por proyecto.

**HU-06. Detectar datos atípicos o inconsistentes**

**Como** jefe de PMO\
**Quiero** que la IA identifique valores anómalos\
**Para** revisar posibles errores antes de publicar el informe.

**Criterios de aceptación**

-   Debe detectar sobrecostos inusuales.

-   Debe detectar salud inconsistente respecto a tiempo, costo e hitos.

-   Debe alertar cuando el porcentaje de una dimensión contradiga el
    comentario narrativo.

-   Debe marcar casos para revisión humana.

**HU-07. Gestionar excepciones de proyectos en planeación o inicio**

**Como** analista PMO\
**Quiero** que el sistema trate adecuadamente proyectos con indicadores
N/A\
**Para** no forzar cálculos donde todavía no aplica medición.

**Criterios de aceptación**

-   Debe permitir proyectos con tiempo, costo, hitos y salud en N/A.

-   Debe generar narrativa adecuada para fase de inicio o planeación.

-   Debe excluirlos de cálculos donde metodológicamente no corresponda.

## **ÉPICA 3. Cálculo automático de indicadores**

El documento muestra explícitamente las dimensiones de cumplimiento y la
ponderación de salud.

**HU-08. Calcular cumplimiento de tiempo**

**Como** PMO\
**Quiero** que el sistema calcule el cumplimiento de tiempo\
**Para** medir el desempeño temporal del portafolio y de cada proyecto.

**Criterios de aceptación**

-   Debe usar una fórmula parametrizable.

-   Debe permitir cálculo a nivel proyecto y portafolio.

-   Debe mostrar el porcentaje final redondeado según regla definida.

**HU-09. Calcular cumplimiento de costo**

**Como** PMO\
**Quiero** que el sistema calcule el cumplimiento de costo\
**Para** reflejar la ejecución presupuestal frente al plan.

**Criterios de aceptación**

-   Debe usar presupuesto ejecutado vs presupuesto planeado.

-   Debe soportar indicadores mayores al 100%.

-   Debe consolidar el dato por portafolio.

**HU-10. Calcular cumplimiento de hitos**

**Como** PMO\
**Quiero** que el sistema calcule el cumplimiento de hitos\
**Para** monitorear el avance de entregables de valor.

**Criterios de aceptación**

-   Debe soportar cálculo por ICHR o equivalente.

-   Debe consolidar por proyecto y portafolio.

-   Debe guardar trazabilidad de los hitos usados en el cálculo.

**HU-11. Calcular salud del proyecto y del portafolio**

**Como** PMO corporativa\
**Quiero** que el sistema calcule automáticamente el indicador de salud\
**Para** tener una métrica integral y homogénea.

**Criterios de aceptación**

-   Debe aplicar la ponderación parametrizable.

-   Debe iniciar con la configuración del documento: 40% tiempo, 30%
    costo, 30% hitos.

-   Debe calcular salud a nivel proyecto y portafolio.

-   Debe recalcular cuando cambie cualquier dato base.

**HU-12. Parametrizar reglas metodológicas**

**Como** administrador funcional\
**Quiero** modificar las fórmulas y ponderaciones\
**Para** adaptar el motor a cambios metodológicos sin rediseñar la
solución.

**Criterios de aceptación**

-   Debe permitir editar ponderaciones.

-   Debe permitir definir umbrales de semáforo.

-   Debe guardar historial de cambios metodológicos.

**ÉPICA 4. Generación del resumen ejecutivo con IA**

El informe contiene apertura, resumen del presupuesto, cantidad de
proyectos y foco presidencial.

**HU-13. Redactar introducción ejecutiva automática**

**Como** jefe de PMO\
**Quiero** que la IA redacte la introducción del informe\
**Para** presentar el contexto general del mes sin hacerlo manualmente.

**Criterios de aceptación**

-   Debe incluir fecha y ciudad.

-   Debe incluir cantidad de proyectos autorizados.

-   Debe incluir presupuesto en caja y presupuesto total.

-   Debe identificar el subconjunto de proyectos prioritarios
    monitoreados.

**HU-14. Generar análisis consolidado de portafolios**

**Como** presidente o directivo\
**Quiero** ver un análisis consolidado claro de los portafolios\
**Para** entender rápidamente el comportamiento global del mes.

**Criterios de aceptación**

-   Debe resumir el desempeño de cada portafolio.

-   Debe explicar las principales variaciones.

-   Debe resaltar novedades de inclusión o cambio del portafolio.

-   Debe mantener tono ejecutivo y no técnico.

**HU-15. Comparar el mes actual contra el mes anterior**

**Como** director ejecutivo\
**Quiero** que la IA destaque variaciones relevantes frente al mes
previo\
**Para** identificar mejoras o deterioros.

**Criterios de aceptación**

-   Debe comparar salud, tiempo, costo e hitos.

-   Debe mencionar mejora, deterioro o estabilidad.

-   Debe hacerlo solo cuando exista histórico confiable.

## **ÉPICA 5. Identificación automática de mejores y peores desempeños**

El informe identifica proyectos con mejor y menor desempeño por
portafolio.

**HU-16. Identificar proyectos con mejor desempeño**

**Como** PMO\
**Quiero** que la IA identifique el proyecto sobresaliente por
portafolio\
**Para** destacarlo en el informe ejecutivo.

**Criterios de aceptación**

-   Debe seleccionar el proyecto con mayor salud.

-   Debe soportar reglas de desempate.

-   Debe generar una frase ejecutiva de reconocimiento.

**HU-17. Identificar proyectos con menor desempeño**

**Como** PMO\
**Quiero** que la IA detecte el proyecto más afectado por portafolio\
**Para** visibilizarlo en el informe gerencial.

**Criterios de aceptación**

-   Debe seleccionar el proyecto con menor salud.

-   Debe asociar causas principales desde la entrada del proyecto.

-   Debe redactar el hallazgo en tono ejecutivo.

## **ÉPICA 6. Gestión de riesgos, novedades y acciones correctivas**

El documento trae un bloque robusto de riesgos, novedades y acciones.

**HU-18. Consolidar riesgos principales del portafolio**

**Como** directivo\
**Quiero** que la IA resuma los riesgos más relevantes del portafolio\
**Para** concentrar la atención en los frentes críticos.

**Criterios de aceptación**

-   Debe identificar riesgos repetidos entre proyectos.

-   Debe priorizar riesgos de mayor impacto ejecutivo.

-   Debe diferenciar entre portafolio estratégico y portafolio empresas.

**HU-19. Generar narrativa de novedades del mes**

**Como** analista PMO\
**Quiero** que la IA redacte las novedades principales\
**Para** comunicar logros, desviaciones y hechos relevantes del período.

**Criterios de aceptación**

-   Debe resumir novedades por portafolio.

-   Debe incluir entregables de valor puestos en producción u operación.

-   Debe evitar duplicidades entre secciones.

**HU-20. Generar acciones correctivas y recomendaciones**

**Como** director de PMO\
**Quiero** que el sistema consolide acciones correctivas por portafolio\
**Para** acompañar las desviaciones con planes de respuesta.

**Criterios de aceptación**

-   Debe tomar acciones desde los proyectos fuente.

-   Debe agrupar acciones similares.

-   Debe redactarlas como acciones en curso o recomendaciones.

**HU-21. Detectar riesgos por dependencia de proveedores**

**Como** PMO corporativa\
**Quiero** que la IA identifique automáticamente menciones asociadas a
proveedores, retrasos y baja calidad\
**Para** visibilizar dependencias críticas y riesgos de tercerización.

**Criterios de aceptación**

-   Debe identificar menciones de proveedor.

-   Debe diferenciar causa, efecto y acción.

-   Debe permitir marcar riesgo recurrente por proveedor.

## **ÉPICA 7. Generación del análisis detallado por portafolio**

El informe dedica secciones específicas al portafolio estratégico y al
de empresas, con sus métricas y novedades.

**HU-22. Generar ficha analítica del portafolio estratégico**

**Como** usuario directivo\
**Quiero** una sección completa del portafolio estratégico\
**Para** revisar su comportamiento detallado en un solo bloque.

**Criterios de aceptación**

-   Debe incluir métricas de tiempo, costo, hitos y salud.

-   Debe incluir gráfico de ejecución presupuestal.

-   Debe incluir novedades de mayor incidencia.

-   Debe incluir distribución por fases.

**HU-23. Generar ficha analítica del portafolio empresas**

**Como** usuario directivo\
**Quiero** una sección completa del portafolio empresas\
**Para** revisar su estado detallado.

**Criterios de aceptación**

-   Debe replicar la misma lógica estructural del portafolio
    estratégico.

-   Debe incluir novedades por proyecto.

-   Debe mostrar proyectos por fase.

-   Debe contemplar cambios de incorporación de proyectos.

## **ÉPICA 8. Generación de análisis detallado por proyecto**

El grueso del informe está en los párrafos por proyecto con indicadores,
estado, avances, desviaciones, causas y acciones.

**HU-24. Generar resumen estándar por proyecto**

**Como** PMO\
**Quiero** que cada proyecto tenga una narrativa estándar generada por
IA\
**Para** asegurar consistencia en el informe.

**Criterios de aceptación**

-   Debe incluir nombre del proyecto.

-   Debe incluir tiempo, costo, hitos y salud.

-   Debe incluir principales avances.

-   Debe incluir desviaciones, si existen.

-   Debe incluir acciones o próximas actividades.

**HU-25. Adaptar la narrativa según la fase del proyecto**

**Como** PMO\
**Quiero** que la IA redacte diferente según si el proyecto está en
inicio, planeación, ejecución o cierre\
**Para** que la narrativa sea coherente con el momento real del
proyecto.

**Criterios de aceptación**

-   Proyectos en inicio: debe hablar de alistamiento, kick-off,
    definición inicial.

-   Proyectos en planeación: debe hablar de estructuración, RFP,
    modelos, historias.

-   Proyectos en ejecución: debe hablar de avances, pruebas,
    incidencias, entregables.

-   Proyectos en cierre: debe hablar de cierre formal, acompañamientos,
    resultados.

**HU-26. Explicar automáticamente siglas y términos técnicos**

**Como** lector ejecutivo\
**Quiero** que el informe explique siglas y términos cuando aparezcan\
**Para** facilitar la comprensión del documento.

**Criterios de aceptación**

-   Debe detectar siglas como API, RFI, RFP, SARLAFT, ETL, QA, etc.

-   Debe permitir mostrar la explicación en línea o en glosario.

-   Debe evitar repetir la misma explicación múltiples veces
    innecesariamente.

**HU-27. Generar próximas actividades por proyecto**

**Como** sponsor o comité\
**Quiero** ver próximas actividades relevantes\
**Para** entender qué sigue en el corto plazo.

**Criterios de aceptación**

-   Debe poder capturar próximas actividades desde la fuente.

-   Debe resumirlas en una narrativa ejecutiva.

-   Debe diferenciar actividades de rutina de hitos relevantes.

**HU-28. Generar narrativa de desviaciones**

**Como** PMO\
**Quiero** que la IA redacte de forma uniforme las desviaciones de cada
proyecto\
**Para** estandarizar la comunicación al comité.

**Criterios de aceptación**

-   Debe expresar la desviación en tiempo, costo o alcance según
    aplique.

-   Debe asociar causa de la desviación.

-   Debe asociar acción de mitigación o correctiva.

**HU-29. Generar narrativa de logros o entregables de valor**

**Como** presidente o líder\
**Quiero** que la IA destaque entregables de valor puestos en producción
u operación\
**Para** identificar resultados tangibles del portafolio.

**Criterios de aceptación**

-   Debe identificar despliegues, pruebas superadas, componentes
    terminados o liberaciones.

-   Debe redactarlos en lenguaje de valor al negocio.

-   Debe priorizar los entregables de mayor impacto.

## **ÉPICA 9. Clasificación por fases y estructura del portafolio**

El informe presenta la distribución de proyectos por fase y totales por
portafolio.

**HU-30. Clasificar proyectos por fase**

**Como** PMO\
**Quiero** que el sistema clasifique automáticamente los proyectos por
fase\
**Para** presentar la distribución del portafolio.

**Criterios de aceptación**

-   Debe soportar inicio, planeación, ejecución y cierre.

-   Debe mostrar conteo por fase.

-   Debe alimentar gráfico o visual correspondiente.

**HU-31. Generar narrativa de novedades por fase**

**Como** usuario ejecutivo\
**Quiero** entender cuántos proyectos hay por fase y cuáles son\
**Para** tener lectura rápida del ciclo de vida del portafolio.

**Criterios de aceptación**

-   Debe listar proyectos por fase.

-   Debe mostrar total por fase.

-   Debe actualizarse automáticamente ante cambios.

## **ÉPICA 10. Visualizaciones automáticas**

El informe incluye gráficos de presupuesto, ejecución y distribución de
fases.

**HU-32. Generar gráfico consolidado de presupuesto**

**Como** directivo\
**Quiero** un gráfico que muestre presupuesto caja, presupuesto total y
número de proyectos\
**Para** visualizar la composición general del portafolio.

**Criterios de aceptación**

-   Debe mostrar comparativo por empresa o sector.

-   Debe ser legible en salida ejecutiva.

-   Debe permitir exportación a informe final.

**HU-33. Generar gráficos de ejecución presupuestal mensual**

**Como** presidente\
**Quiero** ver la evolución de presupuesto planeado vs ejecutado\
**Para** analizar el comportamiento financiero del portafolio.

**Criterios de aceptación**

-   Debe soportar serie mensual.

-   Debe mostrar porcentaje de ejecución al corte.

-   Debe separarse por portafolio cuando aplique.

**HU-34. Generar visual de distribución por fases**

**Como** PMO\
**Quiero** mostrar la cantidad de proyectos por fase\
**Para** presentar la composición del portafolio de forma visual.

**Criterios de aceptación**

-   Debe reflejar inicio, planeación, ejecución y cierre.

-   Debe tener consistencia con el conteo textual.

-   Debe actualizarse automáticamente.

**HU-35. Generar tablas resumen ejecutivas**

**Como** lector del informe\
**Quiero** tablas claras de indicadores\
**Para** revisar rápidamente el desempeño de cada portafolio.

**Criterios de aceptación**

-   Debe presentar columnas homogéneas.

-   Debe resaltar métricas clave.

-   Debe poder formatearse para PDF, Word o presentación.

## **ÉPICA 11. Enlaces, anexos y profundización**

El informe remite a enlaces de indicadores y actividades/logros.

**HU-36. Incorporar enlaces a informes de detalle**

**Como** usuario ejecutivo\
**Quiero** acceder desde el informe ejecutivo a documentos de mayor
detalle\
**Para** profundizar solo cuando lo necesite.

**Criterios de aceptación**

-   Debe permitir asociar enlaces por portafolio.

-   Debe validar que los enlaces existan.

-   Debe permitir mostrar enlaces solo cuando aplique.

**HU-37. Generar anexos automáticos**

**Como** analista PMO\
**Quiero** que el sistema pueda generar anexos técnicos o de soporte\
**Para** separar lo ejecutivo de lo operativo.

**Criterios de aceptación**

-   Debe permitir anexos de indicadores.

-   Debe permitir anexos de actividades y logros.

-   Debe mantener trazabilidad entre informe principal y anexo.

## **ÉPICA 12. Revisión humana y control editorial**

Dado que será desarrollado por IA, esta capa es crítica.

**HU-38. Permitir revisión humana antes de publicar**

**Como** jefe de PMO\
**Quiero** revisar y ajustar el texto generado por IA\
**Para** asegurar precisión y tono corporativo.

**Criterios de aceptación**

-   Debe mostrar borrador editable.

-   Debe permitir aprobar por sección.

-   Debe guardar cambios hechos por humano.

**HU-39. Marcar contenido generado automáticamente**

**Como** editor del informe\
**Quiero** identificar qué partes fueron generadas por IA y cuáles por
usuario\
**Para** tener control editorial y trazabilidad.

**Criterios de aceptación**

-   Debe distinguir contenido base, contenido IA y contenido editado.

-   Debe almacenar historial de modificaciones.

**HU-40. Validar coherencia narrativa integral**

**Como** PMO\
**Quiero** que la IA revise coherencia entre tablas, gráficos y texto\
**Para** evitar contradicciones en el informe final.

**Criterios de aceptación**

-   Debe verificar que cifras del texto coincidan con tablas.

-   Debe revisar que la conclusión sea consistente con el análisis
    previo.

-   Debe alertar incoherencias antes de exportar.

**ÉPICA 13. Generación del documento final**

**HU-41. Exportar informe ejecutivo en formato corporativo**

**Como** PMO corporativa\
**Quiero** exportar el informe final en un formato presentable\
**Para** compartirlo con presidencia y líderes.

**Criterios de aceptación**

-   Debe exportar a PDF y Word.

-   Debe conservar tablas, gráficos y estilos corporativos.

-   Debe incluir portada, fecha y firma o remitente.

**HU-42. Generar versión resumida y versión detallada**

**Como** directivo\
**Quiero** disponer de una versión ejecutiva corta y una versión
ampliada\
**Para** consultar el nivel de detalle según la necesidad.

**Criterios de aceptación**

-   Debe existir una salida breve.

-   Debe existir una salida extensa.

-   Ambas deben usar la misma fuente de datos.

## **ÉPICA 14. Gobierno, trazabilidad y auditoría del contenido generado por IA**

**HU-43. Trazar cada párrafo a su fuente de datos**

**Como** auditor o líder PMO\
**Quiero** conocer qué datos originaron cada narrativa\
**Para** validar la confiabilidad del informe.

**Criterios de aceptación**

-   Debe vincular párrafos con campos fuente.

-   Debe permitir rastrear proyecto, período y dato origen.

-   Debe mostrar advertencia cuando un texto se base en inferencia de IA
    y no en dato explícito.

**HU-44. Versionar informes mensuales**

**Como** PMO\
**Quiero** guardar una versión cerrada de cada informe mensual\
**Para** conservar histórico y evidencia de reporte.

**Criterios de aceptación**

-   Debe almacenar versión por mes.

-   Debe permitir comparar versiones.

-   Debe bloquear edición luego de aprobación final, salvo reapertura
    controlada.

**HU-45. Registrar observaciones de comité o directivos**

**Como** PMO\
**Quiero** capturar comentarios posteriores a la socialización\
**Para** mejorar la siguiente edición del informe y mantener memoria
institucional.

**Criterios de aceptación**

-   Debe permitir comentarios por sección.

-   Debe asociar observación a versión de informe.

-   Debe permitir usar comentarios como retroalimentación para la IA.

**ÉPICA 15. Parametrización del estilo narrativo corporativo**

**HU-46. Configurar tono ejecutivo institucional**

**Como** PMO corporativa\
**Quiero** parametrizar el estilo de redacción\
**Para** que todos los informes salgan con un tono homogéneo.

**Criterios de aceptación**

-   Debe poder definirse tono ejecutivo, técnico o mixto.

-   Debe usar lenguaje formal.

-   Debe evitar exageraciones o lenguaje especulativo.

**HU-47. Configurar estructura fija del informe**

**Como** administrador funcional\
**Quiero** definir una plantilla estructural del informe\
**Para** asegurar que siempre salgan las mismas secciones obligatorias.

**Criterios de aceptación**

-   Debe permitir activar o desactivar secciones.

-   Debe mantener encabezados obligatorios.

-   Debe soportar plantillas por tipo de comité o audiencia.

## **ÉPICA 16. Inteligencia analítica adicional**

**HU-48. Detectar automáticamente temas recurrentes**

**Como** PMO estratégica\
**Quiero** que la IA identifique patrones repetidos en desviaciones\
**Para** anticipar riesgos sistémicos del portafolio.

**Criterios de aceptación**

-   Debe detectar patrones como retrasos de proveedor, problemas de
    calidad, dependencia de compras, datos migrados, falta de usuarios
    clave.

-   Debe generar un resumen transversal.

-   Debe permitir ver tendencia por mes.

**HU-49. Sugerir alertas ejecutivas**

**Como** presidente o sponsor\
**Quiero** recibir alertas sintéticas sobre los proyectos críticos\
**Para** enfocar la discusión ejecutiva.

**Criterios de aceptación**

-   Debe resaltar proyectos con salud baja o deterioro significativo.

-   Debe priorizar máximo un número configurable de alertas.

-   Debe incluir causa y recomendación.

**HU-50. Sugerir conclusión ejecutiva automática**

**Como** jefe de PMO\
**Quiero** que la IA proponga una conclusión consolidada del mes\
**Para** ahorrar tiempo en el cierre del informe.

**Criterios de aceptación**

-   Debe resumir balance global.

-   Debe reconocer avances.

-   Debe mencionar riesgos persistentes.

-   Debe cerrar con mirada de gestión y no solo de reporte.

**Paso 5. Historias técnicas y no funcionales que no deberían faltar**

Como me pediste **no olvidar ningún aspecto**, estas historias son igual
de importantes que las funcionales.

**HU-51. Seguridad y control de acceso**

**Como** administrador\
**Quiero** controlar quién puede cargar, editar, aprobar o publicar
información\
**Para** proteger la integridad del informe.

**HU-52. Trazabilidad de cambios**

**Como** auditor\
**Quiero** saber quién cambió qué y cuándo\
**Para** mantener control sobre el contenido.

**HU-53. Explicabilidad de la IA**

**Como** usuario PMO\
**Quiero** que la IA indique de dónde sacó sus conclusiones\
**Para** confiar en la redacción generada.

**HU-54. Prevención de alucinaciones**

**Como** PMO\
**Quiero** que la IA no invente cifras ni estados\
**Para** asegurar fidelidad al dato fuente.

**HU-55. Reentrenamiento o ajuste con retroalimentación**

**Como** administrador funcional\
**Quiero** que la solución aprenda del estilo aprobado en informes
anteriores\
**Para** mejorar precisión y tono con el tiempo.

**HU-56. Disponibilidad de bitácora de errores**

**Como** soporte\
**Quiero** registrar errores de generación, cálculo o exportación\
**Para** dar mantenimiento al sistema.

**Paso 6. Backlog priorizado sugerido**

Para construirlo paso a paso, te recomiendo este orden:

**Fase 1. MVP funcional**

1.  HU-01 a HU-12

2.  HU-13, HU-14

3.  HU-22, HU-23

4.  HU-24, HU-25

5.  HU-32 a HU-35

6.  HU-41

Con esto ya tendrías una **primera versión que consolida datos, calcula
indicadores y genera un informe base**.

**Fase 2. Inteligencia ejecutiva**

7.  HU-15 a HU-21

8.  HU-26 a HU-31

9.  HU-36, HU-37

10. HU-50

**Fase 3. Gobierno y madurez**

11. HU-38 a HU-47

12. HU-48 a HU-56

**Paso 7. Recomendación de épicas:**

-   **Épica A. Integración y calidad de datos**

-   **Épica B. Motor de indicadores**

-   **Épica C. Motor narrativo IA**

-   **Épica D. Visualización y composición del informe**

-   **Épica E. Revisión, trazabilidad y publicación**

-   **Épica F. Analítica avanzada y aprendizaje**

**Paso 8. Recomendación clave de diseño para la IA**

Este documento muestra que la IA **no debe operar sola sobre texto
libre**. Debe trabajar con tres capas:

1.  **Datos estructurados**

    -   indicadores

    -   fases

    -   presupuesto

    -   estados

    -   variaciones

2.  **Entradas narrativas controladas**

    -   novedades del mes

    -   riesgos

    -   acciones

    -   próximas actividades

3.  **Reglas de negocio**

    -   ponderación de salud

    -   lógica de clasificación

    -   tono ejecutivo

    -   manejo de N/A

    -   estructura fija del informe

Esa combinación es la que permitirá que el resultado sea confiable y
consistente con el tipo de informe que revisamos. El documento evidencia
una lógica repetitiva y muy estructurada, ideal para una IA asistida por
reglas y plantillas, no para una IA completamente libre.
