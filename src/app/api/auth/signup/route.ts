import { NextResponse } from "next/server";
import { signupSchema } from "@/lib/validation";
import { createUser, findUserByEmail } from "@/lib/users";
import { createSession, setSessionCookie } from "@/lib/session";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (!rateLimit(`signup:${clientKey(req)}`, 10)) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the highlighted fields." },
      { status: 400 },
    );
  }

  const { email, name, password } = parsed.data;
  if (await findUserByEmail(email)) {
    return NextResponse.json(
      { error: "An account with this email already exists. Try logging in." },
      { status: 409 },
    );
  }

  const user = await createUser({ email, name, password });
  const token = await createSession(user.id);
  const res = NextResponse.json({ user }, { status: 201 });
  setSessionCookie(res, token);
  return res;
}
