import Link from "next/link";
import {
  AtSign,
  MonitorSmartphone,
  PenLine,
  Printer,
  RefreshCw,
  Rocket,
  Lock,
  Link2,
} from "lucide-react";
import { THEMES, THEME_META } from "@/lib/validation";
import { ThemeSwatch } from "@/components/themes/theme-swatch";
import { buttonClass } from "@/components/ui/button";

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {body && <p className="mt-4 text-base leading-7 text-ink-soft">{body}</p>}
    </div>
  );
}

const STEPS = [
  {
    n: "01",
    icon: Link2,
    title: "Claim your link",
    body: "Sign up and pick a username. Your portfolio lives at vitae.site/yourname — no domains, no hosting, no DNS.",
  },
  {
    n: "02",
    icon: PenLine,
    title: "Fill in your CV",
    body: "Add experience, education, skills and projects in a structured editor. The preview on the right updates as you type.",
  },
  {
    n: "03",
    icon: Rocket,
    title: "Go live in one click",
    body: "Publish with a single click and share your link. Every change you save afterwards appears on your live site instantly.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="How it works"
        title="From CV to live site in three steps"
        body="Everything lives in one dashboard. You focus on the content — Vitae handles layout, hosting and the live URL."
      />
      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className="relative rounded-2xl border border-line bg-white p-7 shadow-card transition hover:-translate-y-0.5"
          >
            <span className="font-display text-5xl leading-none text-line-strong">{step.n}</span>
            <div className="mt-6 grid h-10 w-10 place-items-center rounded-xl bg-ink text-white">
              <step.icon size={18} />
            </div>
            <h3 className="mt-5 text-lg font-bold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ThemesSection() {
  return (
    <section id="themes" className="border-y border-line bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Themes"
            title="Three templates. Zero design work."
            body="Switch themes any time from the dashboard — your content stays the same, only the presentation changes."
          />
          <p className="text-sm text-ink-muted lg:max-w-xs">
            Built responsive, accessible and print-ready. Each theme handles mobile, tablet and desktop on its own.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {THEMES.map((id) => (
            <article
              key={id}
              className="rounded-2xl border border-line bg-paper p-4 shadow-card transition hover:-translate-y-0.5"
            >
              <ThemeSwatch theme={id} />
              <div className="px-1 pb-1 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {THEME_META[id].tagline}
                </p>
                <h3 className="mt-1 text-lg font-bold text-ink">{THEME_META[id].name}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-soft">{THEME_META[id].description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: MonitorSmartphone,
    title: "Real-time preview",
    body: "See your portfolio render as you type — desktop and mobile widths — before anyone else does.",
  },
  {
    icon: Rocket,
    title: "One-click publishing",
    body: "Go Live publishes your site to your own URL instantly. Take it offline again whenever you want.",
  },
  {
    icon: AtSign,
    title: "Your own username",
    body: "Claim a clean link like vitae.site/alex-rivera. Availability is checked as you type.",
  },
  {
    icon: Printer,
    title: "Print-ready CV",
    body: "A Download CV button turns any theme into a tidy paper résumé using print styles.",
  },
  {
    icon: Lock,
    title: "Private until published",
    body: "Drafts are for your eyes only. Unpublished portfolios return a clean not-found page to visitors.",
  },
  {
    icon: RefreshCw,
    title: "Edits go live instantly",
    body: "Once live, saved changes appear on your public URL immediately — no rebuild, no redeploy.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Features"
        title="Everything a portfolio needs, nothing it doesn't"
      />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="bg-white p-7">
            <div className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-paper text-ink">
              <feature.icon size={18} />
            </div>
            <h3 className="mt-5 text-base font-bold text-ink">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{feature.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
      <div className="grain relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center text-white sm:px-12 lg:py-24">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60">
            Ready when you are
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
            Your next role is one link away.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/70">
            Create your portfolio in minutes, keep it updated forever, and share one
            link for your CV, your projects and your story.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/signup"
              className={buttonClass({
                variant: "accent",
                size: "lg",
                className: "bg-accent hover:bg-accent-deep",
              })}
            >
              Create your portfolio
            </Link>
            <Link
              href="/login"
              className={buttonClass({
                size: "lg",
                className:
                  "border border-white/20 bg-white/5 text-white hover:bg-white/10",
              })}
            >
              Log in
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/50">
            Free to start · No credit card · Publish with one click
          </p>
        </div>
      </div>
    </section>
  );
}
