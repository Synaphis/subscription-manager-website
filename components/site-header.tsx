import Link from "next/link";
import { DownloadButton } from "@/components/download-button";
import { siteConfig } from "@/lib/site";

const navItems = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/support", label: "Support" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 text-foreground focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-4"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="grid size-9 place-items-center border border-foreground">
            <span className="size-3 rounded-full border border-foreground" />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex w-full min-w-0 flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-muted lg:w-auto"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-foreground focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-4"
            >
              {item.label}
            </Link>
          ))}
          <DownloadButton className="w-full max-w-full min-h-10 px-4 py-2 text-center sm:w-auto" />
        </nav>
      </div>
    </header>
  );
}
