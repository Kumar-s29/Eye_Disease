import { motion } from "framer-motion";

export default function ImagePreview({ src }) {
  if (!src) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass overflow-hidden rounded-3xl"
    >
      <img
        src={src}
        alt="Uploaded eye preview"
        className="h-56 w-full object-cover"
      />
    </motion.div>
  );
}
