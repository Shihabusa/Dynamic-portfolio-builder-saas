"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Sparkles, Eye } from "lucide-react";
import type { PortfolioData, PortfolioAction } from "@/lib/validation";
import { portfolioSchema, toFormValues } from "@/lib/validation";
import type { PortfolioRecord } from "@/lib/portfolio";
import { demoPortfolio } from "@/lib/demo-data";
import type { SafeUser } from "@/lib/users";
import { cn } from "@/lib/cn";
import { useToast } from "@/components/ui/toast";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DashboardTopBar, type SaveStatus } from "./top-bar";
import { TabBar, type TabId } from "./tabs";
import { LivePreview } from "./live-preview";
import { BasicInfoForm } from "./sections/basic-info-form";
import { SkillsForm } from "./sections/skills-form";
import { ExperienceForm } from "./sections/experience-form";
import { EducationForm } from "./sections/education-form";
import { ProjectsForm } from "./sections/projects-form";
import { ThemeForm } from "./sections/theme-form";

export function DashboardShell({
  initial,
  user,
  siteOrigin,
}: {
  initial: PortfolioRecord;
  user: SafeUser;
  siteOrigin: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<PortfolioData>({
    resolver: zodResolver(portfolioSchema),
    defaultValues: toFormValues(initial),
    mode: "onChange",
  });
  const { control, getValues, watch, reset } = form;

  const [tab, setTab] = useState<TabId>("basic");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [isPublished, setIsPublished] = useState(initial.isPublished);
  const [status, setStatus] = useState<SaveStatus>("saved");
  const [dirtyTick, setDirtyTick] = useState(0);
  const [confirmUnpublish, setConfirmUnpublish] = useState(false);
  const [showSampleBanner, setShowSampleBanner] = useState(
    !initial.basic_info.full_name.trim() &&
      initial.skills.length === 0 &&
      initial.experience.length === 0 &&
      initial.projects.length === 0,
  );

  const savedSnapshot = useRef(JSON.stringify(toFormValues(initial)));
  const inflight = useRef(false);
  const queued = useRef<PortfolioAction | null>(null);
  const statusRef = useRef<SaveStatus>(status);
  statusRef.current = status;

  const fullName = useWatch({ control, name: "basic_info.full_name" }) ?? "";
  const host = siteOrigin.replace(/^https?:\/\//, "");

  const isDirty = useCallback(
    () => JSON.stringify(getValues()) !== savedSnapshot.current,
    [getValues],
  );

  /* Track dirtiness on every keystroke */
  useEffect(() => {
    const sub = watch(() => {
      const dirty = isDirty();
      setStatus(dirty ? "dirty" : "saved");
      if (dirty) setDirtyTick((t) => t + 1);
    });
    return () => sub.unsubscribe();
  }, [watch, isDirty]);

  const persist = useCallback(
    async (action: PortfolioAction) => {
      if (inflight.current) {
        queued.current = action;
        return;
      }
      inflight.current = true;
      setStatus("saving");
      const payload = getValues();
      let failed = false;
      try {
        const res = await fetch("/api/portfolio", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, action }),
        });
        const json = (await res.json().catch(() => ({}))) as {
          portfolio?: PortfolioRecord;
          error?: string;
        };
        if (!res.ok || !json.portfolio) {
          throw new Error(json.error || "Could not save your portfolio.");
        }
        savedSnapshot.current = JSON.stringify(payload);
        setIsPublished(json.portfolio.isPublished);
        if (action === "publish") {
          toast({
            variant: "success",
            title: "Your portfolio is live",
            description: `${host}/${json.portfolio.username}`,
            action: {
              label: "Copy link",
              onClick: () => {
                void navigator.clipboard
                  .writeText(`${host}/${json.portfolio?.username ?? ""}`)
                  .then(() => toast({ variant: "success", title: "Link copied" }))
                  .catch(() => undefined);
              },
            },
          });
          router.refresh();
        } else if (action === "unpublish") {
          toast({
            variant: "info",
            title: "Portfolio taken offline",
            description: "Your public link now shows the not-found page until you go live again.",
          });
          router.refresh();
        }
      } catch (error) {
        failed = true;
        toast({
          variant: "error",
          title: "Couldn't save",
          description: error instanceof Error ? error.message : undefined,
        });
        setStatus("error");
      } finally {
        inflight.current = false;
        if (queued.current) {
          const next = queued.current;
          queued.current = null;
          void persist(next);
        } else if (!failed) {
          setStatus(isDirty() ? "dirty" : "saved");
        }
      }
    },
    [getValues, host, isDirty, router, toast],
  );

  /* Debounced autosave for drafts */
  useEffect(() => {
    if (status !== "dirty") return;
    const timer = window.setTimeout(() => void persist("save"), 2500);
    return () => window.clearTimeout(timer);
  }, [dirtyTick, status, persist]);

  /* Warn before leaving with unsaved edits */
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (statusRef.current === "dirty") {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, []);

  const publish = async () => {
    const name = getValues("basic_info.full_name").trim();
    if (!name) {
      setTab("basic");
      setMobileView("edit");
      toast({
        variant: "error",
        title: "Add your name first",
        description: "Your portfolio needs a name before it can go live.",
      });
      return;
    }
    await persist("publish");
  };

  const loadSample = () => {
    reset({
      ...demoPortfolio,
      basic_info: {
        ...demoPortfolio.basic_info,
        full_name: user.name || demoPortfolio.basic_info.full_name,
        email: user.email || demoPortfolio.basic_info.email,
      },
    });
    setShowSampleBanner(false);
    setStatus("dirty");
    setDirtyTick((t) => t + 1);
    toast({
      variant: "success",
      title: "Sample content loaded",
      description: "Replace it with your own details — everything is editable.",
    });
  };

  const discard = () => {
    reset(JSON.parse(savedSnapshot.current) as PortfolioData);
    setStatus("saved");
    toast({ variant: "info", title: "Changes discarded" });
  };

  const sections: Record<TabId, React.ReactNode> = {
    basic: <BasicInfoForm form={form} />,
    skills: <SkillsForm form={form} />,
    experience: <ExperienceForm form={form} />,
    education: <EducationForm form={form} />,
    projects: <ProjectsForm form={form} />,
    theme: <ThemeForm form={form} />,
  };

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <DashboardTopBar
        username={initial.username}
        host={host}
        displayName={fullName.trim() || "Untitled portfolio"}
        status={status}
        isPublished={isPublished}
        saving={status === "saving"}
        user={user}
        onSave={() => void persist("save")}
        onPublish={() => void publish()}
        onUnpublish={() => setConfirmUnpublish(true)}
        onLogout={() => undefined}
      />

      {/* Mobile edit / preview switch */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-2 lg:hidden">
        <div className="flex rounded-lg border border-line bg-paper p-0.5">
          {(["edit", "preview"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setMobileView(v)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-semibold transition",
                mobileView === v ? "bg-ink text-white" : "text-ink-soft hover:text-ink",
              )}
            >
              {v === "edit" ? <Pencil size={13} /> : <Eye size={13} />}
              {v === "edit" ? "Editor" : "Preview"}
            </button>
          ))}
        </div>
        <span className="text-xs text-ink-muted">
          {isPublished ? "Live — saved changes appear instantly" : "Draft — only you can see it"}
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <aside
          className={cn(
            "w-full shrink-0 border-r border-line bg-paper lg:block lg:w-[460px] lg:overflow-y-auto xl:w-[520px]",
            mobileView === "edit" ? "block" : "hidden",
          )}
        >
          <TabBar active={tab} onChange={setTab} />
          <div className="mx-auto max-w-xl px-5 pb-24 pt-6 lg:px-6">
            {showSampleBanner && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent-soft p-4">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-accent" />
                <div className="text-sm">
                  <p className="font-semibold text-ink">Start from example content</p>
                  <p className="mt-0.5 text-xs leading-5 text-ink-soft">
                    Load a complete sample portfolio, then replace it with your own details.
                  </p>
                  <button
                    type="button"
                    onClick={loadSample}
                    className="mt-2 cursor-pointer text-[13px] font-semibold text-accent-deep underline-offset-4 hover:underline"
                  >
                    Load sample →
                  </button>
                </div>
              </div>
            )}
            {sections[tab]}
            <div className="mt-10 flex items-center justify-between border-t border-line pt-5 text-xs text-ink-muted">
              <span>
                {isPublished ? "Live site updates when you save." : "Nothing is public until you go live."}
              </span>
              {status === "dirty" && (
                <button type="button" onClick={discard} className="cursor-pointer font-semibold text-ink hover:text-danger">
                  Discard
                </button>
              )}
            </div>
          </div>
        </aside>

        <section
          className={cn(
            "min-h-0 flex-1 flex-col bg-paper-deep lg:flex",
            mobileView === "preview" ? "flex h-[calc(100dvh-8.25rem)]" : "hidden",
          )}
        >
          <LivePreview control={control} username={initial.username} host={host} isPublished={isPublished} />
        </section>
      </div>

      <ConfirmDialog
        open={confirmUnpublish}
        title="Take your portfolio offline?"
        description="Visitors will see the not-found page at your public link. Your content stays saved and you can go live again at any time."
        confirmLabel="Take offline"
        danger
        busy={status === "saving"}
        onConfirm={() => {
          setConfirmUnpublish(false);
          void persist("unpublish");
        }}
        onClose={() => setConfirmUnpublish(false)}
      />

      {status === "saving" && (
        <span className="sr-only" aria-live="polite">
          <Loader2 size={12} /> Saving
        </span>
      )}
    </div>
  );
}
