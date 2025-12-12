import React from "react";

export default function SoarBadge({ action }) {
  const val = typeof action === "string" ? action.toUpperCase() : "NONE";

  let color = "bg-gray-600";

  switch (val) {
    case "ALLOW":
      color = "bg-green-700";
      break;
    case "ALERT":
      color = "bg-yellow-600";
      break;
    case "BLOCK":
      color = "bg-red-700";
      break;
    default:
      color = "bg-gray-600";
  }

  return (
    <span className={`px-2 py-1 rounded text-xs font-bold text-white ${color}`}>
      {val}
    </span>
  );
}
