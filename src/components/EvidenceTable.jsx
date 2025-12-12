import { Link } from "react-router-dom";

function EvidenceTable({ data }) {
  return (
    <table className="w-full text-left text-gray-300 text-sm">
      <thead className="border-b border-gray-600">
        <tr>
          <th className="py-2">ID</th>
          <th className="py-2">Label</th>
          <th className="py-2">Threat</th>
          <th className="py-2">Timestamp</th>
          <th className="py-2">Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((ev, i) => {
          const isAttack = ev.label === "ATTACK";
          const rowColor = isAttack ? "text-red-400" : "text-green-400";

          return (
            <tr
              key={i}
              className="border-b border-gray-700 hover:bg-gray-700/20"
            >
              <td className="py-2 font-mono">
                {ev.evidence_id ? ev.evidence_id.substring(0, 8) + "..." : "N/A"}
              </td>

              <td className={`py-2 font-bold ${rowColor}`}>{ev.label}</td>

              <td className="py-2">
                {ev.threat_score !== undefined
                  ? ev.threat_score.toFixed(3)
                  : "N/A"}
              </td>

              <td className="py-2 text-xs">{ev.timestamp}</td>

              <td className="py-2">
                {ev.evidence_id ? (
                  <Link
                    to={`/evidence/${ev.evidence_id}`}
                    className="px-3 py-1 bg-cyan-600 hover:bg-cyan-700 rounded"
                  >
                    View
                  </Link>
                ) : (
                  "N/A"
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default EvidenceTable;
