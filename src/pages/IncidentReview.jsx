import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";
import SimulationStatusBar from "../components/SimulationStatusBar";
import { Link } from "react-router-dom";

function IncidentReview() {
  const { events, soarFeed } = useSimulation();

  // incidents are grouped by src_ip
  const incidentMap = {};

  events.forEach((e) => {
    const src = e?.record?.src_ip ?? "unknown";

    if (!incidentMap[src]) {
      incidentMap[src] = {
        src_ip: src,
        events: [],
        highest_threat: 0,
        first_seen: e.timestamp,
        last_seen: e.timestamp,
      };
    }

    incidentMap[src].events.push(e);
    incidentMap[src].highest_threat = Math.max(
      incidentMap[src].highest_threat,
      e.threat_score ?? 0
    );

    if (e.timestamp < incidentMap[src].first_seen)
      incidentMap[src].first_seen = e.timestamp;
    if (e.timestamp > incidentMap[src].last_seen)
      incidentMap[src].last_seen = e.timestamp;
  });

  const incidents = Object.values(incidentMap).slice(0, 50);

  return (
    <MainLayout>
      <SimulationStatusBar />

      <h1 className="text-3xl font-bold mb-6">Incident Review</h1>

      {/* KPIs */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <KpiCard label="Total Events" value={events.length} />
        <KpiCard label="Incidents" value={incidents.length} />
        <KpiCard label="SOAR Actions" value={soarFeed.length} />
      </div>

      {/* Incident Table */}
      <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Recent Incidents</h2>

        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-left text-gray-300 text-sm">
            <thead className="border-b border-gray-600 text-xs text-gray-400">
              <tr>
                <th>#</th>
                <th>Source IP</th>
                <th>Events</th>
                <th>Highest Threat</th>
                <th>First Seen</th>
                <th>Last Seen</th>
                <th>Severity</th>
                <th>Actions</th> {/* NEW COLUMN */}
              </tr>
            </thead>

            <tbody>
              {incidents.map((inc, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-700 hover:bg-gray-700/30"
                >
                  <td>{i + 1}</td>
                  <td className="text-xs">{inc.src_ip}</td>
                  <td>{inc.events.length}</td>
                  <td className="text-red-400 font-bold">
                    {inc.highest_threat.toFixed(3)}
                  </td>
                  <td className="text-[11px] text-gray-400">
                    {inc.first_seen}
                  </td>
                  <td className="text-[11px] text-gray-400">
                    {inc.last_seen}
                  </td>
                  <td className="text-red-400 text-sm font-semibold">HIGH</td>

                  {/* VIEW BUTTON */}
                  <td>
                    <Link
                      to={`/incident/${inc.src_ip}`}
                      className="px-3 py-1 text-xs rounded bg-cyan-600 hover:bg-cyan-700 text-white"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}

              {incidents.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-gray-500">
                    No incidents yet.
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

function KpiCard({ label, value }) {
  return (
    <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
      <p className="text-[11px] text-gray-400 uppercase">{label}</p>
      <p className="text-3xl font-bold text-cyan-300 mt-1">{value}</p>
    </div>
  );
}

export default IncidentReview;

