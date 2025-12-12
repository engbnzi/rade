import React, { useMemo } from "react";
import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";

const TACTIC_COLORS = {
  Reconnaissance: "bg-blue-700",
  "Credential Access": "bg-red-700",
  Exfiltration: "bg-purple-700",
  "Command and Control": "bg-green-700",
  "Initial Access": "bg-orange-700",
  "Lateral Movement": "bg-teal-700",
  None: "bg-gray-700",
};

export default function MITRE() {
  const sim = useSimulation();
  const feed = sim?.soarFeed ?? [];

  const stats = useMemo(() => {
    const acc = {};
    feed.forEach((ev) => {
      const t = ev.mitre?.tactic || "None";
      acc[t] = (acc[t] || 0) + 1;
    });
    return acc;
  }, [feed]);

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-4 text-white">MITRE ATT&CK Dashboard</h1>
      <p className="text-gray-400 mb-6">
        Live mapping of detected attacks to MITRE ATT&CK tactics & techniques.
      </p>

      {/* Tactic Heatmap */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Object.entries(stats).map(([tactic, count]) => (
          <div key={tactic} className={`p-4 rounded-xl border border-white/20 text-white ${TACTIC_COLORS[tactic]}`}>
            <h3 className="text-lg font-bold">{tactic}</h3>
            <p className="text-3xl font-extrabold mt-2">{count}</p>
            <p className="text-xs text-white/70">Events mapped</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="mt-8 bg-[#0b1220] p-4 rounded-xl border border-slate-700">
        <h3 className="text-xl font-semibold mb-3 text-white">Mapped Events</h3>
        <div className="max-h-80 overflow-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-gray-400 border-b border-gray-700">
              <tr>
                <th>Tactic</th>
                <th>Technique</th>
                <th>Sub</th>
                <th>Threat</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {feed.map((ev, i) => (
                <tr key={i} className="border-b border-gray-800">
                  <td>{ev.mitre?.tactic}</td>
                  <td>{ev.mitre?.technique}</td>
                  <td>{ev.mitre?.subtechnique}</td>
                  <td>{(ev.threat_score * 100).toFixed(1)}%</td>
                  <td className="text-xs">{ev.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
