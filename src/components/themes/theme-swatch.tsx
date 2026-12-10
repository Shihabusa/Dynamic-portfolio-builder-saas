import type { ThemeId } from "@/lib/validation";
import { cn } from "@/lib/cn";

/** Small CSS-only mockup used on the landing page and the theme picker. */
export function ThemeSwatch({
  theme,
  className,
}: {
  theme: ThemeId;
  className?: string;
}) {
  if (theme === "modern") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#262c36] bg-[#0f1217]",
          className,
        )}
      >
        <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(60%_80%_at_15%_0%,rgba(242,114,79,0.28),transparent_70%)]" />
        <div className="absolute left-4 top-5 h-1.5 w-10 rounded-sm bg-[#f2724f]" />
        <div className="absolute left-4 top-9 h-4 w-28 rounded-sm bg-[#eceef2]" />
        <div className="absolute left-4 top-15 h-4 w-20 rounded-sm bg-[#eceef2]/80" />
        <div className="absolute left-4 top-[88px] h-1.5 w-36 rounded-sm bg-[#9ba3b0]" />
        <div className="absolute left-4 top-[96px] h-1.5 w-28 rounded-sm bg-[#9ba3b0]/70" />
        <div className="absolute left-4 top-[116px] h-5 w-14 rounded-md bg-[#f2724f]" />
        <div className="absolute left-[76px] top-[116px] h-5 w-14 rounded-md border border-[#262c36] bg-[#161a21]" />
        <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
          <div className="h-8 rounded-md border border-[#262c36] bg-[#161a21]" />
          <div className="h-8 rounded-md border border-[#262c36] bg-[#161a21]" />
          <div className="h-8 rounded-md border border-[#262c36] bg-[#161a21]" />
        </div>
      </div>
    );
  }

  if (theme === "executive") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-white",
          className,
        )}
      >
        <div className="absolute inset-x-0 top-0 h-[46%] bg-[#10263d]">
          <div className="absolute left-4 top-4 h-1.5 w-12 rounded-sm bg-[#d8c08a]" />
          <div className="absolute left-4 top-8 h-4 w-28 rounded-sm bg-white" />
          <div className="absolute left-4 top-[52px] h-1.5 w-20 rounded-sm bg-white/60" />
        </div>
        <div className="absolute left-4 top-[58%] h-1.5 w-16 rounded-sm bg-[#10263d]" />
        <div className="absolute left-4 top-[66%] h-1.5 w-[70%] rounded-sm bg-[#d7dbe1]" />
        <div className="absolute left-4 top-[72%] h-1.5 w-[55%] rounded-sm bg-[#d7dbe1]" />
        <div className="absolute left-4 top-[82%] h-1.5 w-14 rounded-sm bg-[#10263d]" />
        <div className="absolute left-4 top-[89%] h-1.5 w-[62%] rounded-sm bg-[#d7dbe1]" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-[#fbfaf7]",
        className,
      )}
    >
      <div className="absolute left-4 top-4 h-9 w-9 rounded-full bg-line-strong" />
      <div className="absolute left-16 top-5 h-3.5 w-24 rounded-sm bg-ink/85" />
      <div className="absolute left-16 top-11 h-1.5 w-16 rounded-sm bg-ink/30" />
      <div className="absolute left-4 top-16 w-[30%] space-y-1.5">
        <div className="h-1 w-10 rounded-sm bg-ink/40" />
        <div className="h-1.5 w-full rounded-sm bg-line-strong" />
        <div className="h-1.5 w-[85%] rounded-sm bg-line-strong" />
        <div className="h-1.5 w-[70%] rounded-sm bg-line-strong" />
        <div className="mt-2 h-1 w-10 rounded-sm bg-ink/40" />
        <div className="h-1.5 w-full rounded-sm bg-line-strong" />
      </div>
      <div className="absolute right-4 top-16 w-[56%] space-y-2">
        <div className="h-1 w-14 rounded-sm bg-ink/40" />
        <div className="h-2 w-full rounded-sm bg-ink/25" />
        <div className="h-1.5 w-[80%] rounded-sm bg-line-strong" />
        <div className="h-1.5 w-[60%] rounded-sm bg-line-strong" />
        <div className="h-2 w-[75%] rounded-sm bg-ink/25" />
        <div className="h-1.5 w-[70%] rounded-sm bg-line-strong" />
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <div className="h-7 rounded-sm border border-line bg-white" />
          <div className="h-7 rounded-sm border border-line bg-white" />
        </div>
      </div>
    </div>
  );
}
