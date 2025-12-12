import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";

export default function Mitre() {
  const sim = useSimulation();
  const feed = sim?.soarFeed ?? [];

  // استخراج جميع التكتيكات المستخدمة
  const grouped = {};

  feed.forEach((ev) => {
    if (!ev?.mitre) return;

    const tactic = ev.mitre.tactic ?? "Unknown";
    if (!grouped[tactic]) grouped[tactic] = [];

    grouped[tactic].push({
      technique: ev.mitre.technique ?? "-",
      sub: ev.mitre.subtechnique ?? "-",
      threat_score: ev.threat_score ?? 0,
      timestamp: ev.timestamp ?? "-",
      id: ev.id ?? "N/A",
    });
  });

  return (
    <MainLayout>
      <div className="text-white p-6 space-y-6">

        <h1 className="text-3xl font-bold">MITRE ATT&CK Mapping</h1>
        <p className="text-gray-400">
          Live mapping of SOAR-detected attacks to the MITRE ATT&CK framework.
        </p>

        {Object.keys(grouped).length === 0 && (
          <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-700 text-gray-400">
            No MITRE-related events detected yet.
          </div>
        )}

        {Object.entries(grouped).map(([tactic, items]) => (
          <div key={tactic} className="bg-[#0b1220] p-5 rounded-xl border border-slate-700">

            <h2 className="text-2xl font-semibold text-cyan-300 mb-3">
              {tactic}
            </h2>

            <table className="w-full text-left text-sm text-gray-300">
              <thead className="border-b border-gray-600">
                <tr>
                  <th>Tactic</th>
                  <th>Technique</th>
                  <th>Sub-Technique</th>
                  <th>Threat</th>
                  <th>Timestamp</th>
                  <th>ID</th>
                </tr>
              </thead>

              <tbody>
                {items.map((row, i) => (
                  <tr key={i} className="border-b border-gray-800 hover:bg-gray-800/30">
                    <td>{tactic}</td>
                    <td>{row.technique}</td>
                    <td>{row.sub}</td>
                    <td>{(row.threat_score * 100).toFixed(1)}%</td>
                    <td>{row.timestamp}</td>
                    <td className="font-mono text-xs">{row.id}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        ))}

      </div>
    </MainLayout>
  );
}
