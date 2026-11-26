import Link from "next/link";

// DRAFT placeholder: replace with real terms of use before public launch.
export default function TermsPage() {
  return (
    <div className="max-w-md w-full mx-auto px-6 pt-10 pb-16">
      <Link href="/" className="text-sm text-indigo font-medium">
        ← Back
      </Link>
      <h1 className="font-display font-semibold tracking-tight text-3xl mt-6 mb-2">Terms</h1>
      <p className="text-sm text-ink-soft mb-8">
        Draft. Full terms of use will be published before public launch.
      </p>
      <p className="text-sm text-ink-soft leading-relaxed mb-4">
        Council is currently a test version. Features may change and data may be
        reset while it is being built.
      </p>
      <p className="text-sm text-ink-soft leading-relaxed mb-4">
        The people in your councils give opinions, not professional advice. Don&apos;t
        rely on Council alone for medical, legal or financial decisions.
      </p>
      <p className="text-sm text-ink-soft leading-relaxed">
        Be respectful: don&apos;t post content that is unlawful or that harasses other people.
      </p>
    </div>
  );
}