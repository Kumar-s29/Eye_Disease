import { motion } from "framer-motion";

export default function GradCamOverlay({
  baseImage,
  heatmap,
  show,
  confidence,
  prediction,
}) {
  if (!baseImage) return null;

  if (show && heatmap) {
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-700">Detection Result</p>
        <motion.img
          src={heatmap}
          alt="AI detection result"
          className="h-72 w-full rounded-3xl border border-slate-200 bg-black object-contain"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        />
        <p className="text-sm font-medium text-slate-700">
          {prediction || "Prediction"} | Score:{" "}
          {Number(confidence ?? 0).toFixed(2)}%
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl">
      <img
        src={baseImage}
        alt="Original eye"
        className="h-72 w-full object-cover"
      />
      {show && !heatmap && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-red-400/30 via-yellow-300/20 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.35 }}
        />
      )}
    </div>
  );
}
