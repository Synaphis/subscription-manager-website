import { siteConfig } from "@/lib/site";

type DownloadButtonProps = {
  className?: string;
};

export function DownloadButton({ className = "" }: DownloadButtonProps) {
  const label = "Download on the App Store";
  const classes = `inline-flex min-h-12 min-w-0 items-center justify-center border border-foreground bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:bg-background hover:text-foreground focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-4 ${className}`;

  if (!siteConfig.appStoreUrl) {
    return (
      <span
        aria-disabled="true"
        title="Add the App Store URL in lib/site.ts before launch."
        className={`${classes} cursor-not-allowed opacity-60 hover:translate-y-0 hover:bg-foreground hover:text-background`}
      >
        {label}
      </span>
    );
  }

  return (
    <a
      className={classes}
      href={siteConfig.appStoreUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  );
}
