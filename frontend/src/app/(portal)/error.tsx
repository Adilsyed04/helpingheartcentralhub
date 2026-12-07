"use client";

import { AlertCircle } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-border bg-white p-10 text-center"
    >
      <AlertCircle
        size={40}
        className="mx-auto mb-4 text-red-600"
      />

      <h2 className="text-xl font-semibold text-primary">
        Something went wrong
      </h2>

      <p className="mt-2 text-sm text-muted">
        We were unable to load this page.
      </p>

      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
      >
        Try again
      </button>
    </div>
  );
}