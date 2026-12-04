"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";
import { afterAuthPath } from "@/lib/pending-invite";
import { hasSignedInBefore } from "@/lib/returning";
import { enterPreviewMode } from "@/lib/preview";
import { basePath } from "@/lib/base-path";
import { Button, Input, Label } from "@/components/ui";

export default function SignInPage() {
  const { signIn } = useAuth();
  const router = useRouter();
  // null until this device has been checked (the page is pre-built, so it
  // can't know in advance whether the person has been here before).
  const [returning, setReturning] = useState<boolean | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReturning(hasSignedInBefore());
  }, []);

  async function submit() {
    if (!email.trim() || !password) return;
    setSubmitting(true);
    setError(null);
    const { error } = await signIn(email.trim(), password);
    setSubmitting(false);
    if (error) {
      setError(error);
      return;
    }
    router.replace(afterAuthPath());
  }

  function tryDemo() {
    enterPreviewMode();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `${basePath}/queue/`;
  }

  const checking = returning === null;
  const formVisible = returning === true || showForm;

  return (
    <div className="max-w-md w-full mx-auto px-6 pt-16 pb-10 flex-1 flex flex-col">
      <div className="flex items-center gap-2.5 mb-6">
        <Logo size={28} className="text-ink" accent="var(--color-brass)" />
        <span className="font-display font-semibold text-xl">Council</span>
      </div>

      <div className={checking ? "invisible" : ""}>
        <h1 className="font-display font-semibold tracking-tight text-4xl leading-tight mb-2">
          {returning ? "Welcome back." : "Welcome to Council."}
        </h1>
        <p className="text-ink-soft mb-10">
          {returning
            ? "Sign in to see your queue."
            : "Ask the people whose judgement you trust."}
        </p>
      </div>

      {!checking && formVisible && (
        <>
          <div className="flex flex-col gap-4 mb-6">
            <div>
              <Label>Email</Label>
              <div className="mt-1">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <Label>Password</Label>
              <div className="mt-1">
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {error && <p className="text-sm text-rose mb-4">{error}</p>}

          <Button
            onClick={submit}
            disabled={!email.trim() || !password || submitting}
            className="mb-6 w-full"
          >
            Sign in
          </Button>

          <p className="text-sm text-center mb-3">
            <Link href="/forgot-password/" className="text-indigo font-medium">
              Forgot your password?
            </Link>
          </p>

          <p className="text-sm text-ink-soft text-center mb-6">
            New here?{" "}
            <Link href="/signup/" className="text-indigo font-medium">
              Create an account
            </Link>
          </p>
        </>
      )}

      {!checking && !formVisible && (
        <div className="flex flex-col gap-3 mb-6">
          <Link
            href="/signup/"
            className="ui-btn btn-primary py-3 text-center text-sm font-medium"
          >
            Create your account
          </Link>
          <Button variant="secondary" onClick={() => setShowForm(true)} className="w-full">
            I already have an account
          </Button>
        </div>
      )}

      {!checking && (
        <>
          <Button
            variant="secondary"
            onClick={tryDemo}
            icon={<Sparkles size={16} />}
            className="w-full border-dashed"
          >
            Try a demo (no account needed)
          </Button>
          <p className="text-xs text-ink-soft text-center mt-2">
            Shows the app with sample data. Nothing you do here is saved.
          </p>
        </>
      )}
    </div>
  );
}