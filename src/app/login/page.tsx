import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-forms";
import { getSessionUser } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  const { next } = await searchParams;
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to keep editing your portfolio. Changes go live the moment you save them."
      footer={
        <>
          New to Vitae?{" "}
          <a href="/signup" className="font-semibold text-ink underline-offset-4 hover:underline">
            Create an account
          </a>
        </>
      }
    >
      <LoginForm next={next ?? "/dashboard"} />
    </AuthShell>
  );
}
