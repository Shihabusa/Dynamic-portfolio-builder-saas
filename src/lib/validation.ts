import { z } from "zod";

export const THEMES = ["minimal", "modern", "executive"] as const;
export type ThemeId = (typeof THEMES)[number];

export const THEME_META: Record<
  ThemeId,
  { name: string; tagline: string; description: string }
> = {
  minimal: {
    name: "Minimal Light",
    tagline: "Whitespace-first",
    description:
      "Serif headlines, a quiet sidebar and generous whitespace. Lets your work speak.",
  },
  modern: {
    name: "Modern Dark",
    tagline: "Bold & accent-driven",
    description:
      "Dark canvas, numbered sections and a warm accent for a product-grade feel.",
  },
  executive: {
    name: "Executive",
    tagline: "Formal & print-ready",
    description:
      "Navy header, gold accents and a conservative single column. Built for senior roles.",
  },
};

export const SKILL_LEVELS = [
  "",
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
] as const;
export type SkillLevel = (typeof SKILL_LEVELS)[number];

const text = (max: number) => z.string().max(max);

export const portfolioSchema = z.object({
  theme: z.enum(THEMES),
  basic_info: z.object({
    full_name: text(80),
    title: text(120),
    bio: text(4000),
    avatar_url: text(600),
    email: text(160),
    phone: text(40),
    location: text(120),
    socials: z.object({
      github: text(300),
      linkedin: text(300),
      twitter: text(300),
      website: text(300),
    }),
  }),
  skills: z
    .array(z.object({ name: text(40), level: z.enum(SKILL_LEVELS) }))
    .max(60),
  experience: z
    .array(
      z.object({
        role: text(120),
        company: text(120),
        location: text(120),
        start_date: text(20),
        end_date: text(20),
        current: z.boolean(),
        description: text(4000),
      }),
    )
    .max(30),
  education: z
    .array(
      z.object({
        degree: text(160),
        institution: text(160),
        graduation_year: text(10),
        grade: text(40),
        description: text(1000),
      }),
    )
    .max(20),
  projects: z
    .array(
      z.object({
        title: text(120),
        description: text(2000),
        tech_stack: z.array(text(40)).max(25),
        live_url: text(300),
        repo_url: text(300),
        thumbnail_url: text(600),
      }),
    )
    .max(30),
});

export type PortfolioData = z.infer<typeof portfolioSchema>;
export type BasicInfo = PortfolioData["basic_info"];
export type SocialLinks = BasicInfo["socials"];
export type Skill = PortfolioData["skills"][number];
export type ExperienceItem = PortfolioData["experience"][number];
export type EducationItem = PortfolioData["education"][number];
export type ProjectItem = PortfolioData["projects"][number];

export const PORTFOLIO_ACTIONS = ["save", "publish", "unpublish"] as const;
export type PortfolioAction = (typeof PORTFOLIO_ACTIONS)[number];

export const portfolioActionSchema = portfolioSchema.extend({
  action: z.enum(PORTFOLIO_ACTIONS).default("save"),
});
export type PortfolioActionPayload = z.infer<typeof portfolioActionSchema>;

export function emptyPortfolio(): PortfolioData {
  return {
    theme: "minimal",
    basic_info: {
      full_name: "",
      title: "",
      bio: "",
      avatar_url: "",
      email: "",
      phone: "",
      location: "",
      socials: { github: "", linkedin: "", twitter: "", website: "" },
    },
    skills: [],
    experience: [],
    education: [],
    projects: [],
  };
}

function asArray(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value)
    ? value.filter(
        (item): item is Record<string, unknown> =>
          !!item && typeof item === "object",
      )
    : [];
}

function str(value: unknown, max = 4000): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

const isTheme = (value: unknown): value is ThemeId =>
  typeof value === "string" && (THEMES as readonly string[]).includes(value);

const isLevel = (value: unknown): value is SkillLevel =>
  typeof value === "string" &&
  (SKILL_LEVELS as readonly string[]).includes(value);

