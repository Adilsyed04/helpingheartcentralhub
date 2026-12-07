import type { Report } from "@/lib/types";
import StatusBadge from "@/components/status-badge";

export default function ReportTable({
  reports,
}: {
  reports: Report[];
}) {
  if (reports.length === 0) {
    return (
      <div className="p-12 text-center">
        <p className="font-semibold text-primary">
          No reports found
        </p>

        <p className="mt-2 text-sm text-muted">
          There are no reports matching your selection.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-152 text-left">
        <thead className="border-b border-border bg-background">
          <tr>
            <th scope="col" className="px-6 py-4 text-xs font-semibold text-muted">
              REPORTING MONTH
            </th>

            <th scope="col" className="px-6 py-4 text-xs font-semibold text-muted">
              STATUS
            </th>

            <th scope="col" className="px-6 py-4 text-xs font-semibold text-muted">
              LAST UPDATED
            </th>

            <th scope="col" className="px-6 py-4 text-xs font-semibold text-muted">
              ACTION
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {reports.map((report) => (
            <tr
              key={report.id}
              className="hover:bg-background"
            >
              <td className="px-6 py-5 text-sm font-medium">
                {report.month}
              </td>

              <td className="px-6 py-5">
                <StatusBadge status={report.status} />
              </td>

              <td className="px-6 py-5 text-sm text-muted">
                {report.updatedAt}
              </td>

              <td className="px-6 py-5">
                <button
                  disabled
                  title="Report editor is not connected yet"
                  className="text-sm font-semibold text-brand"
                >
                  {report.status === "Draft"
                    ? "Edit"
                    : "View"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}