import { db } from "@/db";
import { portfolios } from "@/db/schema";
import { DEMO_USER, demoPortfolio } from "@/lib/demo-data";
import { getPortfolioByUserId } from "@/lib/portfolio";
import { createUser, findUserByEmail } from "@/lib/users";

/**
 * Idempotent bootstrap for the public demo portfolio (vitae.site/alex-rivera).
 * Runs once at server start so the landing page's live demo always resolves.
 */
export async function ensureDemoPortfolio(): Promise<void> {
  const user =
    (await findUserByEmail(DEMO_USER.email)) ??
    (await createUser({
      email: DEMO_USER.email,
      name: DEMO_USER.name,
      password: DEMO_USER.password,
    }));

  if (await getPortfolioByUserId(user.id)) return;

  await db.insert(portfolios).values({
    id: user.id,
    username: DEMO_USER.username,
    isPublished: true,
    theme: demoPortfolio.theme,
    basicInfo: demoPortfolio.basic_info,
    skills: demoPortfolio.skills,
    experience: demoPortfolio.experience,
    education: demoPortfolio.education,
    projects: demoPortfolio.projects,
    publishedAt: new Date(),
    updatedAt: new Date(),
  });
}
