import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/auth-forms";
import { getSessionUser } from "@/lib/session";

export const metadata = { title: "Create your account" };

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  return (
    <AuthShell
      title="Create your account"
      subtitle="Claim your username, fill in your CV and go live — all in a few minutes."
      footer={
        <>
          Already have an account?{" "}
          <a href="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
            Log in
          </a>
        </>
      }
    >
      <SignupForm />
    </AuthShell>
  );
}
