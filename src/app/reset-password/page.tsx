"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";
import { Button, Input, Label } from "@/components/ui";

const MIN_LENGTH = 6;

// The page the "reset your password" email links to. Supabase signs the
// person in with a short-lived recovery session when the link is opened; this
// page then lets them choose a new password. With no valid link (no session)
// it says so and points back to the request page.
export default function ResetPasswordPage() {
  const { session, loading, updatePassword } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tooShort = password.length > 0 && password.length < MIN_LENGTH;
  const mismatch = confirm.length > 0 && password !== confirm;
  const canSubmit = password.length >= MIN_LENGTH && password === confirm && !saving;

  async function submit() {
    if (!canSubmit) return;
    setSaving(true);
    setError(null);
    const { error } = await updatePassword(password);
    setSaving(false);
    if (error) {
      setError(error);
      return;
    }
    setDone(true);
  }

  const header = (
    <div className="flex items-center gap-2.5 mb-6">
      <Logo size={28} className="text-ink" accent="var(--color-brass)" />
      <span className="font-display font-semibold text-xl">Council</span>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-md w-full mx-auto px-6 pt-16">
        {header}
        <p className="text-ink-soft text-sm">Checking your link…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-md w-full mx-auto px-6 pt-16 pb-10 flex-1 flex flex-col">
        {header}
        <AlertCircle className="text-rose mb-3" size={28} />
        <h1 className="font-display font-semibold tracking-tight text-3xl mb-3">
          This link can&apos;t be used
        </h1>
        <p className="text-ink-soft leading-relaxed mb-8">
          Password reset links work once and expire after a short time. Ask for
          a new one and try again.
        </p>
        <Link
          href="/forgot-password/"
          className="ui-btn btn-primary py-3 text-center text-sm font-medium"
        >
          Send me a new link
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-md w-full mx-auto px-6 pt-16 pb-10 flex-1 flex flex-col">
        {header}
        <CheckCircle2 className="text-indigo mb-3" size={28} />
        <h1 className="font-display font-semibold tracking-tight text-3xl mb-3">
          Password updated
        </h1>
        <p className="text-ink-soft leading-relaxed mb-8">
          You&apos;re signed in with your new password.
        </p>
        <Link
          href="/queue/"
          className="ui-btn btn-primary py-3 text-center text-sm font-medium"
        >
          Continue
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full mx-auto px-6 pt-16 pb-10 flex-1 flex flex-col">
      {header}
      <h1 className="font-display font-semibold tracking-tight text-3xl mb-2">
        Choose a new password
      </h1>
      <p className="text-ink-soft mb-8">At least {MIN_LENGTH} characters.</p>

      <div className="flex flex-col gap-4 mb-6">
        <div>
          <Label>New password</Label>
          <div className="mt-1">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </div>
          {tooShort && (
            <p className="text-xs text-rose mt-1">
              Use at least {MIN_LENGTH} characters.
            </p>
          )}
        </div>
        <div>
          <Label>Confirm new password</Label>
          <div className="mt-1">
            <Input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
            />
          </div>
          {mismatch && <p className="text-xs text-rose mt-1">The passwords don&apos;t match.</p>}
        </div>
      </div>

      {error && <p className="text-sm text-rose mb-4">{error}</p>}

      <Button onClick={submit} disabled={!canSubmit} className="w-full">
        Set new password
      </Button>
    </div>
  );
}