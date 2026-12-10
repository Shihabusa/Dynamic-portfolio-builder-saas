import { eq } from "drizzle-orm";
import { db } from "@/db";
import { portfolios, type PortfolioRow } from "@/db/schema";
import {
  emptyPortfolio,
  hydratePortfolio,
  normalizeUsername,
  type PortfolioAction,
  type PortfolioData,
} from "@/lib/validation";

export interface PortfolioRecord extends PortfolioData {
  id: string;
  username: string;
  isPublished: boolean;
  publishedAt: string | null;
  updatedAt: string;
}

export class UsernameTakenError extends Error {
  constructor() {
    super("That username is already taken.");
  }
}

export function toRecord(row: PortfolioRow): PortfolioRecord {
  return {
    ...hydratePortfolio({
      theme: row.theme,
      basic_info: row.basicInfo,
      skills: row.skills,
      experience: row.experience,
      education: row.education,
      projects: row.projects,
    }),
    id: row.id,
    username: row.username,
    isPublished: row.isPublished,
    publishedAt: row.publishedAt ? row.publishedAt.toISOString() : null,
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** Public read: any published row can be read by username. */
export async function getPortfolioByUsername(
  username: string,
): Promise<PortfolioRecord | null> {
  const value = normalizeUsername(decodeURIComponent(username));
  if (!value) return null;
  const rows = await db
    .select()
    .from(portfolios)
    .where(eq(portfolios.username, value))
    .limit(1);
  return rows[0] ? toRecord(rows[0]) : null;
}

/** Owner read: only the authenticated user's own row. */
export async function getPortfolioByUserId(
  userId: string,
): Promise<PortfolioRecord | null> {
  const rows = await db
    .select()
    .from(portfolios)
    .where(eq(portfolios.id, userId))
    .limit(1);
  return rows[0] ? toRecord(rows[0]) : null;
}

export async function isUsernameTaken(username: string): Promise<boolean> {
  const rows = await db
    .select({ id: portfolios.id })
    .from(portfolios)
    .where(eq(portfolios.username, username))
    .limit(1);
  return rows.length > 0;
}

/** Creates the owner's row with a fresh slug, or renames an existing one. */
export async function claimUsername(
  userId: string,
  username: string,
  defaults: { fullName: string; email: string },
): Promise<string> {
  const existing = await getPortfolioByUserId(userId);
  if (existing) {
    if (existing.username === username) return username;
    if (await isUsernameTaken(username)) throw new UsernameTakenError();
    await db
      .update(portfolios)
      .set({ username, updatedAt: new Date() })
      .where(eq(portfolios.id, userId));
    return username;
  }

  if (await isUsernameTaken(username)) throw new UsernameTakenError();

  const base = emptyPortfolio();
  await db.insert(portfolios).values({
    id: userId,
    username,
    basicInfo: {
      ...base.basic_info,
      full_name: defaults.fullName,
      email: defaults.email,
    },
  });
  return username;
}

/**
 * Persists the owner's draft. `publish` flips is_published on (Go Live /
 * Update Live Site), `unpublish` takes the site offline, `save` keeps the
 * current live status untouched.
 */
export async function savePortfolio(
  userId: string,
  data: PortfolioData,
  action: PortfolioAction,
): Promise<PortfolioRecord> {
  const existing = await getPortfolioByUserId(userId);
  if (!existing) throw new Error("Portfolio not claimed yet.");

  const patch = {
    theme: data.theme,
    basicInfo: data.basic_info,
    skills: data.skills,
    experience: data.experience,
    education: data.education,
    projects: data.projects,
    updatedAt: new Date(),
    ...(action === "publish"
      ? { isPublished: true, publishedAt: new Date() }
      : action === "unpublish"
        ? { isPublished: false }
        : {}),
  };

  await db.update(portfolios).set(patch).where(eq(portfolios.id, userId));
  return (await getPortfolioByUserId(userId)) as PortfolioRecord;
}
