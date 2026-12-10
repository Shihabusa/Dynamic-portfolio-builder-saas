"use client";

import type { UseFormReturn } from "react-hook-form";
import type { PortfolioData } from "@/lib/validation";
import { TextInput, TextArea } from "@/components/ui/form";
import { ImageUploader } from "@/components/ui/image-uploader";
import { SectionHeader } from "../section-header";

export type SectionProps = { form: UseFormReturn<PortfolioData> };

export function BasicInfoForm({ form }: SectionProps) {
  const { register, setValue, watch, formState } = form;
  const errors = formState.errors.basic_info;
  const avatar = watch("basic_info.avatar_url");

  return (
    <div className="space-y-7">
      <SectionHeader title="Basic info" description="The essentials every visitor sees first." />
      <ImageUploader
        kind="avatar"
        value={avatar ?? ""}
        onChange={(url) => setValue("basic_info.avatar_url", url, { shouldDirty: true })}
        label="Profile picture"
        hint="Square images look best. PNG, JPG or WebP up to 5 MB."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Full name" placeholder="Alex Rivera" registration={register("basic_info.full_name")} error={errors?.full_name?.message} />
        <TextInput label="Professional title" placeholder="Product Engineer" registration={register("basic_info.title")} error={errors?.title?.message} />
      </div>
      <TextArea
        label="Bio"
        hint="2–4 short paragraphs. Line breaks are kept on your site."
        rows={7}
        placeholder="A couple of paragraphs about who you are, what you build and what you care about."
        registration={register("basic_info.bio")}
        error={errors?.bio?.message}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Location" placeholder="Barcelona, Spain" registration={register("basic_info.location")} error={errors?.location?.message} />
        <TextInput label="Email" type="email" placeholder="you@example.com" registration={register("basic_info.email")} error={errors?.email?.message} />
        <TextInput label="Phone" placeholder="+34 612 448 910" registration={register("basic_info.phone")} error={errors?.phone?.message} />
      </div>
      <fieldset className="rounded-xl border border-line bg-white p-4">
        <legend className="px-1 text-sm font-semibold text-ink">Social links</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="GitHub" placeholder="https://github.com/you" registration={register("basic_info.socials.github")} error={errors?.socials?.github?.message} />
          <TextInput label="LinkedIn" placeholder="https://linkedin.com/in/you" registration={register("basic_info.socials.linkedin")} error={errors?.socials?.linkedin?.message} />
          <TextInput label="Twitter / X" placeholder="https://x.com/you" registration={register("basic_info.socials.twitter")} error={errors?.socials?.twitter?.message} />
          <TextInput label="Website" placeholder="https://yoursite.com" registration={register("basic_info.socials.website")} error={errors?.socials?.website?.message} />
        </div>
      </fieldset>
    </div>
  );
}
