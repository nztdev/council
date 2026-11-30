"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";
import { enterPreviewMode } from "@/lib/preview";
import { basePath } from "@/lib/base-path";

const STEPS = [
  { title: "Ask", text: "Post a question to a council of people you chose." },
  { title: "They answer", text: "Advisors say Yes, Maybe or No, and tell you why." },
  { title: "You decide", text: "See every answer together, then make the call." },
];

const PRIVACY_POINTS = [
  "Only people you invite can see your questions.",
  "Nobody can add you to a council without your agreement.",
  "No feeds, likes, followers or ads.",
];

// The front door for signed-out visitors on the web. Everyone else skips it:
// signed-in people go to their queue, and the installed app (which starts
// at /queue) never shows it. The page is always rendered in the Chamber
// look (data-theme below), whatever theme a returning visitor chose.
export default function Home() {
  const { session, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (session) {
      router.replace("/queue/");
      return;
    }
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) router.replace("/signin/");
  }, [loading, session, router]);

  function tryDemo() {
    enterPreviewMode();
    // A full reload so the sign-in state re-checks preview mode (see signin).
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `${basePath}/queue/`;
  }

  return (
    // -mb-20 cancels the space the app layout reserves for the bottom tab bar,
    // which isn't shown here - otherwise a light strip appears under the footer.
    <div data-theme="chamber" className="flex-1 flex flex-col bg-stone text-ink -mb-20">
      <section className="hero">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Logo size={30} className="text-[#F6F8F7]" />
              <span className="font-display font-semibold text-xl">Council</span>
            </div>
            <Link href="/signin/" className="text-sm font-semibold underline">
              Sign in
            </Link>
          </div>

          <p className="hero-eyebrow mt-11 text-[11px] font-semibold tracking-[0.14em] uppercase">
            For decisions that matter
          </p>
          <h1 className="font-display font-semibold tracking-tight text-[38px] leading-[1.08] mt-3 mb-4">
            Ask the people whose judgement you trust.
          </h1>
          <p className="text-[#C9D8D0] leading-relaxed mb-7">
            Private councils of people you choose. Post a question, get honest
            answers, then decide.
          </p>

          <Link
            href="/signup/"
            className="ui-btn flex h-[52px] items-center justify-center font-semibold mb-3"
            style={{ background: "#E3B964", color: "#0E3B2E" }}
          >
            Create your account
          </Link>
          <button
            onClick={tryDemo}
            className="ui-btn w-full h-[52px] font-semibold border-[1.5px]"
            style={{ borderColor: "#6E8F81" }}
          >
            Try a demo
          </button>
          <p className="text-center text-xs mt-3" style={{ color: "#A9BDB3" }}>
            The demo uses sample data. Nothing is saved.
          </p>
        </div>
      </section>

      <div className="max-w-md w-full mx-auto px-6">
        <div className="ui-card -mt-16 relative z-10 p-5">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="h-9 w-9 rounded-full bg-indigo-soft flex items-center justify-center font-display font-semibold">
              M
            </div>
            <p className="text-[13px] text-ink-soft">
              <b className="text-ink">Marta</b> · Family
            </p>
          </div>
          <p className="font-display font-semibold text-[22px] leading-tight mb-1.5">
            Should I take the job offer in Lisbon?
          </p>
          <p className="text-sm text-ink-soft mb-4">
            Better pay, but it means leaving everyone I know.
          </p>
          <div className="flex gap-2 text-sm font-semibold" aria-hidden="true">
            <span className="flex-1 text-center py-2.5 rounded-full bg-ink text-white">Yes</span>
            <span className="flex-1 text-center py-2.5 rounded-full bg-brass-soft text-brass">Maybe</span>
            <span className="flex-1 text-center py-2.5 rounded-full border-[1.5px] border-rose text-rose">No</span>
          </div>
        </div>

        <section className="pt-10 pb-2">
          <h2 className="font-display font-semibold text-[26px] mb-6">How it works</h2>
          {STEPS.map((step, i) => (
            <div key={step.title} className="flex gap-3.5 mb-5">
              <div
                className="h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-[15px] font-semibold"
                style={{ background: "#E3B964", color: "#0E3B2E" }}
              >
                {i + 1}
              </div>
              <div>
                <p className="font-display font-semibold text-[17px]">{step.title}</p>
                <p className="text-sm text-ink-soft mt-0.5">{step.text}</p>
              </div>
            </div>
          ))}
        </section>
      </div>

      <section className="bg-indigo-soft mt-6">
        <div className="max-w-md mx-auto px-6 pt-8 pb-5">
          <h2 className="font-display font-semibold text-2xl mb-5">Private by design</h2>
          {PRIVACY_POINTS.map((point) => (
            <div key={point} className="flex gap-3 items-start mb-3">
              <Check className="text-indigo shrink-0 mt-0.5" size={20} />
              <p className="text-[15px] leading-snug">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-md w-full mx-auto px-6 py-10 text-center">
        <h2 className="font-display font-semibold text-[26px] leading-tight mb-5">
          Start with one person you trust.
        </h2>
        <Link
          href="/signup/"
          className="ui-btn btn-primary flex h-[52px] items-center justify-center font-semibold"
        >
          Create your account
        </Link>
      </section>

      <footer className="hero !pt-6 !pb-6 text-center">
        <p className="text-[13px] text-[#C9D8D0]">
          <Link href="/privacy/">Privacy</Link> · <Link href="/terms/">Terms</Link>
        </p>
        <p className="text-xs mt-2.5" style={{ color: "#A9BDB3" }}>
          © Council
        </p>
      </footer>
    </div>
  );
}