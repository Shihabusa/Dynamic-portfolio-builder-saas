"use client";

import { useFieldArray } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { IconButton, Button } from "@/components/ui/button";
import { TagInput } from "@/components/ui/tag-input";
import { ImageUploader } from "@/components/ui/image-uploader";
import { TextArea, TextInput } from "@/components/ui/form";
import { SectionHeader } from "../section-header";
import type { SectionProps } from "./basic-info-form";

export function ProjectsForm({ form }: SectionProps) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "projects" });
  const { register, setValue, watch, formState } = form;
  const errors = formState.errors.projects;

  const add = () =>
    append({ title: "", description: "", tech_stack: [], live_url: "", repo_url: "", thumbnail_url: "" });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Projects"
        description="Show what you've built. Thumbnails make the biggest difference."
        action={
          <Button size="sm" onClick={add}>
            <Plus size={15} /> Add
          </Button>
        }
      />
      {fields.length === 0 && (
        <div className="rounded-xl border border-dashed border-line-strong bg-white p-8 text-center">
          <p className="text-sm font-semibold text-ink">No projects yet</p>
          <p className="mt-1 text-sm text-ink-muted">Add a project with a thumbnail, tech stack and links.</p>
          <Button size="sm" className="mt-4" onClick={add}>
            <Plus size={15} /> Add project
          </Button>
        </div>
      )}
      <div className="space-y-4">
        {fields.map((field, index) => {
          const title = watch(`projects.${index}.title`);
          const thumb = watch(`projects.${index}.thumbnail_url`);
          const tech = watch(`projects.${index}.tech_stack`) ?? [];
          return (
            <div key={field.id} className="rounded-xl border border-line bg-white p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <p className="truncate text-sm font-semibold text-ink">{title || `Project ${index + 1}`}</p>
                <IconButton danger aria-label="Remove project" onClick={() => remove(index)}>
                  <Trash2 size={15} />
                </IconButton>
              </div>
              <div className="mt-4">
                <ImageUploader
                  kind="project"
                  value={thumb ?? ""}
                  onChange={(url) => setValue(`projects.${index}.thumbnail_url`, url, { shouldDirty: true })}
                  label="Thumbnail"
                  hint="16:9 images look best. Up to 5 MB."
                />
              </div>
              <div className="mt-4 grid gap-4">
                <TextInput label="Project title" placeholder="Insight Board" registration={register(`projects.${index}.title`)} error={errors?.[index]?.title?.message} />
                <TextArea
                  label="Description"
                  rows={3}
                  placeholder="What it does, who it's for and what you built."
                  registration={register(`projects.${index}.description`)}
                  error={errors?.[index]?.description?.message}
                />
                <div className="space-y-1.5">
                  <span className="label">Tech stack</span>
                  <TagInput value={tech} onChange={(v) => setValue(`projects.${index}.tech_stack`, v, { shouldDirty: true })} placeholder="Type a technology and press Enter…" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextInput label="Live demo URL" placeholder="https://…" registration={register(`projects.${index}.live_url`)} />
                  <TextInput label="GitHub repo URL" placeholder="https://github.com/…" registration={register(`projects.${index}.repo_url`)} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
