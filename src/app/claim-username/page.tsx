import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { ClaimUsernameForm } from "@/components/auth/claim-username-form";
import { getPortfolioByUserId } from "@/lib/portfolio";
import { getSessionUser } from "@/lib/session";
import type { SafeUser } from "@/lib/users";

export const metadata = { title: "Claim your username" };

export default async function ClaimUsernamePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/claim-username");
  const existing = await getPortfolioByUserId(user.id);
  if (existing) redirect("/dashboard");

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";

  return (
    <main className="grain relative flex min-h-dvh flex-col">
      <div className="dotted-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_50%_at_50%_40%,black,transparent)]" />
      <div className="relative flex h-16 items-center border-b border-line/70 px-5 lg:px-8">
        <Logo />
      </div>
      <div className="relative grid flex-1 place-items-center px-5 py-12">
        <div className="w-full max-w-lg">
          <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-ink-muted">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink font-sans text-[11px] tracking-normal text-white">
              1
            </span>
            One quick step before your dashboard
          </div>
          <div className="card p-6 sm:p-8">
            <h1 className="font-display text-4xl">Claim your username</h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              This becomes your public link. It&apos;s lowercase, alphanumeric and
              can&apos;t contain spaces.
            </p>
            <div className="mt-6">
              <ClaimUsernameForm
                user={user as SafeUser}
                siteOrigin={`${proto}://${host}`}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
