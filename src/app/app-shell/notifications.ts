import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

export const NOTIFICATIONS = [
  {
    id: 1,
    icon: AlertTriangle,
    color: "#E74C3C",
    bg: "#FDEDEC",
    title: "3 riesgos criticos sin accion",
    time: "Hace 2 h",
    read: false,
  },
  {
    id: 2,
    icon: Info,
    color: "#3498DB",
    bg: "#EBF5FB",
    title: "Anomalia detectada en P014",
    time: "Hace 4 h",
    read: false,
  },
  {
    id: 3,
    icon: CheckCircle2,
    color: "#008A4E",
    bg: "#E8F5EE",
    title: "Informe Mayo 2025 publicado",
    time: "Ayer 14:20",
    read: true,
  },
];
