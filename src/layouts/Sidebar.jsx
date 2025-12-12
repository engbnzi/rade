import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  TableCellsIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  HeartIcon,
  BoltIcon,
  ExclamationTriangleIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";

function Sidebar() {
  return (
    <aside
      className="
        w-64 h-screen px-6 py-6 flex flex-col
        bg-[#0a1120]/90
        backdrop-blur-xl
        shadow-[0_0_25px_rgba(255,255,255,0.05)]
        border-r border-white/10
      "
    >
      {/* LOGO SECTION */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-wide text-cyan-400">
          RAD’E
        </h1>

        <p className="text-xs mt-1 text-gray-400 leading-tight">
          Real-time Autonomous Defense &
          <br />
          Early-Detection
        </p>

        <div className="mt-3 w-20 h-[2px] bg-white/40 rounded-full"></div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex flex-col gap-3 text-gray-300 text-sm font-medium">

        {/* MAIN */}
        <NavItem to="/realtime" icon={<HomeIcon className="w-5 h-5" />}>
          Real-Time Monitoring
        </NavItem>

        <NavItem
          to="/evidence"
          icon={<TableCellsIcon className="w-5 h-5" />}
        >
          Evidence Store
        </NavItem>

        <NavItem
          to="/threat-brain"
          icon={<CpuChipIcon className="w-5 h-5" />}
        >
          Threat Brain
        </NavItem>

        <NavItem
          to="/autoencoder"
          icon={<ShieldCheckIcon className="w-5 h-5" />}
        >
          AutoEncoder
        </NavItem>

        <NavItem to="/soar" icon={<Cog6ToothIcon className="w-5 h-5" />}>
          SOAR Center
        </NavItem>

        <NavItem
          to="/system-health"
          icon={<HeartIcon className="w-5 h-5" />}
        >
          System Health
        </NavItem>

        {/* === Security Dashboards Section === */}
        <div className="mt-4 text-[10px] uppercase tracking-wide text-gray-500">
          Security Dashboards
        </div>

        <NavItem
          to="/threat-activity"
          icon={<BoltIcon className="w-5 h-5" />}
        >
          Threat Activity
        </NavItem>

        <NavItem
          to="/notable-events"
          icon={<ExclamationTriangleIcon className="w-5 h-5" />}
        >
          Notable Events
        </NavItem>

        <NavItem
          to="/incident-review"
          icon={<ClipboardDocumentListIcon className="w-5 h-5" />}
        >
          Incident Review
        </NavItem>

        {/* === MITRE ATT&CK Section === */}
        <div className="mt-4 text-[10px] uppercase tracking-wide text-gray-500">
          Threat Intelligence
        </div>

        <NavItem
          to="/mitre"
          icon={<ShieldCheckIcon className="w-5 h-5" />}
        >
          MITRE ATT&CK
        </NavItem>

      </nav>
    </aside>
  );
}

function NavItem({ to, icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        flex items-center gap-3 px-3 py-2 rounded-lg transition-all
        ${
          isActive
            ? `
              bg-white/10 
              border border-white/25 
              text-cyan-300 
              shadow-inner shadow-white/10
            `
            : `
              hover:bg-white/5 
              hover:text-cyan-300
            `
        }
      `
      }
    >
      {icon}
      <span>{children}</span>
    </NavLink>
  );
}

export default Sidebar;
