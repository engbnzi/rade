import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SimulationProvider } from "./context/SimulationContext";

import RealTime from "./pages/RealTime";
import ThreatActivity from "./pages/ThreatActivity";
import NotableEvents from "./pages/NotableEvents";

import IncidentReview from "./pages/IncidentReview";
import IncidentDetails from "./pages/IncidentDetails";

import SOAR from "./pages/SOAR";
import AutoEncoder from "./pages/AutoEncoder";

import Mitre from "./pages/Mitre";   // 🔥 NEW — MITRE PAGE

function App() {
  return (
    <SimulationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RealTime />} />

          {/* Threat Intel */}
          <Route path="/threat-activity" element={<ThreatActivity />} />
          <Route path="/notable-events" element={<NotableEvents />} />

          {/* Incidents */}
          <Route path="/incident-review" element={<IncidentReview />} />
          <Route path="/incident/:id" element={<IncidentDetails />} />

          {/* ML & Automation */}
          <Route path="/soar" element={<SOAR />} />
          <Route path="/autoencoder" element={<AutoEncoder />} />

          {/* MITRE ATT&CK */}
          <Route path="/mitre" element={<Mitre />} />
        </Routes>
      </BrowserRouter>
    </SimulationProvider>
  );
}

export default App;
