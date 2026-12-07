import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AppShell from "@/components/app-shell";

export default function PortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (process.env.NODE_ENV !== "development") {
    redirect("/login");
  }

  return <AppShell>{children}</AppShell>;
}