import type { ReportStatus } from "@/lib/types";

const styles: Record<ReportStatus, string> = {
  Draft: "bg-amber-100 text-amber-800",
  Submitted: "bg-accent-light text-primary",
  Reviewed: "bg-green-100 text-green-800",
};

export default function StatusBadge({
  status,
}: {
  status: ReportStatus;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}