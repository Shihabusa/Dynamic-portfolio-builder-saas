import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioByUsername } from "@/lib/portfolio";
import { PublicPortfolioView } from "@/components/public/public-portfolio-view";

/** Always render from the database so saved edits appear immediately. */
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const record = await getPortfolioByUsername(decodeURIComponent(username));
  if (!record || !record.isPublished) {
    return {
      title: "Portfolio not found",
      description: "This portfolio doesn't exist or hasn't been published yet.",
    };
  }
  const name = record.basic_info.full_name.trim() || record.username;
  const title = record.basic_info.title.trim()
    ? `${name} — ${record.basic_info.title.trim()}`
    : `${name} — Portfolio`;
  const description =
    record.basic_info.bio.trim().slice(0, 160) ||
    `View ${name}'s experience, projects and skills.`;
  return {
    title,
    description,
    alternates: { canonical: `/${record.username}` },
    openGraph: {
      title,
      description,
      type: "profile",
      images: record.basic_info.avatar_url
        ? [record.basic_info.avatar_url]
        : undefined,
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function PublicPortfolioPage({ params }: Props) {
  const { username } = await params;
  const record = await getPortfolioByUsername(decodeURIComponent(username));
  if (!record || !record.isPublished) notFound();
  return <PublicPortfolioView record={record} />;
}
