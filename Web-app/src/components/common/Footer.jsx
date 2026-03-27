import { HeartPulse } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/50">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-10">
        <p className="flex items-center gap-2">
          <HeartPulse size={15} className="text-medicalBlue" />
          EyeScan AI • Frontend Experience Layer
        </p>
        <p>Privacy-first diagnostics • Research and education focused</p>
      </div>
    </footer>
  );
}
