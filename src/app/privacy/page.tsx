import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

// DRAFT placeholder: replace with the real privacy policy before inviting
// anyone outside a small group of testers. The list below describes what the
// app actually stores today, so it is accurate - it is just not a full policy.
export default function PrivacyPage() {
  return (
    <div className="max-w-md w-full mx-auto px-6 pt-10 pb-16">
      <Link href="/" className="text-sm text-indigo font-medium">
        ← Back
      </Link>
      <h1 className="font-display font-semibold tracking-tight text-3xl mt-6 mb-2">Privacy</h1>
      <p className="text-sm text-ink-soft mb-8">
        Draft. A full privacy policy will be published before public launch.
      </p>

      <h2 className="font-display font-semibold text-lg mb-2">What Council stores</h2>
      <ul className="text-sm text-ink-soft leading-relaxed list-disc pl-5 mb-6 space-y-1">
        <li>Your name and email address, and your password (stored securely, never in plain text).</li>
        <li>Your Circle connections, the councils you own or belong to, and invitations.</li>
        <li>The questions you post, and the votes and reasons you give.</li>
        <li>On your own device only: your chosen theme and, briefly, an invite code you were opening.</li>
      </ul>

      <h2 className="font-display font-semibold text-lg mb-2">Who can see it</h2>
      <ul className="text-sm text-ink-soft leading-relaxed list-disc pl-5 mb-6 space-y-1">
        <li>Questions and votes are visible only to the members of that council.</li>
        <li>People in your Circle, and people who share a council with you, can see your name.</li>
        <li>Nobody else can see your account.</li>
      </ul>

      <h2 className="font-display font-semibold text-lg mb-2">Where it runs</h2>
      <p className="text-sm text-ink-soft leading-relaxed mb-6">
        The website is hosted on GitHub Pages. Accounts and data are stored with
        Supabase. Council does not use advertising or analytics trackers.
      </p>

      <h2 className="font-display font-semibold text-lg mb-2">Contact</h2>
      <p className="text-sm text-ink-soft">{CONTACT_EMAIL || "[Contact address to be added]"}</p>
    </div>
  );
}