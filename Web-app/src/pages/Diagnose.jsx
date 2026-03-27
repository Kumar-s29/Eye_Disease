import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import UploadZone from "../components/upload/UploadZone";
import ImagePreview from "../components/upload/ImagePreview";
import AnimatedButton from "../components/common/AnimatedButton";
import AnimatedTabs from "../components/ui/AnimatedTabs";
import GlassCard from "../components/ui/GlassCard";
import useFileUpload from "../hooks/useFileUpload";
import { runDiagnosis, saveHistory } from "../utils/api";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.readAsDataURL(file);
  });
}

const tabs = [
  { value: "anemia", label: "Detect Anemia" },
  { value: "jaundice", label: "Detect Jaundice" },
];

const exampleImages = {
  anemia: [
    {
      src: "/examples/conjunctiva-good.svg",
      title: "Good Conjunctiva Sample",
      description:
        "Lower eyelid pulled down gently with clear conjunctiva area.",
      good: true,
    },
    {
      src: "/examples/poor-quality.svg",
      title: "Poor Quality Sample",
      description:
        "Avoid blur, heavy shadows, and partially visible eye region.",
      good: false,
    },
  ],
  jaundice: [
    {
      src: "/examples/sclera-good.svg",
      title: "Good Sclera Sample",
      description: "White eye region centered with balanced natural lighting.",
      good: true,
    },
    {
      src: "/examples/poor-quality.svg",
      title: "Poor Quality Sample",
      description: "Avoid strong color cast, reflections, and low sharpness.",
      good: false,
    },
  ],
};

const captureRules = {
  anemia: [
    "Show the lower eyelid (conjunctiva) clearly; avoid eyelashes covering the area.",
    "Use bright natural or white light; avoid yellow-tinted indoor lighting.",
    "Keep the camera 10-20 cm away and hold steady to avoid blur.",
    "Do not use beauty filters or color enhancement modes.",
  ],
  jaundice: [
    "Capture the white eye region (sclera) with the eye fully open and centered.",
    "Use neutral lighting and avoid warm/yellow lighting that alters sclera color.",
    "Avoid reflections from glasses, flash hotspots, and deep shadows.",
    "Keep focus locked on the eye and upload the highest available resolution.",
  ],
};

export default function Diagnose() {
  const [mode, setMode] = useState("anemia");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { file, preview, progress, error, onFile } = useFileUpload();

  const onDiagnose = async () => {
    if (!file || isLoading) return;

    setIsLoading(true);
    try {
      const result = await runDiagnosis({ file, mode });
      const persistentImage = await fileToDataUrl(file);
      const payload = {
        ...result,
        image: persistentImage,
      };
      saveHistory(payload);
      navigate("/results", { state: payload });
    } finally {
      setIsLoading(false);
    }
  };

  const instruction =
    mode === "anemia"
      ? "Upload a conjunctiva (lower eyelid) image to screen for anemia."
      : "Upload a sclera (white eye region) image to screen for jaundice.";

  const activeExamples = exampleImages[mode];
  const activeRules = captureRules[mode];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="space-y-3 text-center">
        <h2 className="text-3xl font-bold text-slate-900">
          Diagnostic Workspace
        </h2>
        <p className="text-slate-600">
          Premium AI image workflow for rapid screening.
        </p>
      </div>

      <div className="flex justify-center">
        <AnimatedTabs tabs={tabs} activeTab={mode} onChange={setMode} />
      </div>

      <GlassCard className="space-y-5">
        <p className="text-sm font-medium text-slate-700">{instruction}</p>
        <UploadZone onFile={onFile} progress={progress} />
        <ImagePreview src={preview} />
        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <AnimatedButton
          onClick={onDiagnose}
          className="w-full justify-center"
          disabled={!file || isLoading}
        >
          {isLoading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              Running AI analysis...
            </span>
          ) : (
            "Analyze Image"
          )}
        </AnimatedButton>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="text-xl font-semibold text-slate-900">
            Example Images
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Use these as references before uploading your image.
          </p>

          <div className="mt-4 grid gap-4">
            {activeExamples.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white/70"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-36 w-full object-cover"
                />
                <div className="p-3">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                    {item.good ? (
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    ) : (
                      <AlertTriangle size={16} className="text-red-600" />
                    )}
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-semibold text-slate-900">
            Rules for Better Detection
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Following these rules improves prediction consistency.
          </p>

          <ul className="mt-4 space-y-3">
            {activeRules.map((rule) => (
              <li
                key={rule}
                className="flex gap-3 rounded-xl bg-white/65 p-3 text-sm text-slate-700"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-medicalBlue"
                />
                {rule}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
