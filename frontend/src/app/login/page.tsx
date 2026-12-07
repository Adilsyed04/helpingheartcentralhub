"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Authentication is not connected yet."
    );
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <section className="hidden lg:flex flex-col justify-between bg-linear-to-br from-primary to-secondary p-16 text-white">
        <Image
          src="/logo.png"
          alt="Helping Heart"
          width={310}
          height={82}
          className="object-contain"
        />

        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Helping Heart
            <br />
            Central Hub
          </h1>

          <p className="mt-6 text-lg text-accent-light max-w-md">
            Connecting our chapters and simplifying
            monthly reporting in one central platform.
          </p>
        </div>

        <p className="text-sm text-accent-light">
          Helping Heart Charitable Foundation
        </p>
      </section>

      <section className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md rounded-xl border border-border bg-white p-8 md:p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-primary">
            Welcome back
          </h2>

          <p className="mt-2 mb-8 text-muted">
            Sign in to your chapter account.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-semibold"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.org"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-border px-4 py-3"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-semibold"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-lg border border-border px-4 py-3 pr-12"
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              <div className="mt-3 text-right">
                <button
                  type="button"
                  disabled
                  className="text-sm font-medium text-brand"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {message && (
              <p
                role="status"
                className="rounded-lg bg-accent-light p-3 text-sm text-primary"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-hover transition-colors"
            >
              Sign in
            </button>
          </form>

          <p className="mt-8 border-t border-border pt-6 text-center text-xs text-muted">
            Need access? Contact your chapter administrator.
          </p>

          {process.env.NODE_ENV === "development" && (
            <Link
              href="/dashboard"
              className="mt-5 block text-center text-sm font-semibold text-brand underline"
            >
              Preview dashboard (development only)
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}