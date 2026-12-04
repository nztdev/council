"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";
import { Button, Input, Label } from "@/components/ui";

function friendly(message: string): string {
  if (/rate limit|too many/i.test(message)) {
    return "Too many emails were sent. Please wait a few minutes and try again.";
  }
  return message;
}

export default function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!email.trim()) return;
    setSending(true);
    setError(null);
    const { error } = await requestPasswordReset(email.trim());
    setSending(false);
    if (error) {
      setError(friendly(error));
      return;
    }
    setSent(true);
  }

  return (
    <div className="max-w-md w-full mx-auto px-6 pt-16 pb-10 flex-1 flex flex-col">
      <div className="flex items-center gap-2.5 mb-6">
        <Logo size={28} className="text-ink" accent="var(--color-brass)" />
        <span className="font-display font-semibold text-xl">Council</span>
      </div>

      {sent ? (
        <>
          <MailCheck className="text-indigo mb-4" size={28} />
          <h1 className="font-display font-semibold tracking-tight text-3xl mb-3">
            Check your email
          </h1>
          <p className="text-ink-soft leading-relaxed mb-8">
            If an account exists for <span className="font-medium text-ink">{email.trim()}</span>,
            we&apos;ve sent a link to choose a new password. It can take a minute
            to arrive, and it may land in spam.
          </p>
          <Link href="/signin/" className="text-indigo font-medium text-sm">
            Back to sign in
          </Link>
        </>
      ) : (
        <>
          <h1 className="font-display font-semibold tracking-tight text-3xl mb-2">
            Reset your password
          </h1>
          <p className="text-ink-soft mb-8">
            Enter your email and we&apos;ll send you a link to choose a new one.
          </p>
          <div className="mb-6">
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
          {error && <p className="text-sm text-rose mb-4">{error}</p>}
          <Button onClick={submit} disabled={!email.trim() || sending} className="w-full mb-6">
            Send reset link
          </Button>
          <Link href="/signin/" className="text-sm text-ink-soft text-center">
            Back to sign in
          </Link>
        </>
      )}
    </div>
  );
}