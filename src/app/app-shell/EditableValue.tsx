import { useState } from "react";
import { toast } from "sonner";

export function EditableValue({ value, onSave }: { value: string; onSave: (value: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (editing) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <input
          autoFocus
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              onSave(draft);
              setEditing(false);
            }
            if (event.key === "Escape") {
              setDraft(value);
              setEditing(false);
            }
          }}
          style={inputStyle}
        />
        <button
          onClick={() => {
            onSave(draft);
            setEditing(false);
            toast.success("Parametro guardado");
          }}
          style={saveButtonStyle}
        >
          Guardar
        </button>
        <button
          onClick={() => {
            setDraft(value);
            setEditing(false);
          }}
          style={cancelButtonStyle}
        >
          Cancelar
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>{draft}</span>
      <button onClick={() => setEditing(true)} style={editButtonStyle}>Editar</button>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  fontSize: 12,
  border: "1px solid #008A4E",
  borderRadius: 4,
  padding: "2px 7px",
  width: 120,
};

const saveButtonStyle: React.CSSProperties = {
  fontSize: 10,
  color: "#fff",
  background: "#008A4E",
  border: "none",
  borderRadius: 4,
  padding: "2px 8px",
  cursor: "pointer",
};

const cancelButtonStyle: React.CSSProperties = {
  fontSize: 10,
  color: "#5C6F82",
  background: "#F4F6F8",
  border: "1px solid #E2E8F0",
  borderRadius: 4,
  padding: "2px 8px",
  cursor: "pointer",
};

const editButtonStyle: React.CSSProperties = {
  fontSize: 10,
  color: "#008A4E",
  background: "#E8F5EE",
  border: "1px solid #008A4E30",
  borderRadius: 4,
  padding: "1px 7px",
  cursor: "pointer",
};
