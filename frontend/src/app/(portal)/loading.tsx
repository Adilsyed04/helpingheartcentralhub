export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="animate-pulse space-y-6"
    >
      <div className="h-8 w-56 rounded bg-accent-light" />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="h-32 rounded-xl bg-accent-light" />
        <div className="h-32 rounded-xl bg-accent-light" />
      </div>

      <div className="h-64 rounded-xl bg-accent-light" />
    </div>
  );
}