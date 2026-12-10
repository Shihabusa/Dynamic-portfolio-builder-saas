import type { ComponentType } from "react";
import { ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";

type IconType = ComponentType<{ size?: number; className?: string }>;

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.05.78 2.13 0 1.54-.02 2.78-.02 3.16 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}
import type { BasicInfo, PortfolioData, ProjectItem, SkillLevel, SocialLinks } from "@/lib/validation";
import {
  ensureHttpUrl,
  formatDateRange,
  initials,
  LEVEL_RANK,
  splitBullets,
} from "@/lib/format";
import { cn } from "@/lib/cn";
import { MinimalTheme } from "./minimal-theme";
import { ModernTheme } from "./modern-theme";
import { ExecutiveTheme } from "./executive-theme";

export function PortfolioTheme({ data }: { data: PortfolioData }) {
  switch (data.theme) {
    case "modern":
      return <ModernTheme data={data} />;
    case "executive":
      return <ExecutiveTheme data={data} />;
    default:
      return <MinimalTheme data={data} />;
  }
}

export function displayName(data: PortfolioData): string {
  return data.basic_info.full_name.trim() || "Your Name";
}

export function Avatar({
  src,
  name,
  className,
  fallbackClassName = "bg-paper-deep text-ink",
}: {
  src: string;
  name: string;
  className?: string;
  fallbackClassName?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`${name} profile`}
        className={cn("object-cover", className)}
      />
    );
  }
  return (
    <div
      className={cn("grid place-items-center font-display", fallbackClassName, className)}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}

export function ContactLine({
  basic,
  className,
  itemClassName,
  showIcons = true,
}: {
  basic: BasicInfo;
  className?: string;
  itemClassName?: string;
  showIcons?: boolean;
}) {
  const items: { icon: typeof Mail; text: string; href?: string }[] = [];
  if (basic.location.trim()) items.push({ icon: MapPin, text: basic.location });
  if (basic.email.trim()) items.push({ icon: Mail, text: basic.email, href: `mailto:${basic.email}` });
  if (basic.phone.trim()) items.push({ icon: Phone, text: basic.phone, href: `tel:${basic.phone.replace(/\s+/g, "")}` });

  if (items.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1 text-sm", className)}>
      {items.map((item, index) => (
        <li key={index} className={cn("inline-flex items-center gap-1.5", itemClassName)}>
          {showIcons && <item.icon size={14} className="shrink-0 opacity-70" />}
          {item.href ? (
            <a href={item.href} className="hover:underline">
              {item.text}
            </a>
          ) : (
            <span>{item.text}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

const SOCIAL_ORDER: (keyof SocialLinks)[] = ["github", "linkedin", "twitter", "website"];
const SOCIAL_ICONS: Record<keyof SocialLinks, { icon: IconType; label: string }> = {
  github: { icon: GithubIcon, label: "GitHub" },
  linkedin: { icon: LinkedinIcon, label: "LinkedIn" },
  twitter: { icon: XIcon, label: "X / Twitter" },
  website: { icon: Globe, label: "Website" },
};

export function SocialLinks({
  socials,
  className,
  itemClassName,
  iconSize = 16,
}: {
  socials: SocialLinks;
  className?: string;
  itemClassName?: string;
  iconSize?: number;
}) {
  const links = SOCIAL_ORDER.filter((key) => socials[key].trim());
  if (links.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((key) => {
        const { icon: Icon, label } = SOCIAL_ICONS[key];
        return (
          <li key={key}>
            <a
              href={ensureHttpUrl(socials[key])}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className={cn(
                "inline-flex items-center justify-center rounded-full border border-line p-2 text-ink-soft transition hover:border-ink hover:text-ink",
                itemClassName,
              )}
            >
              <Icon size={iconSize} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function BulletList({
  text,
  className,
  itemClassName,
  markerClassName,
}: {
  text: string;
  className?: string;
  itemClassName?: string;
  markerClassName?: string;
}) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return (
    <ul className={cn("space-y-1.5", className)}>
      {bullets.map((bullet, index) => (
        <li key={index} className={cn("flex gap-2.5 text-sm leading-6", itemClassName)}>
          <span className={cn("mt-[11px] h-1 w-1 shrink-0 rounded-full bg-current opacity-60", markerClassName)} />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

export function TechTags({
  tags,
  className,
  tagClassName,
}: {
  tags: string[];
  className?: string;
  tagClassName?: string;
}) {
  const clean = tags.map((t) => t.trim()).filter(Boolean);
  if (clean.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {clean.map((tag, index) => (
        <li
          key={`${tag}-${index}`}
          className={cn("rounded-md border px-2 py-0.5 text-[11px] font-semibold", tagClassName)}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({
  project,
  className,
  linkClassName,
}: {
  project: ProjectItem;
  className?: string;
  linkClassName?: string;
}) {
  const links = [
    project.live_url.trim() && { label: "Live demo", href: ensureHttpUrl(project.live_url) },
    project.repo_url.trim() && { label: "Source", href: ensureHttpUrl(project.repo_url) },
  ].filter(Boolean) as { label: string; href: string }[];
  if (links.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap gap-4", className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={cn("inline-flex items-center gap-1 text-sm font-semibold", linkClassName)}
        >
          {link.label}
          <ExternalLink size={13} />
        </a>
      ))}
    </div>
  );
}

export function ProjectThumb({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  if (project.thumbnail_url.trim()) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={project.thumbnail_url} alt="" className={cn("h-full w-full object-cover", className)} />
    );
  }
  return (
    <div className={cn("grid h-full w-full place-items-center", className)}>
      <span className="font-display text-3xl opacity-40">{initials(project.title || "?")}</span>
    </div>
  );
}

export function LevelDots({ level, className }: { level: SkillLevel; className?: string }) {
  const rank = LEVEL_RANK[level] ?? 0;
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-label={level || undefined}>
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={cn("h-1.5 w-1.5 rounded-full", n <= rank ? "bg-current" : "bg-current opacity-25")}
        />
      ))}
    </span>
  );
}

export { formatDateRange };
