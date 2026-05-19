export const GLOSSARY: Record<string, string> = {
  API: "Interfaz de Programación de Aplicaciones — mecanismo de comunicación entre sistemas de software.",
  RFP: "Request for Proposal — proceso formal de solicitud de propuestas a proveedores.",
  RFI: "Request for Information — solicitud de información exploratoria a proveedores.",
  UAT: "User Acceptance Testing — pruebas de aceptación realizadas por usuarios finales.",
  QA: "Quality Assurance — proceso sistemático de aseguramiento de la calidad.",
  ETL: "Extract, Transform, Load — proceso de extracción, transformación y carga de datos.",
  SARLAFT: "Sistema de Administración del Riesgo de Lavado de Activos y Financiación del Terrorismo.",
  PCI: "Payment Card Industry — estándar de seguridad para el manejo de datos de tarjetas de pago.",
  "PCI DSS": "Payment Card Industry Data Security Standard — estándar de seguridad de datos de la industria de tarjetas.",
  SFC: "Superintendencia Financiera de Colombia — entidad regulatoria del sector financiero colombiano.",
  ICHR: "Índice de Cumplimiento de Hitos Relevantes — métrica de seguimiento de hitos clave del proyecto.",
  AWS: "Amazon Web Services — plataforma de servicios en la nube de Amazon.",
  CRM: "Customer Relationship Management — gestión de relaciones con clientes.",
  BPO: "Business Process Outsourcing — tercerización de procesos de negocio.",
  MVP: "Minimum Viable Product — versión mínima funcional de un producto.",
  PSE: "Pagos Seguros en Línea — plataforma de pagos digitales de Colombia.",
  RPA: "Robotic Process Automation — automatización de procesos mediante robots de software.",
  PMO: "Project Management Office — Oficina de Gestión de Proyectos.",
  DIAN: "Dirección de Impuestos y Aduanas Nacionales de Colombia.",
  TCS: "Tata Consultancy Services — empresa proveedora de servicios tecnológicos.",
};

export function detectGlossaryTerms(text: string): Array<{ term: string; definition: string }> {
  const found: Array<{ term: string; definition: string }> = [];
  const seen = new Set<string>();
  for (const [term, definition] of Object.entries(GLOSSARY)) {
    if (text.includes(term) && !seen.has(term)) {
      found.push({ term, definition });
      seen.add(term);
    }
  }
  return found;
}

export function highlightGlossary(text: string): string {
  let result = text;
  for (const term of Object.keys(GLOSSARY)) {
    result = result.replace(new RegExp(`\\b${term}\\b`, "g"), `**${term}**`);
  }
  return result;
}
