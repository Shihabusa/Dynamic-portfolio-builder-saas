"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SafeUser } from "@/lib/users";
import { slugFromName, validateUsername } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

type Availability = "checking" | "available" | "taken" | "invalid";

export function ClaimUsernameForm({
  user,
  siteOrigin,
}: {
  user: SafeUser;
  siteOrigin: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState(() => slugFromName(user.name));
  const [state, setState] = useState<Availability>("checking");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  const check = useMemo(() => validateUsername(username), [username]);

  useEffect(() => {
    if (!check.ok) {
      setState("invalid");
      setMessage(check.message);
      return;
    }
    let cancelled = false;
    setState("checking");
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/username/available?username=${encodeURIComponent(check.value)}`,
        );
        const json = (await res.json()) as { available: boolean; message?: string };
        if (cancelled) return;
        if (json.available) {
          setState("available");
          setMessage("");
        } else {
          setState("taken");
          setMessage(json.message ?? "That username is already taken.");
        }
      } catch {
        if (!cancelled) setState("invalid"), setMessage("Couldn't check availability. Try again.");
      }
    }, 350);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [check]);

  const submit = async () => {
    if (state !== "available") return;
    setPending(true);
    try {
      const res = await fetch("/api/username", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: check.ok ? check.value : username }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        username?: string;
        error?: string;
      };
      if (!res.ok || !json.username) {
        setState("taken");
        setMessage(json.error ?? "Couldn't claim that username.");
        return;
      }
      toast({
        variant: "success",
        title: "Username claimed",
        description: `${siteOrigin.replace(/^https?:\/\//, "")}/${json.username}`,
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast({ variant: "error", title: "Network error", description: "Please try again." });
    } finally {
      setPending(false);
    }
  };

  const host = siteOrigin.replace(/^https?:\/\//, "");
  const suggestions =
    state === "taken" && check.ok
      ? [`${check.value}-dev`, `${check.value}-${new Date().getFullYear()}`, `${check.value}-1`]
      : [];

  return (
    <div>
      <div
        className={cn(
          "flex items-stretch overflow-hidden rounded-xl border bg-white transition focus-within:ring-4",
          state === "taken" || state === "invalid"
            ? "border-danger focus-within:ring-danger/10"
            : state === "available"
              ? "border-success focus-within:ring-success/10"
              : "border-line focus-within:ring-ink/5",
        )}
      >
        <span className="flex items-center border-r border-line bg-paper px-3 text-sm text-ink-muted">
          {host}/
        </span>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void submit();
            }
          }}
          placeholder="yourname"
          aria-label="Username"
          spellCheck={false}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-lg font-semibold text-ink outline-none placeholder:text-ink-muted placeholder:font-normal"
        />
        <span className="grid w-12 place-items-center">
          {state === "checking" ? (
            <Loader2 size={18} className="animate-spin text-ink-muted" />
          ) : state === "available" ? (
            <CheckCircle2 size={20} className="text-success" />
          ) : username ? (
            <XCircle size={20} className="text-danger" />
          ) : null}
        </span>
      </div>
      <p
        className={cn(
          "mt-2 min-h-5 text-xs font-medium",
          state === "available"
            ? "text-success"
            : state === "invalid" || state === "taken"
              ? "text-danger"
              : "text-ink-muted",
        )}
      >
        {state === "checking" && "Checking availability…"}
        {state === "available" && `${host}/${check.ok ? check.value : username} is yours to claim.`}
        {(state === "invalid" || state === "taken") && message}
      </p>
      {suggestions.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <span>Try:</span>
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setUsername(s)}
              className="cursor-pointer rounded-md border border-line bg-paper px-2 py-1 font-semibold text-ink hover:border-ink"
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <Button
        size="lg"
        className="mt-5 w-full"
        disabled={state !== "available" || pending}
        onClick={() => void submit()}
      >
        {pending ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Claiming…
          </>
        ) : (
          <>
            Claim & open dashboard <ArrowRight size={18} />
          </>
        )}
      </Button>
      <p className="mt-4 text-center text-xs text-ink-muted">
        Your portfolio stays private until you press Go Live.
      </p>
    </div>
  );
}
