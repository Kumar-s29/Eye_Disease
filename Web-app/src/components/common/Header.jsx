import { motion } from "framer-motion";
import { Eye, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/diagnose", label: "Diagnose" },
  { to: "/results", label: "Results" },
  { to: "/history", label: "History" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-medicalBlue to-aiPurple text-white">
            <Eye size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">EyeScan AI</p>
            <h1 className="text-lg font-bold text-slate-900">
              AI Healthcare Vision
            </h1>
          </div>
        </NavLink>

        <nav className="glass hidden items-center gap-1 rounded-2xl px-2 py-2 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {({ isActive }) => (
                <motion.span
                  whileHover={{ y: -1 }}
                  className={`inline-flex rounded-xl px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-gradient-to-br from-medicalBlue to-aiPurple text-white"
                      : "text-slate-600 hover:bg-white/70"
                  }`}
                >
                  {item.label}
                </motion.span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 text-sm text-medicalBlue md:flex">
          <Sparkles size={16} />
          Premium AI Diagnostics
        </div>
      </div>
    </header>
  );
}
