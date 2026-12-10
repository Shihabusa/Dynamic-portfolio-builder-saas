"use client";

import { Check } from "lucide-react";
import { THEMES, THEME_META } from "@/lib/validation";
import { cn } from "@/lib/cn";
import { ThemeSwatch } from "@/components/themes/theme-swatch";
import { SectionHeader } from "../section-header";
import type { SectionProps } from "./basic-info-form";

export function ThemeForm({ form }: SectionProps) {
  const theme = form.watch("theme");

  return (
    <div className="space-y-6">
      <SectionHeader title="Theme" description="Pick a template. Your preview on the right updates instantly." />
      <div className="grid gap-3">
        {THEMES.map((id) => {
          const active = theme === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => form.setValue("theme", id, { shouldDirty: true })}
              className={cn(
                "cursor-pointer rounded-2xl border bg-white p-3 text-left transition",
                active ? "border-ink ring-4 ring-ink/5" : "border-line hover:border-line-strong",
              )}
            >
              <ThemeSwatch theme={id} />
              <div className="mt-3 flex items-start justify-between gap-3 px-1 pb-1">
                <div>
                  <p className="text-sm font-bold text-ink">{THEME_META[id].name}</p>
                  <p className="mt-0.5 text-xs leading-5 text-ink-muted">{THEME_META[id].description}</p>
                </div>
                <span
                  className={cn(
                    "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                    active ? "border-ink bg-ink text-white" : "border-line-strong text-transparent",
                  )}
                >
                  <Check size={12} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-xs leading-5 text-ink-muted">
        Themes are responsive and print-ready. You can switch any time — your content stays the same.
      </p>
    </div>
  );
}
