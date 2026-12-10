"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function ImageUploader({
  value,
  onChange,
  kind,
  label,
  hint,
}: {
  value: string;
  onChange: (url: string) => void;
  kind: "avatar" | "project";
  label?: string;
  hint?: string;
}) {
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const isAvatar = kind === "avatar";

  const upload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({ variant: "error", title: "Please choose an image file" });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({
        variant: "error",
        title: "Image is too large",
        description: "Keep uploads under 5 MB.",
      });
      return;
    }
    setBusy(true);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("kind", kind);
      const res = await fetch("/api/upload", { method: "POST", body });
      const json = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.url) {
        throw new Error(json.error || "Upload failed");
      }
      onChange(json.url);
      toast({ variant: "success", title: "Image uploaded" });
    } catch (error) {
      toast({
        variant: "error",
        title: "Upload failed",
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="flex items-start gap-4">
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border border-line bg-white",
          isAvatar ? "h-24 w-24 rounded-full" : "w-40 rounded-xl",
          !isAvatar && "aspect-video",
          dragging && "border-ink",
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) void upload(file);
        }}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-ink-muted">
            {isAvatar ? <UserRound size={28} /> : <ImagePlus size={28} />}
          </div>
        )}
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-white/75">
            <Loader2 size={22} className="animate-spin text-ink" />
          </div>
        )}
      </div>
      <div className="min-w-0 space-y-2">
        <p className="text-sm font-semibold text-ink">
          {label ?? (isAvatar ? "Profile picture" : "Project thumbnail")}
        </p>
        <p className="text-xs leading-5 text-ink-muted">
          {hint ?? "PNG, JPG or WebP up to 5 MB. Drag & drop works too."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {busy ? "Uploading…" : "Upload image"}
          </Button>
          {value && (
            <Button size="sm" variant="ghost" onClick={() => onChange("")}>
              Remove
            </Button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void upload(file);
          }}
        />
      </div>
    </div>
  );
}
