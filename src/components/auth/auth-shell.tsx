import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { PortfolioTheme } from "@/components/themes/shared";
import { demoPortfolio } from "@/lib/demo-data";
import { LiveDot } from "@/components/landing/site-header";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex flex-col px-6 py-7 sm:px-10 lg:px-16">
        <Logo />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 text-[15px] leading-6 text-ink-soft">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="text-sm text-ink-muted">{footer}</p>
      </div>

      <aside className="relative hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-accent/20 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
            Why Vitae
          </p>
          <blockquote className="mt-6 font-display text-3xl leading-snug xl:text-4xl">
            “I pasted my CV on a Tuesday and had interviews booked by Friday. The
            link in my email signature does the talking now.”
          </blockquote>
          <p className="mt-6 text-sm text-white/70">Priya Natarajan · Data Analyst, Lisbon</p>
        </div>
        <div className="relative mt-12">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm">
            <LiveDot />
            <span className="text-white/80">vitae.site/priya</span>
          </div>
          <div className="mt-5 overflow-hidden rounded-xl border border-white/15 shadow-2xl">
            <div className="h-[340px] overflow-hidden">
              <div className="w-[880px] origin-top-left scale-[0.6]">
                <PortfolioTheme data={demoPortfolio} />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}
