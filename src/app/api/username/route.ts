import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { claimUsername, UsernameTakenError } from "@/lib/portfolio";
import { validateUsername } from "@/lib/validation";

/** Claims (or renames) the authenticated user's portfolio slug. */
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as { username?: string } | null;
  const check = validateUsername(body?.username ?? "");
  if (!check.ok) {
    return NextResponse.json({ error: check.message }, { status: 400 });
  }

  try {
    const username = await claimUsername(user.id, check.value, {
      fullName: user.name,
      email: user.email,
    });
    return NextResponse.json({ username });
  } catch (error) {
    if (error instanceof UsernameTakenError) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    throw error;
  }
}
