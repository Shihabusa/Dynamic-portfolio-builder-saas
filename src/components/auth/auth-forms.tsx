"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validation";
import { DEMO_USER } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/confirm-dialog";

export function AuthError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-sm text-danger"
    >
      <span>{message}</span>
    </div>
  );
}

export function PasswordInput({
  label,
  error,
  registration,
  autoComplete,
  placeholder,
}: {
  label: string;
  error?: string;
  registration: ReturnType<ReturnType<typeof useForm>["register"]>;
  autoComplete: string;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <Field label={label} error={error}>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="input pr-11"
          {...registration}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center text-ink-muted hover:text-ink"
        >
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </Field>
  );
}

export function SubmitButton({
  pending,
  children,
}: {
  pending: boolean;
  children: string;
}) {
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 size={18} className="animate-spin" /> Signing in…
        </>
      ) : (
        <>
          {children}
          <ArrowRight size={18} />
        </>
      )}
    </Button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { register, handleSubmit, setError, setValue, formState } = form;

  const onSubmit = async (values: LoginInput) => {
    setPending(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError("root", { message: json.error ?? "Could not log in. Please try again." });
        return;
      }
      router.push(next.startsWith("/") ? next : "/dashboard");
      router.refresh();
    } catch {
      setError("root", { message: "Network error. Check your connection and try again." });
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <AuthError message={formState.errors.root?.message} />
      <Field label="Email" error={formState.errors.email?.message}>
        <input
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="input"
          {...register("email")}
        />
      </Field>
      <PasswordInput
        label="Password"
        autoComplete="current-password"
        registration={register("password")}
        error={formState.errors.password?.message}
      />
      <SubmitButton pending={pending}>Log in</SubmitButton>
      <div className="rounded-xl border border-dashed border-line-strong bg-white p-4">
        <p className="text-sm font-semibold text-ink">Just looking around?</p>
        <p className="mt-1 text-xs leading-5 text-ink-muted">
          Use the demo account to explore a fully filled-in portfolio. Everything is
          editable.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setValue("email", DEMO_USER.email, { shouldValidate: true });
              setValue("password", DEMO_USER.password, { shouldValidate: true });
            }}
          >
            Fill demo credentials
          </Button>
          <Link
            href="/alex-rivera"
            className="inline-flex h-9 items-center rounded-lg px-3 text-[13px] font-semibold text-ink-soft hover:bg-ink/5 hover:text-ink"
          >
            View live portfolio →
          </Link>
        </div>
      </div>
    </form>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const form = useForm<{
    name: string;
    email: string;
    password: string;
  }>({
    resolver: zodResolver(signupSchemaClient),
    defaultValues: { name: "", email: "", password: "" },
  });
  const { register, handleSubmit, setError, formState } = form;

  const onSubmit = async (values: { name: string; email: string; password: string }) => {
    setPending(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError("root", { message: json.error ?? "Could not create your account." });
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("root", { message: "Network error. Check your connection and try again." });
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <AuthError message={formState.errors.root?.message} />
      <Field label="Full name" error={formState.errors.name?.message}>
        <input
          type="text"
          autoComplete="name"
          placeholder="Alex Rivera"
          className="input"
          {...register("name")}
        />
      </Field>
      <Field label="Email" error={formState.errors.email?.message}>
        <input
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="input"
          {...register("email")}
        />
      </Field>
      <PasswordInput
        label="Password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        registration={register("password")}
        error={formState.errors.password?.message}
      />
      <SubmitButton pending={pending}>Create account</SubmitButton>
    </form>
  );
}

// Tree-shakable client copy of the schema (keeps this file self-contained).
import { z } from "zod";
const signupSchemaClient = z.object({
  name: z.string().trim().min(1, "Enter your name").max(80, "Keep it under 80 characters"),
  email: z.string().trim().email("Enter a valid email address").max(160),
  password: z.string().min(8, "Use at least 8 characters").max(100),
});
