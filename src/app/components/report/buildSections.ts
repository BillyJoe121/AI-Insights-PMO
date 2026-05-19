import { projects, calcPortfolioSummary, formatCurrency } from "../../data/mockData";
import type { ReportSection, ToneOption, AudienceOption } from "./types";

export function buildSections(tone: ToneOption, _audience: AudienceOption): ReportSection[] {
  const estrategico = calcPortfolioSummary("Estratégico");
  const empresas = calcPortfolioSummary("Empresas");
  const allPublished = projects.filter((p) => p.published && p.health !== null);
  const avgHealth = Math.round(allPublished.reduce((s, p) => s + p.health!, 0) / allPublished.length);
  const totalBudget = projects.reduce((s, p) => s + p.budgetPlanned, 0);
  const bestProject = allPublished.reduce((a, b) => (a.health! > b.health! ? a : b));
  const worstProject = allPublished.reduce((a, b) => (a.health! < b.health! ? a : b));
  const criticals = allPublished.filter((p) => p.healthStatus === "rojo");

  const toneAdj =
    tone === "ejecutivo" ? "En síntesis gerencial," :
    tone === "tecnico" ? "Desde la perspectiva metodológica," :
    "En términos ejecutivos y técnicos,";

  return [
    {
      id: "intro",
      label: "1. Introducción Ejecutiva",
      enabled: true, required: true,
      content: `Bogotá D.C., 17 de mayo de 2025\n\nLa Oficina de Gestión de Proyectos (PMO) presenta el informe de seguimiento mensual correspondiente al período de mayo de 2025. El portafolio corporativo cuenta con ${projects.length} proyectos autorizados, de los cuales ${projects.filter(p => p.published).length} se encuentran publicados y en gestión activa, con un presupuesto en caja de ${formatCurrency(totalBudget)}.\n\n${toneAdj} el portafolio presenta un índice de salud global del ${avgHealth}%, dentro de los parámetros de control institucional.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "Datos base: proyectos.length, published.length, budgetPlanned sum · Mayo 2025",
      coherenceOk: true,
    },
    {
      id: "portfolio-analysis",
      label: "2. Análisis Consolidado de Portafolios",
      enabled: true, required: true,
      content: `El Portafolio Estratégico registra un índice de salud del ${estrategico.avgHealth}% (Tiempo: ${estrategico.avgTimeCompliance}% · Costo: ${estrategico.avgCostCompliance}% · Hitos: ${estrategico.avgMilestonesCompliance}%), evidenciando un comportamiento favorable sostenido durante el período.\n\nEl Portafolio Empresas registra un índice de ${empresas.avgHealth}% (Tiempo: ${empresas.avgTimeCompliance}% · Costo: ${empresas.avgCostCompliance}% · Hitos: ${empresas.avgMilestonesCompliance}%), con afectación proveniente principalmente del proyecto de Modernización de Seguros Digitales.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "calcPortfolioSummary('Estratégico') · calcPortfolioSummary('Empresas') · Mayo 2025",
      coherenceOk: true,
    },
    {
      id: "comparison",
      label: "3. Variación vs Mes Anterior",
      enabled: true, required: false,
      content: `El portafolio estratégico mejora 2 puntos porcentuales respecto a abril 2025 (${estrategico.avgHealth}% vs 88%), impulsado por el avance en Transformación Digital Core Bancario y Renovación de Infraestructura Cloud. El portafolio empresas retrocede 3 puntos (${empresas.avgHealth}% vs 76%), explicado por la situación crítica en Modernización de Seguros Digitales.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "monthlyHistory[5] vs monthlyHistory[4] · Histórico Mayo vs Abril 2025",
      coherenceOk: true,
    },
    {
      id: "best-worst",
      label: "4. Mejores y Menores Desempeños",
      enabled: true, required: true,
      content: `MEJOR DESEMPEÑO: ${bestProject.name} (${bestProject.portfolio}) — índice de salud ${bestProject.health}%. El proyecto se destaca por completar 47 procesos automatizados generando un ahorro de 12.000 horas/hombre al mes, con indicadores de tiempo, costo e hitos en rango verde.\n\nMENOR DESEMPEÑO: ${worstProject.name} (${worstProject.portfolio}) — índice de salud ${worstProject.health}%. Crisis financiera del proveedor tecnológico ha generado retraso acumulado de 12 semanas y riesgo de continuidad del proyecto.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: `best: ${bestProject.id} (health=${bestProject.health}) · worst: ${worstProject.id} (health=${worstProject.health})`,
      coherenceOk: true,
    },
    {
      id: "risks",
      label: "5. Riesgos y Novedades Principales",
      enabled: true, required: true,
      content: `RIESGOS CRÍTICOS:\n${criticals.map(p => `• ${p.name}: ${p.risks[0]}`).join("\n")}\n\nNOVEDADES RELEVANTES:\n• Plataforma de Pagos Digitales: certificación PCI DSS con observaciones del auditor externo, go-live en riesgo.\n• Portal Empresas B2B: sobrecosto del 10% por requerimientos adicionales no contemplados en alcance inicial.\n• Automatización RPA: 47 procesos automatizados, proyecto en fase de cierre exitoso.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "projects[healthStatus=rojo] · projects[novedad] · Análisis cruzado Mayo 2025",
      coherenceOk: null,
      coherenceNote: "Verificar que los porcentajes mencionados en el texto coincidan con los datos tabulados",
    },
    {
      id: "actions",
      label: "6. Acciones Correctivas",
      enabled: true, required: false,
      content: `Las siguientes acciones correctivas están en curso:\n\n1. Plataforma de Pagos Digitales: Contratación de firma consultora PCI DSS. Mesa con SFC programada para el 25 de mayo.\n2. Portal Empresas B2B: Comité de cambios convocado para aprobación de adición presupuestal. Mesa técnica con DIAN activa.\n3. Modernización Seguros Digitales: Evaluación urgente de proveedor alternativo. Reunión de directivos con proveedor convocada. Contrato escrow activado.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "projects[actions] · Filtrado por healthStatus ≠ verde · Mayo 2025",
      coherenceOk: true,
    },
    {
      id: "portfolio-estrategico",
      label: "7. Análisis Portafolio Estratégico",
      enabled: true, required: true,
      content: `El Portafolio Estratégico cuenta con ${estrategico.totalProjects} proyectos, ${estrategico.publishedProjects} publicados. Salud: ${estrategico.avgHealth}%.\n\nDistribución por fase: Inicio: ${estrategico.phases["Inicio"]} | Planeación: ${estrategico.phases["Planeación"]} | Ejecución: ${estrategico.phases["Ejecución"]} | Cierre: ${estrategico.phases["Cierre"]}.\n\nLos proyectos de Transformación Digital Core Bancario e Implementación CRM Salesforce registran desempeño favorable, con cumplimiento de hitos del 85% y 94% respectivamente. La Plataforma de Pagos Digitales requiere atención por el retraso en certificación PCI DSS.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "calcPortfolioSummary('Estratégico') · projects[portfolio=Estratégico]",
      coherenceOk: true,
    },
    {
      id: "portfolio-empresas",
      label: "8. Análisis Portafolio Empresas",
      enabled: true, required: true,
      content: `El Portafolio Empresas cuenta con ${empresas.totalProjects} proyectos, ${empresas.publishedProjects} publicados. Salud: ${empresas.avgHealth}%.\n\nDistribución por fase: Inicio: ${empresas.phases["Inicio"]} | Planeación: ${empresas.phases["Planeación"]} | Ejecución: ${empresas.phases["Ejecución"]} | Cierre: ${empresas.phases["Cierre"]}.\n\nLa incorporación del proyecto App Móvil Empresas Coomeva es la novedad más relevante. El proyecto de Modernización de Seguros Digitales se encuentra en estado crítico (61%) y requiere decisión ejecutiva inmediata.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "calcPortfolioSummary('Empresas') · projects[portfolio=Empresas]",
      coherenceOk: true,
    },
    {
      id: "annexes",
      label: "9. Anexos Técnicos",
      enabled: false, required: false,
      content: `ANEXO A — Tabla de Indicadores Detallados\nPor proyecto: ID, Fase, Salud, Tiempo, Costo, Hitos, Presupuesto Planeado, Ejecutado.\n\nANEXO B — Actividades y Logros del Período\nListado de hitos completados, despliegues en producción y entregables validados durante mayo 2025.\n\nANEXO C — Registro de Riesgos Activos\nMatriz de riesgos por proyecto con probabilidad, impacto y acciones de mitigación.`,
      editedContent: "", source: "base", approved: false,
      dataSource: "Datos estructurados PMO · Exportación directa desde módulos del sistema",
      coherenceOk: true,
    },
    {
      id: "conclusion",
      label: "10. Conclusión Ejecutiva",
      enabled: true, required: true,
      content: `El portafolio corporativo de Coomeva mantiene un desempeño controlado con un índice de salud global del ${avgHealth}% para mayo de 2025. El Portafolio Estratégico consolida su tendencia positiva, alcanzando ${estrategico.avgHealth}% de salud, mientras el Portafolio Empresas requiere gestión activa en dos proyectos con desviaciones.\n\nLa PMO destaca el cierre exitoso del proyecto de Automatización RPA como un hito relevante de valor corporativo, y alerta sobre la necesidad de una decisión ejecutiva urgente respecto al proveedor de Modernización de Seguros Digitales.\n\nSe recomienda convocar Comité Extraordinario de Portafolio durante la primera semana de junio para revisar proyectos críticos y validar planes de contingencia.`,
      editedContent: "", source: "ai", approved: false,
      dataSource: "avgHealth calculado · best/worst project · criticals[].length · Síntesis Mayo 2025",
      coherenceOk: true,
    },
  ];
}
