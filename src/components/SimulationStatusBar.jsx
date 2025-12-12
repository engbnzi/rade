import { useSimulation } from "../context/SimulationContext";

export default function SimulationStatusBar() {
  const { playing, togglePlay, events } = useSimulation();

  // حساب EPS (أحداث في الثانية)
  let eps = 0;
  if (events.length > 2) {
    const last = events.slice(0, 20);
    const times = last.map((e) => e.timestamp);
    const span = Math.max(...times) - Math.min(...times);
    if (span > 0) eps = (last.length / span).toFixed(1);
  }

  return (
    <div className="mb-4 p-3 rounded-lg bg-[#0f172a] border border-slate-700 flex items-center justify-between">
      <div className="text-gray-300 text-sm">
        {playing ? (
          <>
            <span className="text-green-400 font-semibold">● Live</span> — Simulation is running
            <span className="ml-3 text-cyan-300">EPS: {eps}</span>
          </>
        ) : (
          <>
            <span className="text-red-400 font-semibold">● Paused</span> — Simulation is stopped
          </>
        )}
      </div>

      <button
        onClick={togglePlay}
        className={`px-4 py-1 rounded ${
          playing
            ? "bg-gray-600 hover:bg-gray-700"
            : "bg-cyan-600 hover:bg-cyan-700"
        }`}
      >
        {playing ? "Pause Simulation" : "Start Simulation"}
      </button>
    </div>
  );
}
