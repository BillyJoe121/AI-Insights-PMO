import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NAV_GROUPS, type View } from "../app-shell/navigation";
import { Badge } from "./ui/badge";

export type { View };

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

export function Sidebar({ activeView, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={sidebarStyle(collapsed)}>
      <SidebarBrand collapsed={collapsed} />
      {!collapsed && <SidebarPeriod />}
      <SidebarNavigation collapsed={collapsed} activeView={activeView} onNavigate={onNavigate} />
      <CollapseButton collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      {!collapsed && <SidebarUser />}
    </aside>
  );
}

function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <div style={{ ...brandStyle, padding: collapsed ? "16px 12px" : "16px 20px" }}>
      <div style={logoStyle}>
        <span style={{ color: "#fff", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14 }}>C</span>
      </div>
      {!collapsed && (
        <div>
          <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 13, color: "#008A4E", lineHeight: 1.2 }}>
            COOMEVA
          </div>
          <div style={{ fontSize: 10, color: "#5C6F82", fontWeight: 500 }}>PMO Corporativa</div>
        </div>
      )}
    </div>
  );
}

function SidebarPeriod() {
  return (
    <div style={{ padding: "10px 20px 8px", borderBottom: "1px solid #E2E8F0" }}>
      <div style={{ fontSize: 10, color: "#5C6F82", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>
        Periodo
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#2C3E50" }}>Mayo 2025</div>
    </div>
  );
}

function SidebarNavigation({
  collapsed,
  activeView,
  onNavigate,
}: {
  collapsed: boolean;
  activeView: View;
  onNavigate: (view: View) => void;
}) {
  return (
    <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
      {NAV_GROUPS.map((group) => (
        <div key={group.label}>
          {!collapsed && <GroupLabel label={group.label} />}
          {group.items.map((item) => (
            <NavigationItem
              key={item.id}
              item={item}
              collapsed={collapsed}
              active={activeView === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
          {!collapsed && <div style={{ height: 6 }} />}
        </div>
      ))}
    </nav>
  );
}

function GroupLabel({ label }: { label: string }) {
  return (
    <div style={{
      padding: "8px 20px 4px",
      fontSize: 10,
      fontWeight: 700,
      color: "#5C6F82",
      textTransform: "uppercase",
      letterSpacing: "0.07em",
    }}>
      {label}
    </div>
  );
}

function NavigationItem({
  item,
  collapsed,
  active,
  onClick,
}: {
  item: (typeof NAV_GROUPS)[number]["items"][number];
  collapsed: boolean;
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;
  const badge = "badge" in item ? item.badge : undefined;

  return (
    <button
      onClick={onClick}
      title={collapsed ? item.label : undefined}
      style={navButtonStyle(collapsed, active)}
      onMouseEnter={(event) => { if (!active) event.currentTarget.style.background = "#F4F6F8"; }}
      onMouseLeave={(event) => { if (!active) event.currentTarget.style.background = "transparent"; }}
    >
      <Icon size={16} style={{ flexShrink: 0 }} />
      {!collapsed && (
        <span style={{ fontSize: 12, fontWeight: active ? 600 : 400, flex: 1, whiteSpace: "nowrap" }}>
          {item.label}
        </span>
      )}
      {!collapsed && badge && <RiskBadge count={badge} />}
    </button>
  );
}

function RiskBadge({ count }: { count: string }) {
  return (
    <Badge
      title={`${count} riesgos sin revisar este periodo`}
      style={{
        background: "#E74C3C",
        color: "#fff",
        fontSize: 9,
        padding: "1px 6px",
        borderRadius: 10,
        cursor: "help",
      }}
    >
      {count}
    </Badge>
  );
}

function CollapseButton({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} style={collapseButtonStyle}>
      {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
    </button>
  );
}

function SidebarUser() {
  return (
    <div style={userStyle}>
      <div style={avatarStyle}>JD</div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#2C3E50" }}>Jefe de PMO</div>
        <div style={{ fontSize: 10, color: "#5C6F82" }}>pmo@coomeva.com.co</div>
      </div>
    </div>
  );
}

function sidebarStyle(collapsed: boolean): React.CSSProperties {
  return {
    width: collapsed ? 64 : 240,
    minWidth: collapsed ? 64 : 240,
    background: "#ffffff",
    borderRight: "1px solid #E2E8F0",
    display: "flex",
    flexDirection: "column",
    transition: "width 0.2s ease",
    boxShadow: "2px 0 8px rgba(0,0,0,0.04)",
    position: "relative",
    zIndex: 10,
  };
}

const brandStyle: React.CSSProperties = {
  borderBottom: "1px solid #E2E8F0",
  display: "flex",
  alignItems: "center",
  gap: 10,
  minHeight: 64,
};

const logoStyle: React.CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: 8,
  background: "linear-gradient(135deg, #008A4E 0%, #81BD01 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

function navButtonStyle(collapsed: boolean, active: boolean): React.CSSProperties {
  return {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: collapsed ? "9px 16px" : "9px 20px",
    border: "none",
    background: active ? "#E8F5EE" : "transparent",
    borderLeft: active ? "3px solid #008A4E" : "3px solid transparent",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.12s",
    color: active ? "#008A4E" : "#5C6F82",
    marginBottom: 1,
  };
}

const collapseButtonStyle: React.CSSProperties = {
  position: "absolute",
  right: -12,
  top: "50%",
  transform: "translateY(-50%)",
  width: 24,
  height: 24,
  borderRadius: "50%",
  background: "#008A4E",
  border: "2px solid #fff",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
  zIndex: 20,
};

const userStyle: React.CSSProperties = {
  padding: "10px 20px",
  borderTop: "1px solid #E2E8F0",
  display: "flex",
  alignItems: "center",
  gap: 10,
};

const avatarStyle: React.CSSProperties = {
  width: 30,
  height: 30,
  borderRadius: "50%",
  background: "#E8F5EE",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 11,
  fontWeight: 700,
  color: "#008A4E",
  flexShrink: 0,
};
