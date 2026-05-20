import { useState } from "react";
import { Toaster } from "sonner";
import { SearchModal } from "./app-shell/SearchModal";
import { TopBar } from "./app-shell/TopBar";
import { ViewRenderer } from "./app-shell/ViewRenderer";
import { NOTIFICATIONS } from "./app-shell/notifications";
import type { View } from "./app-shell/navigation";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const unreadCount = NOTIFICATIONS.filter((notification) => !notification.read).length;

  return (
    <div style={appShellStyle}>
      <Toaster position="bottom-right" richColors />
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      {notificationsOpen && <div style={clickAwayStyle} onClick={() => setNotificationsOpen(false)} />}

      <div style={contentShellStyle}>
        <TopBar
          activeView={activeView}
          notificationsOpen={notificationsOpen}
          unreadCount={unreadCount}
          onOpenSearch={() => setSearchOpen(true)}
          onToggleNotifications={() => setNotificationsOpen((open) => !open)}
          onCloseNotifications={() => setNotificationsOpen(false)}
        />
        <main style={{ flex: 1, overflowY: "auto" }}>
          <ViewRenderer activeView={activeView} onNavigate={setActiveView} />
        </main>
      </div>

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} onNavigate={setActiveView} />}
    </div>
  );
}

const appShellStyle: React.CSSProperties = {
  display: "flex",
  height: "100vh",
  width: "100vw",
  overflow: "hidden",
  background: "#F4F6F8",
  fontFamily: "Inter, system-ui, sans-serif",
};

const clickAwayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 400,
};

const contentShellStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};
