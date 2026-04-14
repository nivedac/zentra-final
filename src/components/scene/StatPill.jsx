export default function StatPill({ label, value }) {
  return (
    <div className="glass-border rounded-full bg-white/5 px-4 py-3 backdrop-blur-sm">
      <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">{label}</p>
      <p className="mt-1 text-lg font-semibold text-textPrimary">{value}</p>
    </div>
  );
}
