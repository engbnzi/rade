import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";
import SimulationStatusBar from "../components/SimulationStatusBar";

function NotableEvents() {
  const { events } = useSimulation();

  const notable = events.filter(
    (e) => e.label === "ATTACK" || (e.threat_score ?? 0) > 0.8
  );

  return (
    <MainLayout>
      <SimulationStatusBar />

      <h1 className="text-3xl font-bold mb-6">Notable Events</h1>

      <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">High-Risk / Attack Events</h2>

        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-left text-gray-300 text-sm">
            <thead className="border-b border-gray-600 text-xs text-gray-400">
              <tr>
                <th>#</th>
                <th>Label</th>
                <th>Threat</th>
                <th>Src → Dst</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {notable.map((e, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-700 hover:bg-gray-700/30"
                >
                  <td>{i + 1}</td>
                  <td className={e.label === "ATTACK" ? "text-red-400" : "text-yellow-400"}>
                    {e.label}
                  </td>
                  <td>{e.threat_score?.toFixed(3)}</td>
                  <td className="text-xs">
                    {e.record?.src_ip} → {e.record?.dst_ip}
                  </td>
                  <td className="text-[11px] text-gray-400">{e.timestamp}</td>
                </tr>
              ))}

              {notable.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No notable events yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

export default NotableEvents;
