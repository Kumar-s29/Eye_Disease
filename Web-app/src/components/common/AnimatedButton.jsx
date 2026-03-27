import { motion } from "framer-motion";

const styles = {
  primary:
    "from-medicalBlue to-aiPurple text-white shadow-[0_14px_34px_rgba(37,99,235,0.38)]",
  secondary:
    "from-white to-slate-100 text-slate-800 border border-slate-200 shadow-[0_12px_24px_rgba(15,23,42,0.1)]",
};

export default function AnimatedButton({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br px-6 py-3 font-semibold ${styles[variant]} ${className}`}
      {...props}
    >
      <motion.span
        className="pointer-events-none absolute -left-12 top-0 h-full w-10 bg-white/25"
        initial={{ x: -40, opacity: 0 }}
        whileHover={{ x: 300, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
