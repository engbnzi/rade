import { useState } from "react";

function EvidenceFilters({ onFilter }) {
  const [label, setLabel] = useState("ALL");
  const [threatMin, setThreatMin] = useState("");
  const [threatMax, setThreatMax] = useState("");

  const apply = () => {
    onFilter({ label, threatMin, threatMax });
  };

  return (
    <div className="bg-[#1e293b] p-4 rounded-xl">
      <h2 className="text-xl font-semibold mb-4">Filters</h2>

      <div className="flex gap-6 flex-wrap">

        {/* Label Filter */}
        <div>
          <label className="block mb-1">Label</label>
          <select
            className="bg-[#0f172a] p-2 rounded"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          >
            <option value="ALL">ALL</option>
            <option value="ATTACK">ATTACK</option>
            <option value="NORMAL">NORMAL</option>
          </select>
        </div>

        {/* Threat Range */}
        <div>
          <label className="block mb-1">Threat Min</label>
          <input
            type="number"
            placeholder="0.0"
            className="bg-[#0f172a] p-2 rounded w-28"
            value={threatMin}
            onChange={(e) => setThreatMin(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1">Threat Max</label>
          <input
            type="number"
            placeholder="1.0"
            className="bg-[#0f172a] p-2 rounded w-28"
            value={threatMax}
            onChange={(e) => setThreatMax(e.target.value)}
          />
        </div>

        <button
          onClick={apply}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded h-10 mt-6"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export default EvidenceFilters;
