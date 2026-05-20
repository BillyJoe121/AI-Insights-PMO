import { useState } from "react";
import { EditableValue } from "./EditableValue";
import { SETTINGS_SECTIONS } from "./settingsConfig";

export function SettingsView() {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const initialValues: Record<string, string> = {};
    SETTINGS_SECTIONS.forEach((section) => {
      section.items.forEach((item) => {
        initialValues[`${section.title}::${item.label}`] = item.value;
      });
    });
    return initialValues;
  });

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={titleStyle}>Configuracion del Sistema PMO</h1>
      <p style={introStyle}>
        Parametros metodologicos, usuarios y plantillas del sistema - HU-12, HU-46, HU-47, HU-51
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {SETTINGS_SECTIONS.map((section) => (
          <div key={section.title} style={cardStyle}>
            <h3 style={sectionTitleStyle}>{section.title}</h3>
            {section.items.map((item) => {
              const key = `${section.title}::${item.label}`;
              return (
                <div key={item.label} style={rowStyle}>
                  <span style={{ fontSize: 12, color: "#5C6F82" }}>{item.label}</span>
                  {item.editable ? (
                    <EditableValue
                      value={values[key]}
                      onSave={(value) => setValues((prev) => ({ ...prev, [key]: value }))}
                    />
                  ) : (
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{values[key]}</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const titleStyle: React.CSSProperties = {
  fontFamily: "Montserrat, sans-serif",
  fontWeight: 700,
  fontSize: 22,
  color: "#2C3E50",
  marginBottom: 8,
};

const introStyle: React.CSSProperties = {
  fontSize: 13,
  color: "#5C6F82",
  margin: "0 0 24px",
};

const cardStyle: React.CSSProperties = {
  background: "#fff",
  borderRadius: 12,
  padding: 24,
  border: "1px solid #E2E8F0",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "Montserrat, sans-serif",
  fontWeight: 700,
  fontSize: 13,
  color: "#2C3E50",
  margin: "0 0 14px",
  display: "flex",
  alignItems: "center",
  gap: 8,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
  padding: "9px 0",
  borderBottom: "1px solid #F4F6F8",
};
