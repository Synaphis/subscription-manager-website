import { DownloadButton } from "@/components/download-button";
import { MiniLedger, RenewalLoopIllustration } from "@/components/line-illustrations";
import { siteConfig } from "@/lib/site";

const productPillars = [
  {
    title: "Track the renewals",
    copy: "Keep subscriptions, trials, recurring bills, renewal dates, billing cycles, categories, and notes in one place.",
  },
  {
    title: "Review before charges",
    copy: "See what is due soon, catch trial endings, and turn annual renewals into deliberate decisions instead of surprises.",
  },
  {
    title: "Import with approval",
    copy: "Paste receipt or statement text, review detected subscriptions, and choose what to accept. Nothing is silently added.",
  },
];

const appFlows = [
  "Today dashboard for totals, due-soon renewals, trial warnings, quick add, import, and audit cards.",
  "Subscription list for searching, filtering, editing, soft deleting, and tracking local sync status.",
  "Calendar view for understanding when recurring charges are expected.",
  "Audit area for deterministic findings such as duplicated categories, high-cost items, and upcoming renewals.",
  "Settings for plan status, restore purchases, notifications, privacy, terms, support, sign out, and account deletion.",
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid min-h-[calc(100svh-81px)] w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Native iOS subscription manager
            </p>
            <h1 className="mt-6 max-w-3xl text-balance text-[clamp(4rem,14vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.035em]">
              Loops
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-xl leading-9 text-muted">
              {siteConfig.tagline} Track subscriptions, trials, recurring
              bills, upcoming charges, and cancellation decisions without
              turning your life into a spreadsheet.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DownloadButton />
              <p className="max-w-sm text-sm leading-6 text-muted">
                {siteConfig.trialLength} free trial. Then{" "}
                {siteConfig.monthlyPrice}/month or {siteConfig.yearlyPrice}/year
                through Apple.
              </p>
            </div>
          </div>
          <RenewalLoopIllustration />
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.7fr_1fr] lg:py-24">
          <div>
            <h2 className="max-w-lg text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              What am I paying for, when does it renew, and is it worth keeping?
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {productPillars.map((pillar) => (
              <article key={pillar.title} className="border-t border-inverse-border pt-5">
                <h3 className="text-xl font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-inverse-muted">
                  {pillar.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Inside the app
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Built around the recurring-payment loop.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-muted">
              Loops is not a bank-linking app, a Gmail scanner, an automatic
              cancellation service, or a financial advisor. It is a focused
              place to make recurring payments visible and reviewable.
            </p>
          </div>
          <div className="border border-foreground bg-background p-6 sm:p-8">
            <MiniLedger />
            <ul className="mt-8 divide-y divide-border">
              {appFlows.map((flow) => (
                <li key={flow} className="py-4 text-sm leading-7 text-muted">
                  {flow}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-3 lg:py-24">
          <div className="lg:col-span-1">
            <h2 className="text-balance text-4xl font-semibold tracking-tight">
              Privacy by design, not by footnote.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {[
              "No ads, tracking pixels, marketing analytics, or sale of personal data are planned for launch.",
              "Import parsing can use OpenAI only on the backend. The API key is never in the iOS app.",
              "Supabase stores account and subscription data with user-owned access controls.",
              "StoreKit subscriptions are verified before backend entitlements are updated.",
            ].map((item) => (
              <p key={item} className="border border-border bg-surface p-5 text-sm leading-7 text-muted">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Loops Pro
            </p>
            <h2 className="mt-5 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Start with a trial. Keep it if it keeps you ahead.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
              Loops Pro uses Apple&apos;s in-app purchase system. Restore
              purchases, account deletion, support, privacy, and terms remain
              reachable even when the main product is behind the paywall.
            </p>
          </div>
          <div className="border border-foreground bg-foreground p-6 text-background sm:p-8">
            <p className="font-mono text-sm text-inverse-muted">
              {siteConfig.trialLength} free trial
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-inverse-border p-5">
                <p className="text-3xl font-semibold">{siteConfig.monthlyPrice}</p>
                <p className="mt-2 text-sm text-inverse-muted">per month</p>
              </div>
              <div className="border border-inverse-border p-5">
                <p className="text-3xl font-semibold">{siteConfig.yearlyPrice}</p>
                <p className="mt-2 text-sm text-inverse-muted">per year</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-7 text-inverse-muted">
              Final purchase, renewal, cancellation, and refund controls are
              handled by Apple through your App Store account.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
