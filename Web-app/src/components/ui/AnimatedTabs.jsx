import { motion } from "framer-motion";

export default function AnimatedTabs({ tabs, activeTab, onChange }) {
  return (
    <div className="glass inline-flex rounded-2xl p-1">
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className="relative rounded-xl px-4 py-2 text-sm font-semibold"
          >
            {isActive && (
              <motion.span
                layoutId="active-tab-pill"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-medicalBlue to-aiPurple"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span
              className={`relative z-10 ${isActive ? "text-white" : "text-slate-600"}`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
