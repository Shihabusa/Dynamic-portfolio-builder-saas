import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users, type UserRow } from "@/db/schema";
import { hashPassword } from "@/lib/password";

export interface SafeUser {
  id: string;
  email: string;
  name: string;
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.email, email.trim().toLowerCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function createUser(input: {
  email: string;
  name: string;
  password: string;
}): Promise<SafeUser> {
  const [row] = await db
    .insert(users)
    .values({
      email: input.email.trim().toLowerCase(),
      name: input.name.trim(),
      passwordHash: hashPassword(input.password),
    })
    .returning({ id: users.id, email: users.email, name: users.name });
  return row;
}

export function toSafeUser(row: UserRow): SafeUser {
  return { id: row.id, email: row.email, name: row.name };
}
