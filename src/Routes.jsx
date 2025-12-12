import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import EvidenceStory from "./pages/EvidenceStory";
import Evidence from "./pages/Evidence";
import EvidenceView from "./pages/EvidenceView";
import ThreatBrain from "./pages/ThreatBrain";
import RealTime from "./pages/RealTime";
import SystemHealth from "./pages/SystemHealth";
import SOAR from "./pages/SOAR";
import AutoEncoder from "./pages/AutoEncoder";

// الصفحات الجديدة على نمط Splunk
import ThreatActivity from "./pages/ThreatActivity";
import NotableEvents from "./pages/NotableEvents";
import IncidentReview from "./pages/IncidentReview";

export default function AppRoutes() {
  return (
    <Routes>
      {/* الصفحة الرئيسية → الريل تايم */}
      <Route path="/" element={<RealTime />} />

      <Route path="/story" element={<EvidenceStory />} />
      <Route path="/evidence" element={<Evidence />} />
      <Route path="/evidence/:id" element={<EvidenceView />} />

      <Route path="/threat-brain" element={<ThreatBrain />} />
      <Route path="/realtime" element={<RealTime />} />
      <Route path="/system-health" element={<SystemHealth />} />

      <Route path="/soar" element={<SOAR />} />
      <Route path="/autoencoder" element={<AutoEncoder />} />

      {/* Splunk-like security dashboards */}
      <Route path="/threat-activity" element={<ThreatActivity />} />
      <Route path="/notable-events" element={<NotableEvents />} />
      <Route path="/incident-review" element={<IncidentReview />} />
    </Routes>
  );
}
