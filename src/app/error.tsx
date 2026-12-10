"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col">
      <div className="flex h-16 items-center border-b border-line/70 px-5 lg:px-8">
        <Logo />
      </div>
      <div className="grid flex-1 place-items-center px-6 py-20">
        <div className="w-full max-w-xl text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-danger-soft text-danger">
            <AlertTriangle size={32} />
          </div>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl">
            Something went wrong
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-soft">
            An unexpected error interrupted the page. Your saved work is safe — try
            again, or head back to the dashboard.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={reset}>Try again</Button>
            <Link href="/dashboard" className="inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:bg-paper">
              Go to dashboard
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
