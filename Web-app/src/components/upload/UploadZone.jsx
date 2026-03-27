import { motion } from "framer-motion";
import { CloudUpload, ImagePlus } from "lucide-react";

export default function UploadZone({ onFile, progress }) {
  const onDrop = (event) => {
    event.preventDefault();
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) onFile(dropped);
  };

  return (
    <motion.label
      whileHover={{ y: -4 }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={onDrop}
      className="group glass relative block cursor-pointer rounded-3xl border border-dashed border-medicalBlue/40 p-8 text-center"
    >
      <input
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        capture="environment"
        className="hidden"
        onChange={(event) => onFile(event.target.files?.[0])}
      />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-medicalBlue to-medicalTeal text-white"
      >
        <CloudUpload size={26} />
      </motion.div>

      <h3 className="text-lg font-semibold text-slate-900">
        Drop eye image here
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Or click to browse from your device
      </p>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="h-full bg-gradient-to-r from-medicalBlue to-aiPurple"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        />
      </div>

      <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-500">
        <ImagePlus size={14} />
        Mobile camera upload supported
      </p>
    </motion.label>
  );
}
