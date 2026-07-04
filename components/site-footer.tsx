import Link from "next/link";
import { siteConfig } from "@/lib/site";

const footerLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/privacy-choices", label: "Privacy Choices" },
  { href: "/terms", label: "Terms" },
  { href: "/support", label: "Support" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-10 sm:px-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-lg font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-inverse-muted">
            {siteConfig.tagline}
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-inverse-muted">
              App Review URLs
            </p>
            <nav className="mt-4 flex flex-col gap-3 text-sm">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit border-b border-transparent transition hover:border-background focus:outline-none focus:ring-2 focus:ring-background focus:ring-offset-4 focus:ring-offset-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <address className="not-italic">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-inverse-muted">
              Contact
            </p>
            <p className="mt-4 text-sm">{siteConfig.legalEntityName}</p>
            <a
              className="mt-2 block w-fit border-b border-transparent text-sm transition hover:border-background focus:outline-none focus:ring-2 focus:ring-background focus:ring-offset-4 focus:ring-offset-foreground"
              href={`mailto:${siteConfig.supportEmail}`}
            >
              {siteConfig.supportEmail}
            </a>
            <p className="mt-2 max-w-xs text-sm leading-6 text-inverse-muted">
              {siteConfig.mailingAddress}
            </p>
          </address>
        </div>
      </div>
    </footer>
  );
}
