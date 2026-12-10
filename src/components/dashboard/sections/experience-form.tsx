"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button, IconButton } from "@/components/ui/button";
import { TextArea, TextInput } from "@/components/ui/form";
import { SectionHeader } from "../section-header";
import type { SectionProps } from "./basic-info-form";

function ItemCard({
  title,
  subtitle,
  open,
  onToggle,
  onMoveUp,
  onMoveDown,
  onRemove,
  canMoveUp,
  canMoveDown,
  children,
}: {
  title: string;
  subtitle: string;
  open: boolean;
  onToggle: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-white shadow-card">
      <div className="flex items-center gap-1 p-2 pl-4">
        <button type="button" onClick={onToggle} className="min-w-0 flex-1 cursor-pointer text-left">
          <p className="truncate text-sm font-semibold text-ink">{title}</p>
          {subtitle && <p className="truncate text-xs text-ink-muted">{subtitle}</p>}
        </button>
        <IconButton aria-label="Move up" onClick={onMoveUp} disabled={!canMoveUp}>
          <ChevronUp size={15} />
        </IconButton>
        <IconButton aria-label="Move down" onClick={onMoveDown} disabled={!canMoveDown}>
          <ChevronDown size={15} />
        </IconButton>
        <IconButton danger aria-label="Delete" onClick={onRemove}>
          <Trash2 size={15} />
        </IconButton>
        <IconButton aria-label={open ? "Collapse" : "Expand"} onClick={onToggle} className={cn(open && "rotate-180")}>
          <ChevronDown size={16} />
        </IconButton>
      </div>
      {open && <div className="border-t border-line p-4">{children}</div>}
    </div>
  );
}

export function ExperienceForm({ form }: SectionProps) {
  const { fields, append, remove, move } = useFieldArray({ control: form.control, name: "experience" });
  const { register, watch, formState } = form;
  const errors = formState.errors.experience;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const add = () => {
    append({ role: "", company: "", location: "", start_date: "", end_date: "", current: false, description: "" });
    window.setTimeout(() => {
      const last = form.getValues("experience").length - 1;
      setOpenIds((prev) => ({ ...prev, [fields.length]: true }));
      void last;
    }, 0);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Experience"
        description="Roles, dates and achievements. One bullet per line in the description."
        action={
          <Button size="sm" onClick={add}>
            <Plus size={15} /> Add
          </Button>
        }
      />
      {fields.length === 0 && (
        <div className="rounded-xl border border-dashed border-line-strong bg-white p-8 text-center">
          <p className="text-sm font-semibold text-ink">No experience yet</p>
          <p className="mt-1 text-sm text-ink-muted">Add your most recent role first — it shows at the top of your portfolio.</p>
          <Button size="sm" variant="primary" className="mt-4" onClick={add}>
            <Plus size={15} /> Add experience
          </Button>
        </div>
      )}
      <div className="space-y-3">
        {fields.map((field, index) => {
          const role = watch(`experience.${index}.role`);
          const company = watch(`experience.${index}.company`);
          const current = watch(`experience.${index}.current`);
          const isOpen = openIds[field.id] ?? false;
          return (
            <ItemCard
              key={field.id}
              title={role || company ? [role, company].filter(Boolean).join(" · ") : `Role ${index + 1}`}
              subtitle={role ? company : ""}
              open={isOpen}
              onToggle={() => toggle(field.id)}
              onMoveUp={() => move(index, index - 1)}
              onMoveDown={() => move(index, index + 1)}
              onRemove={() => remove(index)}
              canMoveUp={index > 0}
              canMoveDown={index < fields.length - 1}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput label="Job title" placeholder="Senior Engineer" registration={register(`experience.${index}.role`)} error={errors?.[index]?.role?.message} />
                <TextInput label="Company" placeholder="Northwind Labs" registration={register(`experience.${index}.company`)} error={errors?.[index]?.company?.message} />
                <TextInput label="Location" placeholder="Barcelona" registration={register(`experience.${index}.location`)} />
                <TextInput label="Start date" type="month" registration={register(`experience.${index}.start_date`)} />
                <TextInput
                  label="End date"
                  type="month"
                  disabled={!!current}
                  registration={register(`experience.${index}.end_date`)}
                />
                <label className="flex items-center gap-2 text-sm font-medium text-ink sm:mt-6">
                  <input type="checkbox" className="h-4 w-4 accent-[#17181c]" {...register(`experience.${index}.current`)} />
                  I currently work here
                </label>
                <TextArea
                  className="sm:col-span-2"
                  label="Description"
                  hint="One bullet per line — these render as a bulleted list."
                  rows={5}
                  placeholder={"Led the migration to…\nCut load times by…"}
                  registration={register(`experience.${index}.description`)}
                  error={errors?.[index]?.description?.message}
                />
              </div>
            </ItemCard>
          );
        })}
      </div>
    </div>
  );
}
