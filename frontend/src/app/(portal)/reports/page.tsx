"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";

import ReportTable from "@/components/report-table";
import { previewReports } from "@/lib/preview-data";

export default function ReportsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredReports = previewReports.filter(
    (report) => {
      const matchesSearch = report.month
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesStatus =
        status === "All" || report.status === status;

      return matchesSearch && matchesStatus;
    }
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">
            Monthly reports
          </h1>

          <p className="mt-2 text-sm text-muted">
            Find, edit and view your chapter&apos;s monthly reports.
          </p>
        </div>

        <button
          disabled
          title="Report creation is not available yet"
          className="flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          <Plus size={18} />
          Create report
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="flex flex-col gap-4 p-6 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              aria-label="Search reports"
              placeholder="Search by month or year"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="w-full rounded-lg border border-border py-3 pl-10 pr-4 text-sm"
            />
          </div>

          <select
            aria-label="Filter by report status"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value)
            }
            className="rounded-lg border border-border bg-white px-4 py-3 text-sm"
          >
            <option value="All">All statuses</option>
            <option value="Draft">Draft</option>
            <option value="Submitted">Submitted</option>
            <option value="Reviewed">Reviewed</option>
          </select>
        </div>

        <ReportTable reports={filteredReports} />

        <div className="border-t border-border px-6 py-4 text-xs text-muted">
          Showing {filteredReports.length} of{" "}
          {previewReports.length} preview reports
        </div>
      </section>
    </div>
  );
}