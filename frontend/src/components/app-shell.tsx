"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Monthly Reports",
    href: "/reports",
    icon: FileText,
  },
];

export default function AppShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-secondary p-6 text-white transition-transform lg:translate-x-0 ${
          menuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Image
            src="/logo.png"
            alt="Helping Heart"
            width={207}
            height={55}
            className="object-contain"
          />

          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className="mt-12 space-y-2"
        >
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium ${
                  active
                    ? "bg-brand text-white"
                    : "text-accent-light hover:bg-primary"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/login"
          className="mt-auto flex items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-primary"
        >
          <LogOut size={20} />
          Sign out of preview
        </Link>
      </aside>

      <div className="lg:ml-64">
        <header className="flex min-h-20 items-center justify-between border-b border-border bg-white px-5 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="lg:hidden"
            >
              <Menu size={24} />
            </button>

            <span className="font-semibold text-primary">
              Helping Heart Central Hub
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light font-semibold">
              U
            </div>

            <div>
              <p className="text-sm font-semibold">
                Preview user
              </p>
              <p className="text-xs text-muted">
                Chapter role
              </p>
            </div>
          </div>
        </header>

        <div className="border-b border-border bg-accent-light px-5 py-2 text-xs text-muted lg:px-10">
          Development preview — backend not connected
        </div>

        <main className="p-5 lg:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}