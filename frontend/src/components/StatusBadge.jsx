const styles = {
  live: "bg-mint-light text-navy-dark",
  offline: "bg-slate/10 text-slate",
  warn: "bg-amber-light text-amber",
  down: "bg-coral-light text-coral",
};

export default function StatusBadge({ tone = "offline", children, pulse = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[tone]}`}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-current animate-pulse-dot" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}
