Contenido
Paso 1. Entendimiento funcional del documento	1
Paso 2. Visión del producto a construir con IA	3
Paso 3. Mapa de módulos funcionales	3
Paso 4. Épicas y historias de usuario	4
ÉPICA 1. Ingesta y consolidación de datos del portafolio	4
ÉPICA 2. Validación y calidad de datos	6
ÉPICA 3. Cálculo automático de indicadores	7
ÉPICA 5. Identificación automática de mejores y peores desempeños	10
ÉPICA 6. Gestión de riesgos, novedades y acciones correctivas	11
ÉPICA 7. Generación del análisis detallado por portafolio	12
ÉPICA 8. Generación de análisis detallado por proyecto	13
ÉPICA 9. Clasificación por fases y estructura del portafolio	15
ÉPICA 10. Visualizaciones automáticas	16
ÉPICA 11. Enlaces, anexos y profundización	17
ÉPICA 12. Revisión humana y control editorial	18
ÉPICA 14. Gobierno, trazabilidad y auditoría del contenido generado por IA	20
ÉPICA 16. Inteligencia analítica adicional	22


Paso 1. Entendimiento funcional del documento
El informe no es solo un documento estático. En realidad, representa un proceso de negocio con varios componentes:
1.	Consolidación de datos del portafolio 
o	cantidad de proyectos 
o	presupuesto año en curso 
o	presupuesto total 
o	proyectos publicados 
o	clasificación por portafolios 
o	clasificación por fases 
2.	Cálculo de indicadores 
o	cumplimiento de tiempo 
o	cumplimiento de costo 
o	cumplimiento de hitos 
o	salud del proyecto / salud del portafolio 
o	reglas de ponderación del indicador de salud 
3.	Análisis ejecutivo automatizado 
o	comportamiento del portafolio 
o	variación frente al mes anterior 
o	principales entregables de valor 
o	mejores y peores desempeños 
o	riesgos y novedades 
o	acciones correctivas 
o	cambios representativos 
o	conclusión ejecutiva 
4.	Análisis detallado por portafolio 
o	portafolio estratégico 
o	portafolio empresas 
5.	Análisis detallado por proyecto 
o	porcentaje por dimensión 
o	novedad del período 
o	desviaciones 
o	causas 
o	acciones 
o	próximas actividades 
6.	Visualización 
o	tablas 
o	gráficos 
o	distribución por fases 
o	comparativos mensuales 
o	indicadores de cumplimiento 
7.	Narrativa corporativa 
o	lenguaje ejecutivo 
o	formalidad 
o	explicación de siglas 
o	redacción con foco gerencial 
8.	Publicación y consulta 
o	generación del informe 
o	enlaces a informes de detalle 
o	salida final en formato presentable 

