import {
  LayoutDashboard,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
  HeartPulse,
} from "lucide-react";

export type Page =
  | "dashboard"
  | "patients"
  | "sessions"
  | "risk"
  | "analytics"
  | "settings";

type SidebarProps = {
  activePage: Page;
  setActivePage: (page: Page) => void;
};

export default function Sidebar({
  activePage,
  setActivePage,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">✺</div>

        <div>
          <h2>Theris</h2>
          <p>Clinical AI</p>
        </div>
      </div>

      <nav className="nav">

        <a
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </a>

        <a
          className={activePage === "patients" ? "active" : ""}
          onClick={() => setActivePage("patients")}
        >
          <Users size={18} />
          <span>Patients</span>
        </a>

        <a
          className={activePage === "sessions" ? "active" : ""}
          onClick={() => setActivePage("sessions")}
        >
          <CalendarDays size={18} />
          <span>Sessions</span>
        </a>

        <a
          className={activePage === "risk" ? "active" : ""}
          onClick={() => setActivePage("risk")}
        >
          <HeartPulse size={18} />
          <span>Risk Monitor</span>
        </a>

        <a
          className={activePage === "analytics" ? "active" : ""}
          onClick={() => setActivePage("analytics")}
        >
          <BarChart3 size={18} />
          <span>Analytics</span>
        </a>

        <a
          className={activePage === "settings" ? "active" : ""}
          onClick={() => setActivePage("settings")}
        >
          <Settings size={18} />
          <span>Settings</span>
        </a>

      </nav>
    </aside>
  );
}