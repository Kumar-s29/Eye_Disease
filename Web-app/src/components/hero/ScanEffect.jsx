import { motion } from "framer-motion";

export default function ScanEffect() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
      <motion.div
        className="scan-line absolute left-10 right-10 h-14 rounded-full bg-gradient-to-r from-transparent via-medicalTeal/55 to-transparent blur-lg"
        animate={{ top: ["15%", "72%", "15%"] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-6 top-1/2 h-[2px] w-[86%] bg-gradient-to-r from-transparent via-medicalBlue/70 to-transparent"
        animate={{ opacity: [0.2, 0.92, 0.2] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
