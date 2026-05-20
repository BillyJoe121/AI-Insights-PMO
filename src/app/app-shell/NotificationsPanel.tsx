import { useState } from "react";
import { X } from "lucide-react";
import { NOTIFICATIONS } from "./notifications";

export function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState(NOTIFICATIONS);
  const unread = items.filter((notification) => !notification.read).length;

  return (
    <div style={panelStyle}>
      <div style={headerStyle}>
        <span style={{ fontWeight: 700, fontSize: 13, color: "#2C3E50" }}>
          Notificaciones
          {unread > 0 && <span style={badgeStyle}>{unread}</span>}
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          {unread > 0 && (
            <button
              onClick={() => setItems((prev) => prev.map((notification) => ({ ...notification, read: true })))}
              style={markAllStyle}
            >
              Marcar todas leidas
            </button>
          )}
          <button onClick={onClose} style={closeButtonStyle}>
            <X size={14} />
          </button>
        </div>
      </div>
      {items.map((notification) => {
        const Icon = notification.icon;
        return (
          <div key={notification.id} style={{ ...itemStyle, background: notification.read ? "#fff" : "#FAFFFE" }}>
            <div style={{ ...iconWrapStyle, background: notification.bg }}>
              <Icon size={15} color={notification.color} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: notification.read ? 400 : 600, color: "#2C3E50" }}>
                {notification.title}
              </div>
              <div style={{ fontSize: 11, color: "#5C6F82", marginTop: 2 }}>{notification.time}</div>
            </div>
            {!notification.read && <div style={unreadDotStyle} />}
          </div>
        );
      })}
      {items.length === 0 && <div style={emptyStyle}>Sin notificaciones pendientes</div>}
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  position: "fixed",
  top: 52,
  right: 16,
  width: 340,
  background: "#fff",
  borderRadius: 12,
  border: "1px solid #E2E8F0",
  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
  zIndex: 500,
  overflow: "hidden",
};

const headerStyle: React.CSSProperties = {
  padding: "14px 18px",
  borderBottom: "1px solid #E2E8F0",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const badgeStyle: React.CSSProperties = {
  marginLeft: 6,
  background: "#E74C3C",
  color: "#fff",
  borderRadius: "50%",
  padding: "1px 6px",
  fontSize: 10,
};

const markAllStyle: React.CSSProperties = {
  fontSize: 11,
  color: "#008A4E",
  background: "none",
  border: "none",
  cursor: "pointer",
};

const closeButtonStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "#5C6F82",
};

const itemStyle: React.CSSProperties = {
  padding: "12px 18px",
  borderBottom: "1px solid #F4F6F8",
  display: "flex",
  gap: 12,
  alignItems: "flex-start",
};

const iconWrapStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const unreadDotStyle: React.CSSProperties = {
  width: 7,
  height: 7,
  borderRadius: "50%",
  background: "#008A4E",
  marginTop: 4,
  flexShrink: 0,
};

const emptyStyle: React.CSSProperties = {
  padding: 24,
  textAlign: "center",
  fontSize: 13,
  color: "#5C6F82",
};
