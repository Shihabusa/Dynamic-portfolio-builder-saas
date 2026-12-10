import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getPortfolioByUserId } from "@/lib/portfolio";
import { getSessionUser } from "@/lib/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard");

  const record = await getPortfolioByUserId(user.id);
  if (!record) redirect("/claim-username");

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";

  return <DashboardShell initial={record} user={user} siteOrigin={`${proto}://${host}`} />;
}
