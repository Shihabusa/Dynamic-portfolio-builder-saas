import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Logo } from "@/components/logo";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="flex h-16 items-center border-b border-line/70 px-5 lg:px-8">
        <Logo />
      </div>
      <div className="grid flex-1 place-items-center px-6 py-20">
        <div className="w-full max-w-xl text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-accent-soft text-accent">
            <FileQuestion size={32} />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-ink-muted">
            404
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-soft">
            The link may be outdated or mistyped. Head back home or create your own
            portfolio in minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className={buttonClass({ variant: "primary" })}>
              Back to home
            </Link>
            <Link href="/signup" className={buttonClass({ variant: "secondary" })}>
              Create your portfolio
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
