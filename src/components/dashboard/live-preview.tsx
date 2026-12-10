"use client";

import { useMemo, useState } from "react";
import type { Control } from "react-hook-form";
import { ExternalLink, Lock, Monitor, Smartphone } from "lucide-react";
import type { PortfolioData } from "@/lib/validation";
import { hydratePortfolio } from "@/lib/validation";
import { cn } from "@/lib/cn";
import { useWatch } from "react-hook-form";
import { PortfolioTheme } from "@/components/themes/shared";

export function LivePreview({
  control,
  username,
  host,
  isPublished,
}: {
  control: Control<PortfolioData>;
  username: string;
  host: string;
  isPublished: boolean;
}) {
  const values = useWatch({ control });
  const data = useMemo(() => hydratePortfolio(values), [values]);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 p-3 lg:p-5">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-lg border border-line bg-white p-1">
          {(["desktop", "mobile"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDevice(d)}
              aria-label={d === "desktop" ? "Desktop preview" : "Mobile preview"}
              className={cn(
                "grid h-8 w-9 cursor-pointer place-items-center rounded-md transition",
                device === d ? "bg-ink text-white" : "text-ink-muted hover:bg-paper hover:text-ink",
              )}
            >
              {d === "desktop" ? <Monitor size={16} /> : <Smartphone size={16} />}
            </button>
          ))}
        </div>
        <p className="hidden text-xs text-ink-muted md:block">Live preview · updates as you type</p>
        <a
          href={`/${username}`}
          target="_blank"
          rel="noreferrer"
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-ink-soft transition hover:bg-white hover:text-ink"
        >
          <ExternalLink size={14} />
          {isPublished ? "Open live site" : "Preview in new tab"}
        </a>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-line-strong bg-white shadow-float">
        <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f26b5e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f5bf4f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#59c36a]" />
          <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1 text-xs text-ink-soft">
            <Lock size={10} />
            <span className="truncate">
              {host}/{username}
            </span>
          </div>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.12em]",
              isPublished ? "bg-success-soft text-success" : "bg-paper-deep text-ink-muted",
            )}
          >
            {isPublished ? "LIVE" : "DRAFT"}
          </span>
        </div>
        <div className="theme-scroll min-h-0 flex-1 overflow-y-auto bg-paper-deep p-3">
          <div
            className={cn(
              "mx-auto min-h-full overflow-hidden rounded-lg bg-white shadow-card transition-[width] duration-300",
              device === "mobile" ? "w-[390px] max-w-full" : "w-full",
            )}
          >
            <PortfolioTheme data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
