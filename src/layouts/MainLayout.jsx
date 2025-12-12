import { Link, useLocation } from "react-router-dom";

export default function MainLayout({ children }) {
  const location = useLocation();

  const navItem = (to, label) => (
    <Link
      to={to}
      className={
        "block px-4 py-2 rounded-lg text-sm font-medium transition " +
        (location.pathname === to
          ? "bg-cyan-700 text-white"
          : "text-gray-300 hover:bg-gray-700/50")
      }
    >
      {label}
    </Link>
  );

  return (
    <div className="flex h-screen bg-[#0f172a] text-gray-200">
      {/* SIDEBAR */}
      <aside className="w-60 bg-[#1e293b] border-r border-slate-700 p-4 flex flex-col">
        <h1 className="text-xl font-bold mb-4 text-cyan-300">RADE SOC</h1>

        {/* MAIN NAVIGATION */}
        <nav className="space-y-2 flex-1 overflow-auto">

          {/* Real-Time */}
          {navItem("/", "Real-Time")}

          {/* Threat Intel */}
          <p className="text-xs text-gray-400 mt-4 mb-1 uppercase tracking-wider">
            Threat Intel
          </p>
          {navItem("/threat-activity", "Threat Activity")}
          {navItem("/notable-events", "Notable Events")}

          {/* Incidents */}
          <p className="text-xs text-gray-400 mt-4 mb-1 uppercase tracking-wider">
            Incidents
          </p>
          {navItem("/incident-review", "Incident Review")}

          {/* ML & Automation */}
          <p className="text-xs text-gray-400 mt-4 mb-1 uppercase tracking-wider">
            ML & Automation
          </p>
          {navItem("/soar", "SOAR Engine")}
          {navItem("/autoencoder", "AutoEncoder")}
          {navItem("/mitre", "MITRE ATT&CK")}   {/* 🔥 NEW — SHOW MITRE PAGE */}

        </nav>

        <footer className="text-xs text-gray-500 mt-3">
          © 2025 RADE SOC
        </footer>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  );
}
