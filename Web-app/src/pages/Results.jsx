import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lightbulb, WandSparkles } from "lucide-react";
import AnimatedButton from "../components/common/AnimatedButton";
import GradCamOverlay from "../components/results/GradCamOverlay";
import ResultCard from "../components/results/ResultCard";
import GlassCard from "../components/ui/GlassCard";

const tips = [
  "Eat iron-rich foods such as spinach, legumes, and lean protein.",
  "Consult healthcare professionals for clinical confirmation.",
  "Maintain hydration and balanced sleep cycles for better recovery.",
];

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [showExplanation, setShowExplanation] = useState(true);

  const result = useMemo(
    () =>
      state || {
        disease: "Anemia",
        prediction: "Anemia Detected",
        confidence: 87,
        severity: "Moderate",
        heatmap: null,
        image: "",
        timestamp: new Date().toISOString(),
      },
    [state],
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">
            Prediction Results
          </h2>
          <p className="text-slate-600">Disease tested: {result.disease}</p>
        </div>
        <AnimatedButton
          onClick={() => navigate("/diagnose")}
          variant="secondary"
        >
          New Diagnosis
        </AnimatedButton>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ResultCard result={result} />

        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">
              AI Explainability
            </h3>
            {result.heatmap ? (
              <button
                onClick={() => setShowExplanation((prev) => !prev)}
                className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700"
              >
                {showExplanation ? "Show Original" : "Show Detection Result"}
              </button>
            ) : null}
          </div>
          <p className="text-xs text-slate-500">
            {result.heatmap
              ? "Detection result is shown by default, similar to the Streamlit output."
              : "Detection overlay is unavailable for this result, so the original image is shown."}
          </p>
          <GradCamOverlay
            baseImage={result.image}
            heatmap={result.heatmap}
            show={showExplanation}
            confidence={result.confidence}
            prediction={result.prediction}
          />
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-slate-900">
          <WandSparkles size={18} className="text-medicalBlue" />
          Health Tips
        </h3>
        <div className="grid gap-3 md:grid-cols-3">
          {tips.map((tip) => (
            <div
              key={tip}
              className="rounded-2xl bg-white/70 p-4 text-sm text-slate-700"
            >
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-medicalBlue">
                <Lightbulb size={14} />
                Recommendation
              </p>
              {tip}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
