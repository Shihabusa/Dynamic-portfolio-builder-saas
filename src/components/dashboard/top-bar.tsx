"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Link2,
  Loader2,
  LogOut,
  Rocket,
  Save,
  EyeOff,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { SafeUser } from "@/lib/users";
import { initials } from "@/lib/format";
import { Logo } from "@/components/logo";
import { Button, IconButton, buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export type SaveStatus = "saved" | "dirty" | "saving" | "error";

const STATUS: Record<SaveStatus, { icon: typeof CheckCircle2; text: string; className: string; spin?: boolean }> = {
  saved: { icon: CheckCircle2, text: "Saved", className: "text-success" },
  dirty: { icon: CheckCircle2, text: "Unsaved changes", className: "text-ink-muted" },
  saving: { icon: Loader2, text: "Saving…", className: "text-ink-soft", spin: true },
  error: { icon: AlertCircle, text: "Couldn't save", className: "text-danger" },
};

export function StatusBadge({ status, className }: { status: SaveStatus; className?: string }) {
  const meta = STATUS[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[13px] font-medium", meta.className, className)}>
      <meta.icon size={15} className={cn(meta.spin && "animate-spin")} />
      {meta.text}
    </span>
  );
}

export function DashboardTopBar({
  username,
  host,
  displayName,
  status,
  isPublished,
  saving,
  user,
  onSave,
  onPublish,
  onUnpublish,
  onLogout,
}: {
  username: string;
  host: string;
  displayName: string;
  status: SaveStatus;
  isPublished: boolean;
  saving: boolean;
  user: SafeUser;
  onSave: () => void;
  onPublish: () => void;
  onUnpublish: () => void;
  onLogout: () => void;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${host}/${username}`);
      toast({ variant: "success", title: "Link copied", description: `${host}/${username}` });
    } catch {
      toast({ variant: "info", title: "Your link", description: `${host}/${username}` });
    }
  };

  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-white px-4 lg:px-5">
      <Logo href="/" className="hidden sm:inline-flex" />
      <div className="hidden min-w-0 sm:block">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Editing</p>
        <p className="truncate text-sm font-semibold text-ink">{displayName}</p>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <StatusBadge status={status} className="hidden md:inline-flex" />

        {isPublished && (
          <div className="hidden items-center gap-1 rounded-lg border border-line bg-paper py-1 pl-2.5 pr-1 lg:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            <span className="max-w-[180px] truncate text-[13px] text-ink-soft">
              {host}/{username}
            </span>
            <IconButton aria-label="Copy public link" onClick={() => void copyLink()} className="h-7 w-7">
              <Copy size={14} />
            </IconButton>
            <a
              href={`/${username}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Open public portfolio"
              className="grid h-7 w-7 place-items-center rounded-lg text-ink-muted hover:bg-ink/5 hover:text-ink"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        )}

        <Button variant="secondary" onClick={onSave} disabled={saving} className="hidden sm:inline-flex">
          {status === "saving" ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {isPublished ? "Save" : "Save draft"}
        </Button>

        <div className="relative flex">
          <Button variant="accent" onClick={onPublish} disabled={saving} className="rounded-r-none sm:rounded-r-none">
            <Rocket size={15} />
            <span className="hidden sm:inline">{isPublished ? "Update Live Site" : "Go Live"}</span>
            <span className="sm:hidden">{isPublished ? "Update" : "Go Live"}</span>
          </Button>
          {isPublished && (
            <>
              <button
                type="button"
                aria-label="Publishing options"
                onClick={() => setMenuOpen((v) => !v)}
                className="grid h-10 w-9 cursor-pointer place-items-center rounded-r-lg border-l border-white/25 bg-accent text-white transition hover:bg-accent-deep"
              >
                <ChevronDown size={15} />
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 top-12 z-20 w-64 animate-toast-in rounded-xl border border-line bg-white p-1.5 shadow-float">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        void copyLink();
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-ink hover:bg-paper"
                    >
                      <Link2 size={15} className="text-ink-muted" /> Copy public link
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onUnpublish();
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-danger hover:bg-danger-soft"
                    >
                      <EyeOff size={15} /> Take offline
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setUserOpen((v) => !v)}
            aria-label="Account menu"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-ink font-display text-sm text-white transition hover:opacity-90"
          >
            {initials(user.name || user.email)}
          </button>
          {userOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setUserOpen(false)} />
              <div className="absolute right-0 top-11 z-20 w-60 animate-toast-in rounded-xl border border-line bg-white p-1.5 shadow-float">
                <div className="px-3 py-2">
                  <p className="truncate text-sm font-semibold text-ink">{user.name || "Account"}</p>
                  <p className="truncate text-xs text-ink-muted">{user.email}</p>
                </div>
                <div className="my-1 h-px bg-line" />
                <Link
                  href="/"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-paper"
                >
                  Back to home
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen(false);
                    void (async () => {
                      await fetch("/api/auth/logout", { method: "POST" });
                      router.push("/");
                      router.refresh();
                    })();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-danger hover:bg-danger-soft"
                >
                  <LogOut size={15} /> Log out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export { buttonClass, Check };
