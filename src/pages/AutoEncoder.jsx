import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";
import { Line, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

function classifySeverity(value, avg) {
  if (avg === 0) return "LOW";
  if (value > avg * 1.5) return "HIGH";
  if (value > avg * 1.1) return "MEDIUM";
  return "LOW";
}

function severityClasses(level) {
  switch (level) {
    case "HIGH":
      return "bg-red-900/40 border border-red-500/60";
    case "MEDIUM":
      return "bg-amber-900/40 border border-amber-500/60";
    default:
      return "bg-emerald-900/30 border border-emerald-500/40";
  }
}

function severityTextColor(level) {
  switch (level) {
    case "HIGH":
      return "text-red-400";
    case "MEDIUM":
      return "text-amber-300";
    default:
      return "text-emerald-300";
  }
}

export default function Autoencoder() {
  const { events, current } = useSimulation();

  const recentEvents = events.slice(0, 80).slice().reverse();
  const reconValues = recentEvents.map((e) => e?.recon_error ?? 0);

  const currentRecon = current?.recon_error ?? 0;
  const avgRecon =
    reconValues.length > 0
      ? reconValues.reduce((a, b) => a + b, 0) / reconValues.length
      : 0;

  const maxRecon =
    reconValues.length > 0 ? Math.max(...reconValues) : currentRecon;

  const anomalyThreshold = avgRecon * 1.5 || 0;
  const anomalies = reconValues.filter((v) => v > anomalyThreshold).length;

  const currentSeverity = classifySeverity(currentRecon, avgRecon);

  const sparklineData = {
    labels: reconValues.map((_, i) => i + 1),
    datasets: [
      {
        data: reconValues,
        borderColor: "#22c55e",
        borderWidth: 1,
        tension: 0.3,
        pointRadius: 0,
      },
    ],
  };

  const sparklineOptions = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  const reconLineData = {
    labels: reconValues.map((_, i) => i + 1),
    datasets: [
      {
        label: "Recon Error",
        data: reconValues,
        borderColor: "#f59e0b",
        borderWidth: 2,
        tension: 0.3,
        pointRadius: 2,
      },
    ],
  };

  const reconLineOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#e5e7eb" } },
    },
    scales: {
      x: { ticks: { color: "#9ca3af" }, grid: { color: "#111827" } },
      y: { ticks: { color: "#9ca3af" }, grid: { color: "#111827" } },
    },
  };

  const embeddingData =
    current && Array.isArray(current.embedding)
      ? {
          labels: current.embedding.map((_, i) => `D${i + 1}`),
          datasets: [
            {
              label: "Embedding",
              data: current.embedding,
              backgroundColor: "#22d3ee",
            },
          ],
        }
      : null;

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">AutoEncoder & Embeddings</h1>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div
          className={
            "p-4 rounded-xl shadow-sm flex flex-col justify-between " +
            severityClasses(currentSeverity)
          }
        >
          <p className="text-xs text-gray-300">Current Recon</p>
          <p className="text-2xl font-bold text-cyan-300">
            {currentRecon.toFixed(4)}
          </p>
          <div className="mt-2 h-10">
            <Line data={sparklineData} options={sparklineOptions} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700">
          <p className="text-xs text-gray-300">Avg Recon</p>
          <p className="text-2xl font-bold text-cyan-300">
            {avgRecon.toFixed(4)}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700">
          <p className="text-xs text-gray-300">Max Recon</p>
          <p className="text-2xl font-bold text-cyan-300">
            {maxRecon.toFixed(4)}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700">
          <p className="text-xs text-gray-300">Anomalies</p>
          <p className="text-2xl font-bold text-red-400">{anomalies}</p>
        </div>
      </div>

      <div className="bg-[#1e293b] p-4 rounded-xl mb-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-3">Recon Error Timeline</h2>
        <div className="h-72">
          <Line data={reconLineData} options={reconLineOptions} />
        </div>
      </div>

      <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700">
        <h2 className="text-xl font-semibold mb-3">Embedding Vector</h2>
        {embeddingData ? (
          <div className="h-72 overflow-x-auto">
            <Bar
              data={embeddingData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  x: { ticks: { display: false }, grid: { display: false } },
                  y: { ticks: { color: "#e5e7eb" }, grid: { color: "#111827" } },
                },
              }}
            />
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No embedding available.</p>
        )}
      </div>
    </MainLayout>
  );
}
