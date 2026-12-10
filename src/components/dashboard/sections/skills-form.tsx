"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { Plus, Sparkles, Trash2 } from "lucide-react";
import { SKILL_LEVELS } from "@/lib/validation";
import { Button, IconButton } from "@/components/ui/button";
import { InlineSelect } from "@/components/ui/form";
import { useToast } from "@/components/ui/toast";
import { SectionHeader } from "../section-header";
import type { SectionProps } from "./basic-info-form";

const SUGGESTIONS = ["TypeScript", "React", "Python", "SQL", "Figma", "Node.js"];

export function SkillsForm({ form }: SectionProps) {
  const { fields, append, remove, move } = useFieldArray({ control: form.control, name: "skills" });
  const { register } = form;
  const { toast } = useToast();
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const name = raw.trim().slice(0, 40);
    if (!name) return;
    if (fields.some((f) => f.name.toLowerCase() === name.toLowerCase())) {
      toast({ variant: "info", title: `${name} is already in your list` });
      setDraft("");
      return;
    }
    append({ name, level: "" });
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Skills" description="Add tags for tools, languages and methods. Proficiency levels are optional." />
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(draft);
            }
          }}
          placeholder="e.g. TypeScript"
          className="input"
        />
        <Button onClick={() => add(draft)} className="shrink-0">
          <Plus size={16} /> Add
        </Button>
      </div>

      {fields.length === 0 && (
        <div className="rounded-xl border border-dashed border-line-strong bg-white p-5 text-center">
          <p className="text-sm text-ink-muted">No skills yet. Try one of these:</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="cursor-pointer rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink transition hover:border-ink"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <ul className="space-y-2">
        {fields.map((field, index) => (
          <li key={field.id} className="flex items-center gap-2 rounded-xl border border-line bg-white p-2 pl-3">
            <Sparkles size={15} className="shrink-0 text-accent" />
            <input
              {...register(`skills.${index}.name`)}
              maxLength={40}
              className="min-w-0 flex-1 bg-transparent text-sm font-medium text-ink outline-none"
              placeholder="Skill name"
            />
            <InlineSelect {...register(`skills.${index}.level`)} aria-label="Proficiency level">
              {SKILL_LEVELS.map((level) => (
                <option key={level || "none"} value={level}>
                  {level || "No level"}
                </option>
              ))}
            </InlineSelect>
            <IconButton danger aria-label="Remove skill" onClick={() => remove(index)}>
              <Trash2 size={15} />
            </IconButton>
          </li>
        ))}
      </ul>
      {fields.length > 1 && <p className="text-xs text-ink-muted">Tip: drag ordering isn&apos;t needed — skills display in the order shown here.</p>}
    </div>
  );
}