/** Fills in any missing keys so stored JSON always matches the full shape. */
export function hydratePortfolio(raw: unknown): PortfolioData {
  const base = emptyPortfolio();
  if (!raw || typeof raw !== "object") return base;

  const r = raw as Record<string, unknown>;
  const bi =
    r.basic_info && typeof r.basic_info === "object"
      ? (r.basic_info as Record<string, unknown>)
      : {};
  const so =
    bi.socials && typeof bi.socials === "object"
      ? (bi.socials as Record<string, unknown>)
      : {};

  return {
    theme: isTheme(r.theme) ? r.theme : base.theme,
    basic_info: {
      full_name: str(bi.full_name, 80),
      title: str(bi.title, 120),
      bio: str(bi.bio),
      avatar_url: str(bi.avatar_url, 600),
      email: str(bi.email, 160),
      phone: str(bi.phone, 40),
      location: str(bi.location, 120),
      socials: {
        github: str(so.github, 300),
        linkedin: str(so.linkedin, 300),
        twitter: str(so.twitter, 300),
        website: str(so.website, 300),
      },
    },
    skills: asArray(r.skills).map((s) => ({
      name: str(s.name, 40),
      level: isLevel(s.level) ? s.level : "",
    })),
    experience: asArray(r.experience).map((e) => ({
      role: str(e.role, 120),
      company: str(e.company, 120),
      location: str(e.location, 120),
      start_date: str(e.start_date, 20),
      end_date: str(e.end_date, 20),
      current: e.current === true,
      description: str(e.description),
    })),
    education: asArray(r.education).map((e) => ({
      degree: str(e.degree, 160),
      institution: str(e.institution, 160),
      graduation_year: str(e.graduation_year, 10),
      grade: str(e.grade, 40),
      description: str(e.description, 1000),
    })),
    projects: asArray(r.projects).map((p) => ({
      title: str(p.title, 120),
      description: str(p.description, 2000),
      tech_stack: Array.isArray(p.tech_stack)
        ? p.tech_stack
            .filter((t): t is string => typeof t === "string")
            .map((t) => t.slice(0, 40))
            .slice(0, 25)
        : [],
      live_url: str(p.live_url, 300),
      repo_url: str(p.repo_url, 300),
      thumbnail_url: str(p.thumbnail_url, 600),
    })),
  };
}

/* ------------------------------ Username ------------------------------ */

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 30;

export const RESERVED_USERNAMES = new Set([
  "admin",
  "administrator",
  "api",
  "app",
  "apps",
  "auth",
  "account",
  "settings",
  "login",
  "logout",
  "signup",
  "signin",
  "register",
  "dashboard",
  "claim-username",
  "portfolio",
  "portfolios",
  "profile",
  "home",
  "about",
  "pricing",
  "blog",
  "docs",
  "help",
  "support",
  "terms",
  "privacy",
  "status",
  "health",
  "static",
  "public",
  "uploads",
  "images",
  "assets",
  "www",
  "vitae",
  "demo",
  "root",
  "system",
  "security",
  "billing",
]);

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, "-");
}

export type UsernameCheck =
  | { ok: true; value: string }
  | { ok: false; value: string; message: string };

export function validateUsername(raw: string): UsernameCheck {
  const value = normalizeUsername(raw);
  if (value.length < USERNAME_MIN) {
    return { ok: false, value, message: `Use at least ${USERNAME_MIN} characters.` };
  }
  if (value.length > USERNAME_MAX) {
    return { ok: false, value, message: `Keep it under ${USERNAME_MAX} characters.` };
  }
  if (!/^[a-z0-9-]+$/.test(value)) {
    return {
      ok: false,
      value,
      message: "Use lowercase letters, numbers and hyphens only — no spaces.",
    };
  }
  if (value.startsWith("-") || value.endsWith("-") || value.includes("--")) {
    return {
      ok: false,
      value,
      message: "Hyphens go between characters, not at the edges.",
    };
  }
  if (/^\d+$/.test(value)) {
    return { ok: false, value, message: "Usernames can't be numbers only." };
  }
  if (RESERVED_USERNAMES.has(value)) {
    return { ok: false, value, message: "That username is reserved." };
  }
  return { ok: true, value };
}

export function slugFromName(name: string): string {
  const slug = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, USERNAME_MAX);
  return slug.length >= USERNAME_MIN ? slug : "";
}

/* ------------------------------- Auth -------------------------------- */

export const signupSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(80, "Keep it under 80 characters"),
  email: z.string().trim().email("Enter a valid email address").max(160),
  password: z.string().min(8, "Use at least 8 characters").max(100),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(160),
  password: z.string().min(1, "Enter your password"),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

/** Strips record metadata so only editable sections are sent to/from the form. */
export function toFormValues(record: PortfolioData): PortfolioData {
  return {
    theme: record.theme,
    basic_info: record.basic_info,
    skills: record.skills,
    experience: record.experience,
    education: record.education,
    projects: record.projects,
  };
}
