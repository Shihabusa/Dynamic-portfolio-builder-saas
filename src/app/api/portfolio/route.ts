import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getPortfolioByUserId, savePortfolio } from "@/lib/portfolio";
import { portfolioActionSchema } from "@/lib/validation";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  const portfolio = await getPortfolioByUserId(user.id);
  return NextResponse.json({ portfolio });
}

export async function PUT(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = portfolioActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Portfolio data is invalid. Please review the highlighted fields.",
        issues: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      },
      { status: 400 },
    );
  }

  const { action, ...data } = parsed.data;

  if (action === "publish" && !data.basic_info.full_name.trim()) {
    return NextResponse.json(
      { error: "Add your name before going live." },
      { status: 422 },
    );
  }

  const portfolio = await savePortfolio(user.id, data, action);
  return NextResponse.json({ portfolio });
}
