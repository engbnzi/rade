import MainLayout from "../layouts/MainLayout";
import { Line, Doughnut } from "react-chartjs-2";
import { useSimulation } from "../context/SimulationContext";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

function RealTime() {
  const {
    current,
    events,
    soarFeed,
    playing,
    togglePlay,
    resetSimulation,
    traffic,
  } = useSimulation();

// Ensure threat stays at 0 before simulation starts
const threatValue =
  !playing || !current ? 0 : current.threat_score;

  // ===== SPLUNK-STYLE GAUGE COLORS =====
  const gaugeColor =
    threatValue > 0.7
      ? "#dc2626" // Red
      : threatValue > 0.4
      ? "#facc15" // Yellow
      : "#22c55e"; // Green

  const gaugeData = {
    labels: ["Threat", "Remaining"],
    datasets: [
      {
        data: [threatValue, Math.max(0, 1 - threatValue)],
        backgroundColor: [gaugeColor, "#1e293b"],
        borderWidth: 0,
      },
    ],
  };

  const gaugeOptions = {
    circumference: 180,
    rotation: -90,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
  };

  // ===== LINE CHARTS =====
  const threatLineData = {
    labels: events.map((_, i) => i + 1),
    datasets: [
      {
        label: "Threat Score",
        data: events.map((r) => r?.threat_score ?? 0),
        borderColor: "#22c55e",
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: events.map((v) =>
          v.threat_score > 0.7 ? "#dc2626" : "#22c55e"
        ),
      },
    ],
  };

  const reconLineData = {
    labels: events.map((_, i) => i + 1),
    datasets: [
      {
        label: "Recon Error",
        data: events.map((r) => r?.recon_error ?? 0),
        borderColor: "#f59e0b",
        pointBackgroundColor: "#f59e0b",
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 3,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#e5e7eb" } },
    },
    scales: {
      x: { ticks: { color: "#9ca3af" } },
      y: { ticks: { color: "#9ca3af" } },
    },
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">Real-Time Monitoring</h1>

      {/* ========================== SPLUNK KPI BAR ========================== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        
        {/* Total Records */}
        <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Total Records
          </p>
          <p className="text-3xl font-bold text-cyan-300 mt-1">
            {traffic.length}
          </p>
        </div>

        {/* Events Streamed */}
        <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Events Streamed
          </p>
<p className="text-3xl font-bold text-cyan-300 mt-1">
  {(!playing || events.length === 0) ? 0 : events.length}
</p>

        </div>

        {/* Attacks */}
        <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Attacks
          </p>
          <p className="text-3xl font-bold text-red-400 mt-1">
            {events.filter((e) => e.label === "ATTACK").length}
          </p>
        </div>

        {/* High-Risk Percentage */}
        <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            High-Risk %
          </p>
          <p className="text-3xl font-bold text-amber-300 mt-1">
{/* High-Risk Percentage */}
<p className="text-3xl font-bold text-amber-300 mt-1">
  {(!playing || events.length === 0)
    ? "0.0"
    : (
        (events.filter((e) => e.threat_score > 0.7).length /
          events.length) *
        100
      ).toFixed(1)
  }
  %
</p>

          </p>
        </div>

      </div>

      {/* ========================== GAUGE + SUMMARY + CONTROLS ========================== */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* Threat Gauge */}
        <div className="bg-[#1e293b] p-4 rounded-xl flex flex-col items-center">
          <h2 className="text-lg font-semibold mb-2">Threat Gauge</h2>
          <div className="w-40">
            <Doughnut data={gaugeData} options={gaugeOptions} />
          </div>
          <p className="mt-2 text-gray-300">
            Current:{" "}
            <span
              className={
                threatValue > 0.7
                  ? "text-red-400 font-bold"
                  : threatValue > 0.4
                  ? "text-yellow-400 font-bold"
                  : "text-green-400 font-bold"
              }
            >
              {threatValue.toFixed(3)}
            </span>
          </p>
        </div>

        {/* Summary */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-2">Summary</h2>
          <p className="text-gray-300">
            Total Records:{" "}
            <span className="text-cyan-400">{traffic.length}</span>
          </p>
          <p className="text-gray-300">
            Events Streamed:{" "}
            <span className="text-cyan-400">{events.length}</span>
          </p>
          <p className="text-gray-300">
            SOAR Alerts:{" "}
            <span className="text-red-400">{soarFeed.length}</span>
          </p>
        </div>

        {/* Controls */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-2">Simulation Control</h2>
          <div className="flex gap-3">
            <button
              onClick={togglePlay}
              className="px-4 py-2 rounded bg-cyan-600 hover:bg-cyan-700"
            >
              {playing ? "Pause" : "Start"}
            </button>

            <button
              onClick={resetSimulation}
              className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-700"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* GEO (placeholder) */}
      <div className="bg-[#1e293b] h-48 rounded-xl flex items-center justify-center text-gray-400 mb-6">
        Geo data unavailable — awaiting backend enrichment
      </div>

      {/* ========================== LINE CHARTS ========================== */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Threat Over Time */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">
            Threat Score Over Time
          </h2>
          <div className="h-52">
            <Line data={threatLineData} options={lineOptions} />
          </div>
        </div>

        {/* Recon Over Time */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">
            Recon Error Over Time
          </h2>
          <div className="h-52">
            <Line data={reconLineData} options={lineOptions} />
          </div>
        </div>
      </div>

      {/* ========================== EVENTS TABLE + SOAR FEED ========================== */}
      <div className="grid md:grid-cols-3 gap-4">

        {/* Events Table */}
        <div className="md:col-span-2 bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">Events (Live Feed)</h2>
          <div className="max-h-64 overflow-auto">
            <table className="w-full text-left text-gray-300 text-sm">
              <thead className="border-b border-gray-600">
                <tr>
                  <th>#</th>
                  <th>Label</th>
                  <th>Threat</th>
                  <th>Recon</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {events.map((r, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-700 hover:bg-gray-700/20"
                  >
                    <td>{i + 1}</td>
                    <td
                      className={
                        r.label === "ATTACK"
                          ? "text-red-400 font-bold"
                          : "text-green-400 font-semibold"
                      }
                    >
                      {r.label}
                    </td>
                    <td>{r.threat_score.toFixed(3)}</td>
                    <td>{r.recon_error.toFixed(3)}</td>
                    <td className="text-xs">{r.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SOAR LIVE FEED */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">SOAR Actions</h2>
          <div className="max-h-64 overflow-auto flex flex-col gap-2 text-sm">
            {soarFeed.length === 0 && (
              <p className="text-gray-400">No actions yet.</p>
            )}

            {soarFeed.map((a, i) => (
              <div
                key={a.id + i}
                className="border border-red-600/40 bg-red-900/20 rounded p-2 shadow-sm"
              >
                <p className="text-red-400 font-semibold">
                  {a.action} — {a.label}
                </p>
                <p className="text-gray-300 text-xs">
                  Threat: {a.threat_score.toFixed(3)}
                </p>
                <p className="text-gray-400 text-xs">
                  Timestamp: {a.timestamp}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </MainLayout>
  );
}

export default RealTime;
