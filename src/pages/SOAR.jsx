import React, { useEffect, useMemo, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useSimulation } from "../context/SimulationContext";
import {
  BoltIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  InboxArrowDownIcon,
} from "@heroicons/react/24/outline";

/** SOAR ACTION COLORS */
const ACTION_COLORS = {
  BLOCK: "bg-red-700/80 border-red-600",
  ALERT: "bg-yellow-700/80 border-yellow-600",
  QUARANTINE: "bg-purple-700/80 border-purple-600",
  ALLOW: "bg-green-700/80 border-green-600",
  DEFAULT: "bg-slate-800 border-slate-700",
};

/** KPI CARD */
function KPI({ title, value, accent }) {
  return (
    <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-700 flex flex-col">
      <span className="text-xs text-gray-400 uppercase">{title}</span>
      <span className={`text-2xl font-bold mt-2 ${accent}`}>{value}</span>
    </div>
  );
}

/** ACTION CARD */
function ActionCard({ a, onApply, onUndo, onSend }) {
  const colorClass = ACTION_COLORS[a.action] || ACTION_COLORS.DEFAULT;
  const severity =
    a.threat_score >= 0.85
      ? "Critical"
      : a.threat_score >= 0.7
      ? "High"
      : a.threat_score >= 0.4
      ? "Medium"
      : "Low";

  return (
    <div className={`rounded-xl p-4 border shadow-md ${colorClass} text-white`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <BoltIcon className="w-6 h-6" />
            <h3 className="text-lg font-bold">
              {a.action}
              <span className="text-sm text-white/70 ml-2">• {severity}</span>
            </h3>
          </div>
          <p className="text-sm text-white/80 mt-2">
            {a.summary ?? "No summary available."}
          </p>
        </div>

        <div className="text-right">
          <div className="text-xs text-white/80">Threat</div>
          <div className="text-2xl font-extrabold">
            {(a.threat_score * 100).toFixed(1)}%
          </div>
          <div className="text-xs text-white/80 mt-1">{a.timestamp}</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/90">
        <div>
          Src:{" "}
          <span className="font-mono text-xs text-white/100">
            {a.src || "-"}
          </span>
        </div>
        <div>
          Dst:{" "}
          <span className="font-mono text-xs text-white/100">
            {a.dst || "-"}
          </span>
        </div>
        <div>Proto: {a.proto || "-"}</div>
        <div>Recon Err: {(a.recon_error ?? 0).toFixed(3)}</div>
        <div>
          Evidence:{" "}
          <span className="font-mono text-xs">{a.evidence_id || "N/A"}</span>
        </div>
        <div>
          Ev. Len: {a.raw_flow ? Object.keys(a.raw_flow).length : "-"}
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        {!a.applied ? (
          <button
            onClick={() => onApply(a)}
            className="px-3 py-2 rounded bg-white text-black font-semibold"
          >
            Apply Action
          </button>
        ) : (
          <button
            onClick={() => onUndo(a)}
            className="px-3 py-2 rounded bg-gray-200 text-black font-semibold"
          >
            Undo
          </button>
        )}

        <button
          onClick={() => onSend(a)}
          className="px-3 py-2 rounded border border-white/20 text-white/90 hover:bg-white/5"
        >
          Send to SIEM
        </button>

        <div className="ml-auto text-xs text-white/80 py-2 px-3 rounded bg-black/20">
          ID: {a.id ?? "—"}
        </div>
      </div>
    </div>
  );
}

/** MAIN PAGE */
export default function SOAR() {
  const sim = useSimulation();
  const feed = sim?.soarFeed ?? [];

  const [localFeed, setLocalFeed] = useState([]);
  const [actionFilter, setActionFilter] = useState("ALL");
  const [severityFilter, setSeverityFilter] = useState("ALL");

  /** Load feed into local list */
  useEffect(() => {
    if (feed.length > 0) {
      const cloned = feed.map((f, i) => ({
        ...f,
        id: f.evidence_id ?? `EV-${i}`,
        applied: f.applied ?? false,
      }));
      setLocalFeed(cloned.reverse());
    } else {
      // fallback demo (optional)
      const now = new Date().toISOString();
      setLocalFeed([
        {
          id: "EV-DEMO-1",
          action: "BLOCK",
          summary: "Demo block of suspicious IP",
          src: "10.1.2.3",
          dst: "104.16.207.165",
          proto: "tcp",
          threat_score: 0.98,
          recon_error: 0.42,
          timestamp: now,
          applied: false,
          raw_flow: {},
        },
      ]);
    }
  }, [feed]);

  /** KPIs */
  const kpis = useMemo(() => {
    const total = localFeed.length;
    const blocks = localFeed.filter((f) => f.action === "BLOCK").length;
    const alerts = localFeed.filter((f) => f.action === "ALERT").length;

    const avgThreat =
      total === 0
        ? 0
        : localFeed.reduce((s, f) => s + (f.threat_score || 0), 0) / total;

    return { total, blocks, alerts, avgThreat };
  }, [localFeed]);

  /** Filters */
  const filtered = useMemo(() => {
    let f = [...localFeed];
    if (actionFilter !== "ALL") f = f.filter((it) => it.action === actionFilter);
    if (severityFilter !== "ALL") {
      f = f.filter((it) => {
        const s = it.threat_score ?? 0;
        if (severityFilter === "CRITICAL") return s >= 0.85;
        if (severityFilter === "HIGH") return s >= 0.7;
        if (severityFilter === "MEDIUM") return s >= 0.4;
        return s < 0.4;
      });
    }
    return f;
  }, [localFeed, actionFilter, severityFilter]);

  /** Handlers */
  const handleApply = (a) =>
    setLocalFeed((prev) =>
      prev.map((p) => (p.id === a.id ? { ...p, applied: true } : p))
    );

  const handleUndo = (a) =>
    setLocalFeed((prev) =>
      prev.map((p) => (p.id === a.id ? { ...p, applied: false } : p))
    );

  const handleSend = (a) => {
    alert(`Simulated: Sent ${a.id} to SIEM`);
  };

  return (
    <MainLayout>
      <div className="p-6 text-white space-y-6">
        <h1 className="text-3xl font-bold mb-2">SOAR Center</h1>
        <p className="text-sm text-gray-400">
          Automated Response & Playbooks — Splunk-style Interface
        </p>

        {/* KPI BAR */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <KPI title="Total Actions" value={kpis.total} accent="text-cyan-300" />
          <KPI title="Blocks Executed" value={kpis.blocks} accent="text-red-400" />
          <KPI title="Alerts Triggered" value={kpis.alerts} accent="text-yellow-300" />
          <KPI
            title="Avg Threat"
            value={`${(kpis.avgThreat * 100).toFixed(1)}%`}
            accent="text-amber-300"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3 items-center mt-4">
          <div>
            <label className="text-xs text-gray-400">Action</label>
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="mt-1 bg-[#0f172a] border border-slate-700 rounded px-3 py-2"
            >
              <option value="ALL">All</option>
              <option value="BLOCK">Block</option>
              <option value="ALERT">Alert</option>
              <option value="QUARANTINE">Quarantine</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400">Severity</label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="mt-1 bg-[#0f172a] border border-slate-700 rounded px-3 py-2"
            >
              <option value="ALL">All</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid md:grid-cols-3 gap-6 mt-4">
          {/* TIMELINE */}
          <div className="md:col-span-1 space-y-4">
            <div className="bg-[#0b1220] p-4 rounded-xl border border-slate-700">
              <h3 className="font-semibold text-lg">Timeline</h3>
              <div className="mt-3 space-y-3">
                {localFeed.map((ev) => (
                  <div key={ev.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400" />
                    <div>
                      <div className="text-sm font-semibold">
                        {ev.action} — {(ev.threat_score * 100).toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-400">
                        {ev.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Playbook preview */}
            <div className="bg-[#0b1220] p-4 rounded-xl border border-slate-700 text-sm">
              <h3 className="font-semibold mb-2">Playbooks</h3>
              <ul className="list-disc ml-5 text-gray-300">
                <li>Auto High-Threat Block</li>
                <li>Medium-Threat Alert</li>
                <li>Recon Anomaly Escalation</li>
                <li>Evidence Auto-Capture</li>
              </ul>
            </div>
          </div>

          {/* ACTION CARDS */}
          <div className="md:col-span-2 space-y-4">
            {filtered.map((a) => (
              <ActionCard
                key={a.id}
                a={a}
                onApply={handleApply}
                onUndo={handleUndo}
                onSend={handleSend}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
