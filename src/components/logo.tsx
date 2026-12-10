import Link from "next/link";
import { cn } from "@/lib/cn";

export function LogoMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="currentColor" />
      <text
        x="30"
        y="45"
        textAnchor="middle"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="40"
        fill="#F6F3ED"
      >
        V
      </text>
      <circle cx="49" cy="15" r="6" fill="#E4572E" />
    </svg>
  );
}

export function Logo({
  href = "/",
  className,
  light = false,
}: {
  href?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2",
        light ? "text-white" : "text-ink",
        className,
      )}
    >
      <LogoMark />
      <span className="font-display text-[22px] leading-none tracking-tight">
        Vitae
      </span>
    </Link>
  );
}
