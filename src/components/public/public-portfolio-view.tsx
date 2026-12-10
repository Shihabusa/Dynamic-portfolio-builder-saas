import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { PortfolioTheme } from "@/components/themes/shared";
import { PrintButton } from "@/components/public/print-button";
import type { PortfolioRecord } from "@/lib/portfolio";
import { ensureHttpUrl } from "@/lib/format";

export function PublicPortfolioView({ record }: { record: PortfolioRecord }) {
  const b = record.basic_info;
  const name = b.full_name.trim() || record.username;
  const sameAs = [b.socials.github, b.socials.linkedin, b.socials.twitter, b.socials.website]
    .map((u) => u.trim())
    .filter(Boolean)
    .map(ensureHttpUrl);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: b.title || undefined,
    email: b.email || undefined,
    telephone: b.phone || undefined,
    homeLocation: b.location ? { "@type": "Place", name: b.location } : undefined,
    url: `/${record.username}`,
    image: b.avatar_url || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    knowsAbout: record.skills.map((s) => s.name).filter(Boolean),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <div className="no-print fixed right-4 top-4 z-40 flex items-center gap-2 rounded-full border border-line bg-white/90 p-1.5 pr-2 shadow-float backdrop-blur">
        <PrintButton />
        <span className="h-5 w-px bg-line" />
        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-ink-soft transition hover:text-ink"
        >
          <LogoMark size={16} />
          Made with Vitae
        </Link>
      </div>

      <PortfolioTheme data={record} />
    </div>
  );
}
