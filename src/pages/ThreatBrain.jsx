import { useMemo } from "react";
import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

function ThreatBrain() {
  const { current, events } = useSimulation();

  // نستخدم آخر 50 حدث لتحليل النسبي
  const recentEvents = useMemo(
    () => (events.length > 0 ? events.slice(-50) : []),
    [events]
  );

  // لو ما فيه بيانات
  if (!current || recentEvents.length === 0) {
    return (
      <MainLayout>
        <h1 className="text-3xl font-bold mb-4">Threat Intelligence Brain</h1>
        <p className="text-gray-400">
          No live data yet. Start the real-time simulation from the Real-Time page.
        </p>
      </MainLayout>
    );
  }

  // استخراج stage1 و recon من الأحداث
  const stageValues = recentEvents.map((e) => e.stage1_score ?? 0);
  const reconValues = recentEvents.map((e) => e.recon_error ?? 0);

  const minStage = Math.min(...stageValues);
  const maxStage = Math.max(...stageValues);
  const minRecon = Math.min(...reconValues);
  const maxRecon = Math.max(...reconValues);

  // تطبيع نسبي فقط للعرض (لا يغير الباكند)
  const norm = (v, min, max) =>
    max - min <= 0 ? 0 : (v - min) / (max - min);

  const stageNorm = norm(current.stage1_score ?? 0, minStage, maxStage);
  const reconNorm = norm(current.recon_error ?? 0, minRecon, maxRecon);

  const stageContribution = 0.7 * stageNorm;
  const reconContribution = 0.3 * reconNorm;
  const threatFromFormula = stageContribution + reconContribution;

  // بيانات البار: مساهمات
  const contributionData = {
    labels: ["Stage-1 (0.7×)", "Recon (0.3×)", "Threat Score"],
    datasets: [
      {
        label: "Relative Contribution",
        data: [
          stageContribution,
          reconContribution,
          current.threat_score ?? 0,
        ],
        backgroundColor: ["#22c55e", "#f59e0b", "#ef4444"], // green, orange, red
      },
    ],
  };

  const contributionOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { ticks: { color: "#e5e7eb" } },
      y: { ticks: { color: "#e5e7eb" }, min: 0 },
    },
  };

  // خط الزمن للـ Stage1 و Recon
  const timelineData = {
    labels: recentEvents.map((_, i) => i + 1),
    datasets: [
      {
        label: "Stage-1 score",
        data: stageValues,
        borderColor: "#22c55e",
        borderWidth: 2,
        tension: 0.3,
        pointRadius: 0,
      },
      {
        label: "Recon error",
        data: reconValues,
        borderColor: "#f59e0b",
        borderWidth: 2,
        tension: 0.3,
        pointRadius: 0,
      },
    ],
  };

  const timelineOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "#e5e7eb" },
      },
    },
    scales: {
      x: { ticks: { color: "#9ca3af" } },
      y: { ticks: { color: "#9ca3af" } },
    },
  };

  // كروت ملخصة
  const stageNormPct = (stageNorm * 100).toFixed(1);
  const reconNormPct = (reconNorm * 100).toFixed(1);
  const formulaThreatPct = (threatFromFormula * 100).toFixed(1);

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-4">Threat Intelligence Brain</h1>
      <p className="text-gray-400 mb-6 text-sm">
        This view explains how the Stage-1 score and AutoEncoder reconstruction error
        fuse into a single threat_score using the fusion formula:
        <span className="block mt-1 font-mono text-cyan-300">
          threat = 0.7 × stage_norm + 0.3 × recon_norm
        </span>
        <span className="text-xs text-gray-500">
          (stage_norm & recon_norm are relative to the current sliding window of events.)
        </span>
      </p>

      {/* Top cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <p className="text-gray-400 text-xs mb-1">Current Threat Score</p>
          <p className="text-3xl font-bold text-red-400">
            {current.threat_score?.toFixed(3)}
          </p>
        </div>

        <div className="bg-[#1e293b] p-4 rounded-xl">
          <p className="text-gray-400 text-xs mb-1">Stage-1 (normalized)</p>
          <p className="text-2xl font-bold text-green-400">
            {stageNormPct}%
          </p>
        </div>

        <div className="bg-[#1e293b] p-4 rounded-xl">
          <p className="text-gray-400 text-xs mb-1">Recon error (normalized)</p>
          <p className="text-2xl font-bold text-amber-300">
            {reconNormPct}%
          </p>
        </div>

        <div className="bg-[#1e293b] p-4 rounded-xl">
          <p className="text-gray-400 text-xs mb-1">Formula Output (UI)</p>
          <p className="text-2xl font-bold text-cyan-400">
            {formulaThreatPct}%
          </p>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Contributions bar */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">
            Stage vs Recon Contribution
          </h2>
          <div className="h-52">
            <Bar data={contributionData} options={contributionOptions} />
          </div>
          <p className="text-xs text-gray-400 mt-2">
            The green bar reflects the weighted Stage-1 impact (0.7×stage_norm),
            orange reflects the weighted reconstruction error (0.3×recon_norm),
            and the red bar shows the actual threat_score reported by the pipeline.
          </p>
        </div>

        {/* Timeline */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">
            Stage-1 & Recon over recent events
          </h2>
          <div className="h-52">
            <Line data={timelineData} options={timelineOptions} />
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Values are shown as raw scores from the pipeline. Normalization is only
            applied in the fusion view to explain relative influence.
          </p>
        </div>
      </div>

      {/* Explanation panel */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">Fusion Logic</h2>
          <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
            <li>
              <span className="text-green-400 font-semibold">Stage-1 score</span>{" "}
              measures the primary risk inferred from the gradient-boosted model.
            </li>
            <li>
              <span className="text-amber-300 font-semibold">Recon error</span>{" "}
              reflects how much the AutoEncoder struggled to reconstruct this sample.
            </li>
            <li>
              Both metrics are normalized relative to the recent window of traffic
              and then fused via:
              <span className="block font-mono text-cyan-300 mt-1">
                threat = 0.7 × stage_norm + 0.3 × recon_norm
              </span>
            </li>
            <li>
              This page is purely explanatory: it uses the existing pipeline outputs
              (stage1_score, recon_error, threat_score) without any extra model fields.
            </li>
          </ul>
        </div>

        {/* Current record quick view */}
        <div className="bg-[#1e293b] p-4 rounded-xl">
          <h2 className="text-lg font-semibold mb-3">Current Record Snapshot</h2>
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
            <div>
              <p className="text-gray-400 text-xs">Label</p>
              <p
                className={
                  current.label === "ATTACK"
                    ? "text-red-400 font-bold"
                    : "text-green-400 font-bold"
                }
              >
                {current.label}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">Severity</p>
              <p className="text-cyan-300 font-semibold">
                {current.severity || "INFO"}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">src_ip</p>
              <p>{current.record?.src_ip ?? "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">dst_ip</p>
              <p>{current.record?.dst_ip ?? "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">protocol</p>
              <p>{current.record?.protocol ?? "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">dst_port</p>
              <p>{current.record?.dst_port ?? "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ThreatBrain;
