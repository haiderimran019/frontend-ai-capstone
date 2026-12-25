export function StatusBadge({ ready }: { ready: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        ready ? "border-accent text-accent" : "border-border text-muted"
      }`}
    >
      {ready ? "Working" : "Planned"}
    </span>
  );
}
