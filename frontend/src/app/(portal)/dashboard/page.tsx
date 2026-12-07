import Link from "next/link";
import {
  Plus,
  FileCheck,
  FileText,
  ArrowRight,
} from "lucide-react";

import ReportTable from "@/components/report-table";
import { previewReports } from "@/lib/preview-data";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">
            Chapter overview
          </h1>

          <p className="mt-2 text-sm text-muted">
            Manage your chapter&apos;s monthly reporting.
          </p>
        </div>

        <button
          disabled
          title="Report submission is not available yet"
          className="flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          <Plus size={18} />
          Create report
        </button>
      </div>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Reports submitted
            </p>

            <FileCheck
              size={23}
              className="text-brand"
            />
          </div>

          <p className="mt-5 text-4xl font-bold text-primary">
            —
          </p>

          <p className="mt-2 text-sm text-muted">
            This calendar year
          </p>
        </div>

        <div className="rounded-xl border border-border bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Current report
            </p>

            <FileText
              size={23}
              className="text-brand"
            />
          </div>

          <p className="mt-5 text-4xl font-bold text-primary">
            —
          </p>

          <p className="mt-2 text-sm text-muted">
            Current reporting month
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="text-xl font-semibold text-primary">
              Recent reports
            </h2>

            <p className="mt-1 text-xs text-muted">
              Illustrative report data
            </p>
          </div>

          <Link
            href="/reports"
            className="flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            View all reports
            <ArrowRight size={16} />
          </Link>
        </div>

        <ReportTable reports={previewReports.slice(0, 3)} />
      </section>
    </div>
  );
}