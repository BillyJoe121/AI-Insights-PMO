export const SETTINGS_SECTIONS = [
  {
    title: "Metodologia de Salud (HU-12)",
    items: [
      { label: "Ponderacion Tiempo", value: "40%", editable: true },
      { label: "Ponderacion Costo", value: "30%", editable: true },
      { label: "Ponderacion Hitos (ICHR)", value: "30%", editable: true },
    ],
  },
  {
    title: "Umbrales de Semaforo",
    items: [
      { label: "Verde", value: ">= 85%", editable: true },
      { label: "Amarillo", value: "70% - 84%", editable: true },
      { label: "Rojo", value: "< 70%", editable: true },
    ],
  },
  {
    title: "Tono y Estilo Narrativo (HU-46)",
    items: [
      { label: "Tono por defecto", value: "Ejecutivo", editable: true },
      { label: "Audiencia por defecto", value: "Presidencia", editable: true },
      { label: "Idioma", value: "Espanol Colombiano", editable: false },
    ],
  },
  {
    title: "Control de Acceso (HU-51)",
    items: [
      { label: "Jefe PMO", value: "Cargar - Editar - Aprobar - Publicar" },
      { label: "Analista PMO", value: "Cargar - Editar" },
      { label: "Directivos", value: "Solo lectura" },
    ],
  },
  {
    title: "Configuracion del Informe (HU-47)",
    items: [
      { label: "Ciudad sede", value: "Bogota D.C.", editable: true },
      { label: "Entidad", value: "Coomeva", editable: true },
      { label: "Area responsable", value: "PMO Corporativa", editable: true },
      { label: "Max. alertas ejecutivas", value: "4", editable: true },
    ],
  },
  {
    title: "Parametros IA (HU-54, HU-55)",
    items: [
      { label: "Modo anti-alucinacion", value: "Activo - solo datos fuente" },
      { label: "Validacion de coherencia", value: "Automatica por seccion" },
      { label: "Aprendizaje de observaciones", value: "Activado (HU-55)" },
      { label: "Version del motor", value: "PMO-NLG v2.1" },
    ],
  },
];
