import Link from "next/link";
import { ArrowRight, Lock, Sparkles } from "lucide-react";
import { demoPortfolio } from "@/lib/demo-data";
import { PortfolioTheme } from "@/components/themes/shared";
import { buttonClass } from "@/components/ui/button";
import { LiveDot } from "./site-header";

export function Hero() {
  return (
    <section className="grain relative overflow-hidden">
      <div className="dotted-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-soft">
            <span className="text-accent">●</span> CV in. Live site out.
          </p>
          <h1 className="mt-6 font-display text-[3.1rem] leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
            Turn your CV into a{" "}
            <span className="relative whitespace-nowrap italic text-accent">
              live portfolio
              <svg
                viewBox="0 0 200 12"
                className="absolute -bottom-1 left-0 h-3 w-full text-accent/40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9C60 2 140 2 198 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            in minutes.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
            Vitae gives you a structured dashboard for your experience, skills and
            projects, a real-time preview, and a one-click{" "}
            <strong className="font-semibold text-ink">Go Live</strong> button. No code,
            no hosting, no design skills.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/signup" className={buttonClass({ variant: "primary", size: "lg" })}>
              Get started — it&apos;s free
              <ArrowRight size={18} />
            </Link>
            <Link href="/login" className={buttonClass({ variant: "secondary", size: "lg" })}>
              Log in
            </Link>
          </div>
          <Link
            href="/alex-rivera"
            className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-ink-soft transition hover:text-ink"
          >
            <LiveDot />
            See a live portfolio
            <span className="rounded-md border border-line bg-white px-2 py-0.5 font-mono text-[12px] text-ink">
              vitae.site/alex-rivera
            </span>
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">
          {/* Paper CV */}
          <div className="absolute -left-4 top-10 z-0 hidden w-[250px] -rotate-6 rounded-xl border border-line bg-white p-5 shadow-float md:block lg:-left-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink-muted">
              Curriculum Vitae
            </p>
            <div className="mt-4 h-3.5 w-28 rounded-sm bg-ink/85" />
            <div className="mt-2 h-2 w-20 rounded-sm bg-line-strong" />
            <div className="mt-6 space-y-1.5">
              {[92, 100, 84, 96, 70].map((w, i) => (
                <div key={i} className="h-1.5 rounded-sm bg-line" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-5 h-2 w-16 rounded-sm bg-ink/70" />
            <div className="mt-3 space-y-1.5">
              {[100, 88, 94, 60].map((w, i) => (
                <div key={i} className="h-1.5 rounded-sm bg-line" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2 py-1 text-[11px] font-semibold text-accent-deep">
              <Sparkles size={12} /> Structured in seconds
            </div>
          </div>

          <div className="absolute left-[228px] top-[190px] z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-float md:flex lg:left-[240px]">
            <ArrowRight size={18} />
          </div>

          {/* Browser window with real theme */}
          <div className="relative z-10 ml-auto w-full overflow-hidden rounded-2xl border border-line bg-white shadow-float md:w-[520px] lg:w-[470px]">
            <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f26b5e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f5bf4f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#59c36a]" />
              <div className="mx-auto flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1 text-[11px] text-ink-soft">
                <Lock size={10} />
                vitae.site/alex-rivera
              </div>
            </div>
            <div className="h-[420px] overflow-hidden bg-[#0f1217]">
              <div className="w-[420px] origin-top-left scale-[0.9] sm:w-[1000px] sm:scale-[0.47]">
                <PortfolioTheme data={demoPortfolio} />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 right-6 z-20 flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold shadow-card">
            <LiveDot />
            Live now · edits appear instantly
          </div>
        </div>
      </div>
    </section>
  );
}
