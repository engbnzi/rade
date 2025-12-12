import React from "react";

export default function ThreatBadge({ severity }) {
  // Normalize safely
  const sev = typeof severity === "string" ? severity.toLowerCase() : "unknown";

  let color = "bg-gray-500";

  switch (sev) {
    case "low":
      color = "bg-green-600";
      break;
    case "medium":
      color = "bg-yellow-500";
      break;
    case "high":
      color = "bg-orange-600";
      break;
    case "critical":
      color = "bg-red-700";
      break;
    default:
      color = "bg-gray-500";
  }

  return (
    <span className={`px-3 py-1 text-white text-xs font-bold rounded-lg ${color}`}>
      {typeof severity === "string" ? severity.toUpperCase() : "N/A"}
    </span>
  );
}
