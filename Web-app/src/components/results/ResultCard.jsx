import { motion } from "framer-motion";
import { AlertCircle, BadgeCheck, Microscope } from "lucide-react";
import ConfidenceBar from "./ConfidenceBar";

export default function ResultCard({ result }) {
  const isPositive = /detected|positive|high|moderate/i.test(result.prediction);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
            Prediction
          </p>
          <h3 className="mt-1 text-2xl font-bold text-slate-900">
            {result.prediction}
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
            isPositive
              ? "bg-red-100 text-red-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {isPositive ? <AlertCircle size={14} /> : <BadgeCheck size={14} />}
          {isPositive ? "Attention Needed" : "Stable Indicator"}
        </span>
      </div>

      <ConfidenceBar value={result.confidence} />

      {result.severity && (
        <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
          <Microscope size={15} />
          Severity: {result.severity}
        </div>
      )}
    </motion.div>
  );
}
