import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-ink-muted">
            Turn your CV into a live portfolio website in minutes.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
          <a href="/#how-it-works" className="hover:text-ink">
            How it works
          </a>
          <a href="/#themes" className="hover:text-ink">
            Themes
          </a>
          <Link href="/alex-rivera" className="hover:text-ink">
            Live demo
          </Link>
          <Link href="/login" className="hover:text-ink">
            Log in
          </Link>
          <Link href="/signup" className="hover:text-ink">
            Get started
          </Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-ink-muted lg:px-8">
          <span>© {new Date().getFullYear()} Vitae. All rights reserved.</span>
          <span>Made for people who would rather build things than websites about themselves.</span>
        </div>
      </div>
    </footer>
  );
}
