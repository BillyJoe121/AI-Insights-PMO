import { Bell, HelpCircle, Search } from "lucide-react";
import { toast } from "sonner";
import { NotificationsPanel } from "./NotificationsPanel";
import { VIEW_LABELS, type View } from "./navigation";

export function TopBar({
  activeView,
  notificationsOpen,
  unreadCount,
  onOpenSearch,
  onToggleNotifications,
  onCloseNotifications,
}: {
  activeView: View;
  notificationsOpen: boolean;
  unreadCount: number;
  onOpenSearch: () => void;
  onToggleNotifications: () => void;
  onCloseNotifications: () => void;
}) {
  return (
    <header style={headerStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12, color: "#5C6F82" }}>PMO</span>
        <span style={{ fontSize: 12, color: "#E2E8F0" }}>{">"}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>{VIEW_LABELS[activeView]}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={onOpenSearch} style={searchButtonStyle}>
          <Search size={12} />
          Buscar...
          <kbd style={kbdStyle}>Ctrl K</kbd>
        </button>
        <div style={{ position: "relative" }}>
          <button onClick={onToggleNotifications} style={iconButtonStyle}>
            <Bell size={17} />
            {unreadCount > 0 && <span style={unreadDotStyle} />}
          </button>
          {notificationsOpen && <NotificationsPanel onClose={onCloseNotifications} />}
        </div>
        <button
          onClick={() => toast.info("Centro de Ayuda PMO - proximamente disponible")}
          style={iconButtonStyle}
        >
          <HelpCircle size={17} />
        </button>
      </div>
    </header>
  );
}

const headerStyle: React.CSSProperties = {
  background: "#fff",
  borderBottom: "1px solid #E2E8F0",
  padding: "0 24px",
  height: 52,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexShrink: 0,
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
};

const searchButtonStyle: React.CSSProperties = {
  background: "transparent",
  border: "1px solid #E2E8F0",
  borderRadius: 6,
  padding: "5px 12px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontSize: 12,
  color: "#5C6F82",
};

const kbdStyle: React.CSSProperties = {
  fontSize: 9,
  color: "#5C6F82",
  background: "#F4F6F8",
  border: "1px solid #E2E8F0",
  borderRadius: 3,
  padding: "1px 5px",
  marginLeft: 4,
};

const iconButtonStyle: React.CSSProperties = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "#5C6F82",
  position: "relative",
  padding: 5,
};

const unreadDotStyle: React.CSSProperties = {
  position: "absolute",
  top: 3,
  right: 3,
  width: 7,
  height: 7,
  borderRadius: "50%",
  background: "#E74C3C",
  border: "2px solid #fff",
};