Esto quiere decir que, para que una IA lo desarrolle, no basta con pedir “genera un informe”; hay que estructurar historias para que la solución cubra datos, lógica, redacción, visualización, control y publicación. El informe evidencia, por ejemplo, dos portafolios principales, reglas explícitas para salud, diferenciación entre proyectos en inicio, planeación, ejecución y cierre, y narrativas específicas para proyectos con desviaciones, acciones y entregables. 
________________________________________
Paso 2. Visión del producto a construir con IA
Objetivo del producto
Construir una solución basada en inteligencia artificial que, a partir de datos del portafolio y entradas estructuradas de los proyectos, sea capaz de:
•	consolidar la información mensual, 
•	calcular indicadores, 
•	detectar variaciones relevantes, 
•	redactar el informe ejecutivo, 
•	generar análisis por portafolio y proyecto, 
•	producir visualizaciones, 
•	y exportar un informe final listo para socialización. 
Resultado esperado
Un Generador Inteligente de Informes de Portafolio PMO, capaz de producir informes similares al documento revisado, con trazabilidad, consistencia metodológica y control humano.
________________________________________
Paso 3. Mapa de módulos funcionales
A partir del documento, recomiendo estructurar la solución en estos módulos:
1.	Módulo de captura e integración de datos 
2.	Módulo de validación y calidad de datos 
3.	Módulo de cálculo de indicadores 
4.	Módulo de análisis ejecutivo con IA 
5.	Módulo de generación narrativa por proyecto 
6.	Módulo de clasificación por fases y portafolios 
7.	Módulo de gráficos y tablas 
8.	Módulo de explicación de siglas y términos 
9.	Módulo de generación del informe final 
10.	Módulo de revisión humana y aprobación 
11.	Módulo de versionamiento y trazabilidad 
12.	Módulo de enlaces y anexos 
________________________________________
Paso 4. Épicas y historias de usuario
ÉPICA 1. Ingesta y consolidación de datos del portafolio
HU-01. Cargar información base del período
Como analista PMO
Quiero cargar la información mensual de proyectos, portafolios y presupuestos
Para que la IA pueda generar el informe del mes con base en datos actualizados.
Criterios de aceptación
•	Debe permitir cargar período de reporte. 
•	Debe permitir cargar proyectos del mes. 
•	Debe permitir cargar presupuesto en caja y presupuesto total. 
•	Debe identificar proyectos autorizados, publicados y monitoreados. 
•	Debe separar proyectos por portafolio. 
________________________________________
HU-02. Consolidar proyectos por portafolio
Como jefe de PMO
Quiero que el sistema agrupe automáticamente los proyectos por tipo de portafolio
Para obtener los consolidados del portafolio estratégico y del portafolio de empresas.
Criterios de aceptación
•	Debe permitir clasificar proyectos en portafolio estratégico y portafolio empresas. 
•	Debe contar proyectos por cada portafolio. 
•	Debe recalcular el consolidado si un proyecto cambia de clasificación. 
•	Debe soportar inclusión de nuevos proyectos al portafolio, tal como ocurre en el informe con nuevas incorporaciones. 
________________________________________
HU-03. Identificar el estado de publicación del proyecto
Como analista PMO
Quiero que el sistema identifique qué proyectos están publicados
Para incluir solo los proyectos que ya iniciaron gestión como proyecto en el informe ejecutivo.
Criterios de aceptación
•	Debe tener una regla de negocio para proyecto publicado. 
•	Debe excluir del consolidado ejecutivo los proyectos no publicados cuando aplique. 
•	Debe mostrar el total de proyectos publicados por portafolio. 
________________________________________
HU-04. Registrar datos mensuales históricos
Como PMO corporativa
Quiero conservar la información de meses anteriores
Para que la IA compare el comportamiento actual contra períodos previos.
Criterios de aceptación
•	Debe almacenar histórico mensual. 
•	Debe permitir comparar contra el mes inmediatamente anterior. 
•	Debe soportar comparación contra acumulado del año. 
________________________________________
ÉPICA 2. Validación y calidad de datos
HU-05. Validar consistencia de campos obligatorios
Como usuario administrador
Quiero que el sistema valide campos obligatorios antes de generar el informe
Para evitar narrativas incorrectas o incompletas.
Criterios de aceptación
•	Debe validar tiempo, costo, hitos, fase y portafolio. 
•	Debe alertar proyectos con información N/A. 
•	Debe indicar qué campos faltan por proyecto. 
________________________________________
HU-06. Detectar datos atípicos o inconsistentes
Como jefe de PMO
Quiero que la IA identifique valores anómalos
Para revisar posibles errores antes de publicar el informe.
Criterios de aceptación
•	Debe detectar sobrecostos inusuales. 
•	Debe detectar salud inconsistente respecto a tiempo, costo e hitos. 
•	Debe alertar cuando el porcentaje de una dimensión contradiga el comentario narrativo. 
•	Debe marcar casos para revisión humana. 
________________________________________
HU-07. Gestionar excepciones de proyectos en planeación o inicio
Como analista PMO
Quiero que el sistema trate adecuadamente proyectos con indicadores N/A
Para no forzar cálculos donde todavía no aplica medición.
Criterios de aceptación
•	Debe permitir proyectos con tiempo, costo, hitos y salud en N/A. 
•	Debe generar narrativa adecuada para fase de inicio o planeación. 
•	Debe excluirlos de cálculos donde metodológicamente no corresponda. 
________________________________________
ÉPICA 3. Cálculo automático de indicadores
El documento muestra explícitamente las dimensiones de cumplimiento y la ponderación de salud. 
HU-08. Calcular cumplimiento de tiempo
Como PMO
Quiero que el sistema calcule el cumplimiento de tiempo
Para medir el desempeño temporal del portafolio y de cada proyecto.
Criterios de aceptación
•	Debe usar una fórmula parametrizable. 
•	Debe permitir cálculo a nivel proyecto y portafolio. 
•	Debe mostrar el porcentaje final redondeado según regla definida. 
________________________________________
HU-09. Calcular cumplimiento de costo
Como PMO
Quiero que el sistema calcule el cumplimiento de costo
Para reflejar la ejecución presupuestal frente al plan.
Criterios de aceptación
•	Debe usar presupuesto ejecutado vs presupuesto planeado. 
•	Debe soportar indicadores mayores al 100%. 
•	Debe consolidar el dato por portafolio. 
________________________________________
HU-10. Calcular cumplimiento de hitos
Como PMO
Quiero que el sistema calcule el cumplimiento de hitos
Para monitorear el avance de entregables de valor.
Criterios de aceptación
•	Debe soportar cálculo por ICHR o equivalente. 
•	Debe consolidar por proyecto y portafolio. 
•	Debe guardar trazabilidad de los hitos usados en el cálculo. 
________________________________________
HU-11. Calcular salud del proyecto y del portafolio
Como PMO corporativa
Quiero que el sistema calcule automáticamente el indicador de salud
Para tener una métrica integral y homogénea.
Criterios de aceptación
•	Debe aplicar la ponderación parametrizable. 
•	Debe iniciar con la configuración del documento: 40% tiempo, 30% costo, 30% hitos. 
•	Debe calcular salud a nivel proyecto y portafolio. 
•	Debe recalcular cuando cambie cualquier dato base. 
________________________________________
HU-12. Parametrizar reglas metodológicas
Como administrador funcional
Quiero modificar las fórmulas y ponderaciones
Para adaptar el motor a cambios metodológicos sin rediseñar la solución.
Criterios de aceptación
•	Debe permitir editar ponderaciones. 
•	Debe permitir definir umbrales de semáforo. 
•	Debe guardar historial de cambios metodológicos. 
________________________________________
ÉPICA 4. Generación del resumen ejecutivo con IA
El informe contiene apertura, resumen del presupuesto, cantidad de proyectos y foco presidencial. 
HU-13. Redactar introducción ejecutiva automática
Como jefe de PMO
Quiero que la IA redacte la introducción del informe
Para presentar el contexto general del mes sin hacerlo manualmente.
Criterios de aceptación
•	Debe incluir fecha y ciudad. 
•	Debe incluir cantidad de proyectos autorizados. 
•	Debe incluir presupuesto en caja y presupuesto total. 
•	Debe identificar el subconjunto de proyectos prioritarios monitoreados. 
________________________________________
HU-14. Generar análisis consolidado de portafolios
Como presidente o directivo
Quiero ver un análisis consolidado claro de los portafolios
Para entender rápidamente el comportamiento global del mes.
Criterios de aceptación
•	Debe resumir el desempeño de cada portafolio. 
•	Debe explicar las principales variaciones. 
•	Debe resaltar novedades de inclusión o cambio del portafolio. 
•	Debe mantener tono ejecutivo y no técnico. 
________________________________________
HU-15. Comparar el mes actual contra el mes anterior
Como director ejecutivo
Quiero que la IA destaque variaciones relevantes frente al mes previo
Para identificar mejoras o deterioros.
Criterios de aceptación
•	Debe comparar salud, tiempo, costo e hitos. 
•	Debe mencionar mejora, deterioro o estabilidad. 
•	Debe hacerlo solo cuando exista histórico confiable. 
________________________________________
ÉPICA 5. Identificación automática de mejores y peores desempeños
El informe identifica proyectos con mejor y menor desempeño por portafolio. 
HU-16. Identificar proyectos con mejor desempeño
Como PMO
Quiero que la IA identifique el proyecto sobresaliente por portafolio
Para destacarlo en el informe ejecutivo.
Criterios de aceptación
•	Debe seleccionar el proyecto con mayor salud. 
•	Debe soportar reglas de desempate. 
•	Debe generar una frase ejecutiva de reconocimiento. 
________________________________________
HU-17. Identificar proyectos con menor desempeño
Como PMO
Quiero que la IA detecte el proyecto más afectado por portafolio
Para visibilizarlo en el informe gerencial.
Criterios de aceptación
•	Debe seleccionar el proyecto con menor salud. 
•	Debe asociar causas principales desde la entrada del proyecto. 
•	Debe redactar el hallazgo en tono ejecutivo. 
________________________________________
ÉPICA 6. Gestión de riesgos, novedades y acciones correctivas
El documento trae un bloque robusto de riesgos, novedades y acciones. 
HU-18. Consolidar riesgos principales del portafolio
Como directivo
Quiero que la IA resuma los riesgos más relevantes del portafolio
Para concentrar la atención en los frentes críticos.
Criterios de aceptación
•	Debe identificar riesgos repetidos entre proyectos. 
•	Debe priorizar riesgos de mayor impacto ejecutivo. 
•	Debe diferenciar entre portafolio estratégico y portafolio empresas. 
________________________________________
HU-19. Generar narrativa de novedades del mes
Como analista PMO
Quiero que la IA redacte las novedades principales
Para comunicar logros, desviaciones y hechos relevantes del período.
Criterios de aceptación
•	Debe resumir novedades por portafolio. 
•	Debe incluir entregables de valor puestos en producción u operación. 
•	Debe evitar duplicidades entre secciones. 
________________________________________
HU-20. Generar acciones correctivas y recomendaciones
Como director de PMO
Quiero que el sistema consolide acciones correctivas por portafolio
Para acompañar las desviaciones con planes de respuesta.
Criterios de aceptación
•	Debe tomar acciones desde los proyectos fuente. 
•	Debe agrupar acciones similares. 
•	Debe redactarlas como acciones en curso o recomendaciones. 
________________________________________
HU-21. Detectar riesgos por dependencia de proveedores
Como PMO corporativa
Quiero que la IA identifique automáticamente menciones asociadas a proveedores, retrasos y baja calidad
Para visibilizar dependencias críticas y riesgos de tercerización.
Criterios de aceptación
•	Debe identificar menciones de proveedor. 
•	Debe diferenciar causa, efecto y acción. 
•	Debe permitir marcar riesgo recurrente por proveedor. 
________________________________________
ÉPICA 7. Generación del análisis detallado por portafolio
El informe dedica secciones específicas al portafolio estratégico y al de empresas, con sus métricas y novedades. 
HU-22. Generar ficha analítica del portafolio estratégico
Como usuario directivo
Quiero una sección completa del portafolio estratégico
Para revisar su comportamiento detallado en un solo bloque.
Criterios de aceptación
•	Debe incluir métricas de tiempo, costo, hitos y salud. 
•	Debe incluir gráfico de ejecución presupuestal. 
•	Debe incluir novedades de mayor incidencia. 
•	Debe incluir distribución por fases. 
________________________________________
HU-23. Generar ficha analítica del portafolio empresas
Como usuario directivo
Quiero una sección completa del portafolio empresas
Para revisar su estado detallado.
Criterios de aceptación
•	Debe replicar la misma lógica estructural del portafolio estratégico. 
•	Debe incluir novedades por proyecto. 
•	Debe mostrar proyectos por fase. 
•	Debe contemplar cambios de incorporación de proyectos. 
________________________________________
