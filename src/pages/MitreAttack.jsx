import React, { useEffect, useState, useMemo } from "react";
import MainLayout from "../layouts/MainLayout";

export default function MitreAttack() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetch("/simulation_traffic.json?nocache=" + Date.now())
      .then((res) => res.json())
      .then((json) => {
        setRecords(json);
      })
      .catch((err) => console.error("MITRE load error:", err));
  }, []);

  // ======== Group by Tactic ========
  const byTactic = useMemo(() => {
    const m = {};
    for (const r of records) {
      const tac = r?.mitre?.tactic ?? "Unknown";
      if (!m[tac]) m[tac] = [];
      m[tac].push(r);
    }
    return m;
  }, [records]);

  // ======== Extract Top Techniques ========
  const topTech = useMemo(() => {
    const t = {};
    for (const r of records) {
      const tech = r?.mitre?.technique ?? "None";
      if (!t[tech]) t[tech] = 0;
      t[tech]++;
    }
    return Object.entries(t)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [records]);

  return (
    <MainLayout>
      <div className="p-6 text-white space-y-6">

        <h1 className="text-3xl font-bold">MITRE ATT&CK Overview</h1>
        <p className="text-gray-400 text-sm">
          Attack mapping based on simulation traffic (Tactics • Techniques • Frequencies)
        </p>

        {/* ========== TOP TECHNIQUES ========= */}
        <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700">
          <h2 className="text-xl font-semibold mb-3">Top ATT&CK Techniques</h2>

          {topTech.length === 0 && (
            <p className="text-gray-500">No attack data found in simulation.</p>
          )}

          <div className="space-y-2">
            {topTech.map(([tech, count]) => (
              <div key={tech} className="flex justify-between text-sm">
                <span className="text-gray-300">{tech}</span>
                <span className="text-cyan-300 font-bold">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ========== TACTIC CARDS ============ */}
        <h2 className="text-xl font-semibold mt-6">Tactics Activity</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-3">
          {Object.entries(byTactic).map(([tac, items]) => (
            <div
              key={tac}
              className="bg-[#0b1220] p-4 rounded-xl border border-slate-700 shadow-lg"
            >
              <h3 className="font-bold text-cyan-300 text-lg">{tac}</h3>
              <p className="text-sm text-gray-400 mt-1">
                {items.length} events mapped
              </p>

              <div className="mt-3">
                <h4 className="text-sm font-semibold text-gray-300">
                  Most Common Techniques
                </h4>

                <ul className="text-sm mt-2 space-y-1">
                  {Object.entries(
                    items.reduce((acc, r) => {
                      const tech = r.mitre?.technique ?? "None";
                      acc[tech] = (acc[tech] || 0) + 1;
                      return acc;
                    }, {})
                  )
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 3)
                    .map(([tech, count]) => (
                      <li key={tech} className="flex justify-between">
                        <span className="text-gray-400">{tech}</span>
                        <span className="text-cyan-400 font-bold">{count}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </MainLayout>
  );
}
