export default function GlassCard({ className = "", children }) {
  return (
    <div
      className={`glass rounded-3xl border border-white/50 p-6 ${className}`}
    >
      {children}
    </div>
  );
}
