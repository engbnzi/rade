import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";
import SimulationStatusBar from "../components/SimulationStatusBar";

function ThreatActivity() {
  const { events } = useSimulation();

  const totalEvents = events.length;
  const attacks = events.filter((e) => e.label === "ATTACK");
  const attackCount = attacks.length;
  const highRisk = events.filter((e) => e.threat_score > 0.8);
  const highRiskCount = highRisk.length;

  let eps = 0;
  if (events.length > 2) {
    const last = events.slice(0, 20);
    const times = last.map((e) => e.timestamp);
    const span = Math.max(...times) - Math.min(...times);
    if (span > 0) eps = (last.length / span).toFixed(1);
  }

  const attackRatio =
    totalEvents > 0 ? ((attackCount / totalEvents) * 100).toFixed(1) : "0.0";

  return (
    <MainLayout>
      <SimulationStatusBar />

      <h1 className="text-3xl font-bold mb-6">Threat Activity</h1>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total Events" value={totalEvents} color="text-cyan-300" />
        <KpiCard label="Attacks" value={attackCount} color="text-red-400" />
        <KpiCard label="High-Risk Events" value={highRiskCount} color="text-amber-300" />
        <KpiCard label="Attack Ratio %" value={`${attackRatio}%`} color="text-cyan-300" />
      </div>

      {/* EPS */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            Events per Second (EPS)
          </p>
          <p className="text-4xl font-bold text-cyan-300">{eps}</p>
        </div>

        <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700 md:col-span-2">
          <p className="text-sm text-gray-300">
            Observing threat activity in real-time. Values update once simulation is running.
          </p>
        </div>
      </div>

      {/* Threat Table */}
      <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Recent Threat Activity</h2>

        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-left text-gray-300 text-sm">
            <thead className="border-b border-gray-600 text-xs text-gray-400">
              <tr>
                <th>#</th>
                <th>Label</th>
                <th>Threat</th>
                <th>Recon</th>
                <th>Src → Dst</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {events.slice(0, 100).map((e, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-700 hover:bg-gray-700/30"
                >
                  <td>{i + 1}</td>
                  <td className={e.label === "ATTACK" ? "text-red-400" : "text-green-400"}>
                    {e.label}
                  </td>
                  <td>{e.threat_score?.toFixed(3)}</td>
                  <td>{e.recon_error?.toFixed(3)}</td>
                  <td className="text-xs">
                    {e.record?.src_ip} → {e.record?.dst_ip}
                  </td>
                  <td className="text-[11px] text-gray-400">{e.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

function KpiCard({ label, value, color }) {
  return (
    <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
      <p className="text-[11px] text-gray-400 uppercase">{label}</p>
      <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}

export default ThreatActivity;
