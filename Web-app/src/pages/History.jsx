import { useMemo } from "react";
import HistoryTable from "../components/history/HistoryTable";
import { getHistory } from "../utils/api";

export default function History() {
  const records = useMemo(() => getHistory(), []);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">
          Prediction History
        </h2>
        <p className="mt-1 text-slate-600">
          Search, sort, and filter session-based diagnostics.
        </p>
      </div>
      <HistoryTable records={records} />
    </div>
  );
}
