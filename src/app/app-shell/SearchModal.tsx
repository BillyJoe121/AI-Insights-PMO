import { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { SEARCH_ITEMS, type View } from "./navigation";

export function SearchModal({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: (view: View) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const needle = query.toLowerCase();
  const filtered = query.trim()
    ? SEARCH_ITEMS.filter((item) => item.label.toLowerCase().includes(needle) || item.sub.toLowerCase().includes(needle))
    : SEARCH_ITEMS;

  return (
    <div style={overlayStyle} onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div style={modalStyle}>
        <div style={searchHeaderStyle}>
          <Search size={16} color="#5C6F82" />
          <input
            ref={inputRef}
            autoFocus
            placeholder="Buscar seccion, proyecto o indicador..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            style={inputStyle}
          />
          {query && (
            <button onClick={() => setQuery("")} style={iconButtonStyle}>
              <X size={14} />
            </button>
          )}
          <kbd style={kbdStyle}>Esc</kbd>
        </div>
        <div style={{ maxHeight: 340, overflowY: "auto" }}>
          {filtered.length === 0 ? (
            <div style={emptyStyle}>Sin resultados para "{query}"</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.view}
                onClick={() => {
                  onNavigate(item.view);
                  onClose();
                }}
                style={resultStyle}
                onMouseEnter={(event) => { event.currentTarget.style.background = "#F4F6F8"; }}
                onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{item.label}</span>
                <span style={{ fontSize: 11, color: "#5C6F82" }}>{item.sub}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  paddingTop: 80,
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  background: "#fff",
  borderRadius: 14,
  width: 540,
  boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  overflow: "hidden",
};

const searchHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "14px 18px",
  borderBottom: "1px solid #E2E8F0",
};

const inputStyle: React.CSSProperties = {
  flex: 1,
  border: "none",
  outline: "none",
  fontSize: 14,
  color: "#2C3E50",
};

const iconButtonStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "#5C6F82",
};

const kbdStyle: React.CSSProperties = {
  fontSize: 10,
  color: "#5C6F82",
  background: "#F4F6F8",
  border: "1px solid #E2E8F0",
  borderRadius: 4,
  padding: "2px 6px",
};

const emptyStyle: React.CSSProperties = {
  padding: 24,
  textAlign: "center",
  fontSize: 13,
  color: "#5C6F82",
};

const resultStyle: React.CSSProperties = {
  width: "100%",
  textAlign: "left",
  padding: "12px 18px",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  borderBottom: "1px solid #F4F6F8",
  display: "flex",
  flexDirection: "column",
  gap: 2,
};
