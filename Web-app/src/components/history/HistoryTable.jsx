import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";

export default function HistoryTable({ records }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortDesc, setSortDesc] = useState(true);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return records
      .filter((row) =>
        filter === "all" ? true : row.disease.toLowerCase() === filter,
      )
      .filter((row) => {
        return (
          row.prediction.toLowerCase().includes(q) ||
          row.disease.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const aT = new Date(a.timestamp).getTime();
        const bT = new Date(b.timestamp).getTime();
        return sortDesc ? bT - aT : aT - bT;
      });
  }, [records, query, filter, sortDesc]);

  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="border-b border-slate-200/80 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search prediction..."
              className="rounded-xl border border-slate-200 bg-white px-9 py-2 text-sm outline-none focus:border-medicalBlue"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Tests</option>
              <option value="anemia">Anemia</option>
              <option value="jaundice">Jaundice</option>
            </select>
            <button
              onClick={() => setSortDesc((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <ArrowUpDown size={14} />
              Sort
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Disease</th>
              <th className="px-4 py-3">Prediction</th>
              <th className="px-4 py-3">Confidence</th>
              <th className="px-4 py-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  {row.image ? (
                    <img
                      src={row.image}
                      alt="History thumbnail"
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="text-slate-400">N/A</span>
                  )}
                </td>
                <td className="px-4 py-3 font-medium">{row.disease}</td>
                <td className="px-4 py-3">{row.prediction}</td>
                <td className="px-4 py-3 font-semibold text-medicalBlue">
                  {row.confidence}%
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {new Date(row.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!filtered.length && (
        <p className="p-6 text-center text-sm text-slate-500">
          No history records found.
        </p>
      )}
    </div>
  );
}
