"use client";

import { useFieldArray } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { IconButton, Button } from "@/components/ui/button";
import { TextArea, TextInput, SelectInput } from "@/components/ui/form";
import { SectionHeader } from "../section-header";
import type { SectionProps } from "./basic-info-form";

const YEARS = Array.from({ length: 60 }, (_, i) => String(new Date().getFullYear() + 4 - i));

export function EducationForm({ form }: SectionProps) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "education" });
  const { register, formState } = form;
  const errors = formState.errors.education;

  const add = () => append({ degree: "", institution: "", graduation_year: "", grade: "", description: "" });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Education"
        description="Degrees, certifications and courses."
        action={
          <Button size="sm" onClick={add}>
            <Plus size={15} /> Add
          </Button>
        }
      />
      {fields.length === 0 && (
        <div className="rounded-xl border border-dashed border-line-strong bg-white p-8 text-center">
          <p className="text-sm font-semibold text-ink">No education yet</p>
          <p className="mt-1 text-sm text-ink-muted">Add a degree or certification — it also appears on your printed CV.</p>
          <Button size="sm" className="mt-4" onClick={add}>
            <Plus size={15} /> Add education
          </Button>
        </div>
      )}
      <div className="space-y-3">
        {fields.map((field, index) => (
          <div key={field.id} className="rounded-xl border border-line bg-white p-4 shadow-card">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Degree" placeholder="BSc Computer Science" registration={register(`education.${index}.degree`)} error={errors?.[index]?.degree?.message} />
              <TextInput label="Institution" placeholder="Universitat de Barcelona" registration={register(`education.${index}.institution`)} error={errors?.[index]?.institution?.message} />
              <SelectInput label="Graduation year" registration={register(`education.${index}.graduation_year`)}>
                <option value="">Select year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </SelectInput>
              <TextInput label="CGPA / Grade" placeholder="8.6 / 10" registration={register(`education.${index}.grade`)} />
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <TextArea
                className="flex-1"
                label="Notes (optional)"
                rows={2}
                placeholder="Thesis, honours, relevant coursework…"
                registration={register(`education.${index}.description`)}
              />
              <IconButton danger aria-label="Remove education" onClick={() => remove(index)} className="mb-6">
                <Trash2 size={15} />
              </IconButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
