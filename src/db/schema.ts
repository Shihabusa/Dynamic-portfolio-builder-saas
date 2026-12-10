import { sql } from "drizzle-orm";
import {
  boolean,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default(""),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type UserRow = typeof users.$inferSelect;

export const sessions = pgTable("sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * Mirrors the Supabase `portfolios` table from the spec:
 * one row per user, username slug, publish flag, theme and JSONB sections.
 * Access control is enforced in the data layer (see supabase/setup.sql for the
 * equivalent Row Level Security policies when running on Supabase).
 */
export const portfolios = pgTable("portfolios", {
  id: uuid("id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  username: text("username").notNull().unique(),
  isPublished: boolean("is_published").notNull().default(false),
  theme: text("theme").notNull().default("minimal"),
  basicInfo: jsonb("basic_info").notNull().default(sql`'{}'::jsonb`),
  skills: jsonb("skills").notNull().default(sql`'[]'::jsonb`),
  experience: jsonb("experience").notNull().default(sql`'[]'::jsonb`),
  education: jsonb("education").notNull().default(sql`'[]'::jsonb`),
  projects: jsonb("projects").notNull().default(sql`'[]'::jsonb`),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type PortfolioRow = typeof portfolios.$inferSelect;
