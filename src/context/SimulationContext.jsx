import { createContext, useContext, useEffect, useMemo, useState } from "react";

const SimulationContext = createContext(null);

// Noise helper
function addNoise(value = 0, factor = 0.02) {
  const noise = (Math.random() - 0.5) * factor * (value || 1);
  return value + noise;
}

export function SimulationProvider({ children }) {
  const [traffic, setTraffic] = useState([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [events, setEvents] = useState([]);
  const [soarFeed, setSoarFeed] = useState([]);

  // Load simulation file
  useEffect(() => {
    fetch("/simulation_traffic.json?nocache=" + Date.now())
      .then((res) => res.json())
      .then((json) => {
        if (!Array.isArray(json)) {
          console.error("simulation_traffic.json must be an array");
          return;
        }

        const noisy = json.map((item) => ({
          ...item,
          recon_error: addNoise(item.recon_error ?? 0.001, 0.5),
          stage1_score: addNoise(item.stage1_score ?? 0.0001, 0.15),
          threat_score: Math.min(1, Math.max(0, addNoise(item.threat_score ?? 0, 0.1))),
          embedding: Array.isArray(item.embedding)
            ? item.embedding.map((v) => addNoise(v, 0.02))
            : [],
          mitre: item.mitre ?? {
            tactic: "None",
            technique: "None",
            subtechnique: "None",
          },
        }));

        setTraffic(noisy);
        console.log("[SIM] Loaded traffic:", noisy.length);
      })
      .catch((err) => console.error("Failed to load simulation:", err));
  }, []);

  // Playback loop
  useEffect(() => {
    if (!playing || traffic.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % traffic.length;
        const rec = traffic[next];

        if (rec?.record) {
          fetch("http://localhost:8000/api/v1/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ record: rec.record }),
          }).catch((err) => console.error("Backend sync error:", err));
        }

        return next;
      });
    }, 350);

    return () => clearInterval(interval);
  }, [playing, traffic]);

  // Update UI events + SOAR mapping
  useEffect(() => {
    if (!traffic.length) return;

    const rec = traffic[index];

    setEvents((prev) => [rec, ...prev].slice(0, 100));

    if (rec.label === "ATTACK") {
      let actionType = "ALERT";
      if (rec.threat_score > 0.85) actionType = "BLOCK";
      else if (rec.recon_error > 0.5) actionType = "QUARANTINE";

      const newSoar = {
        id: rec.evidence_id || `SOAR-${Date.now()}`,
        action: actionType,
        label: rec.label,
        threat_score: rec.threat_score,
        recon_error: rec.recon_error,
        timestamp: rec.timestamp,
        src: rec.record?.src_ip ?? "-",
        dst: rec.record?.dst_ip ?? "-",
        proto: rec.record?.protocol ?? "-",
        applied: false,
        summary: `Auto-response triggered: ${actionType}`,
        mitre: rec.mitre,
        raw_flow: rec,
      };

      setSoarFeed((prev) => [newSoar, ...prev].slice(0, 40));
    }
  }, [index, traffic]);

  const current = useMemo(() => {
    return traffic.length ? traffic[index] : null;
  }, [traffic, index]);

  const togglePlay = () => {
    if (traffic.length) setPlaying((p) => !p);
  };

  const resetSimulation = () => {
    setPlaying(false);
    setIndex(0);
    setEvents([]);
    setSoarFeed([]);
  };

  return (
    <SimulationContext.Provider
      value={{
        traffic,
        index,
        playing,
        events,
        soarFeed,
        current,
        togglePlay,
        resetSimulation,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) throw new Error("useSimulation must be inside SimulationProvider");
  return ctx;
}
