import Link from "next/link";
import { siteConfig } from "@/lib/site";

type LegalPageProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function LegalPage({ title, description, children }: LegalPageProps) {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-muted transition hover:text-foreground focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-4"
          >
            Back to Loops
          </Link>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Last updated {siteConfig.lastUpdated}
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
            {description}
          </p>
        </div>
      </section>
      <article className="legal-prose mx-auto max-w-4xl px-5 py-14 sm:px-8">
        {children}
      </article>
    </main>
  );
}

export function ContactBlock() {
  return (
    <section aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact</h2>
      <p>
        For privacy, support, billing, or account questions, contact Loops
        support.
      </p>
      <address>
        {siteConfig.legalEntityName}
        <br />
        <a href={`mailto:${siteConfig.supportEmail}`}>
          {siteConfig.supportEmail}
        </a>
        <br />
        {siteConfig.mailingAddress}
      </address>
    </section>
  );
}
