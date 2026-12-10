import { NextResponse } from "next/server";
import { isUsernameTaken } from "@/lib/portfolio";
import { validateUsername } from "@/lib/validation";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const raw = url.searchParams.get("username") ?? "";
  const check = validateUsername(raw);
  if (!check.ok) {
    return NextResponse.json({ available: false, message: check.message });
  }
  const taken = await isUsernameTaken(check.value);
  return NextResponse.json({
    available: !taken,
    message: taken ? "That username is already taken." : undefined,
  });
}
