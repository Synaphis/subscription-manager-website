import type { Metadata } from "next";
import { ContactBlock, LegalPage } from "@/components/legal-page";
import { requiredBeforeReview, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Contact Loops support for account, privacy, billing, restore purchases, import, reminder, and deletion help.",
};

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      description="Need help with Loops? This page is the public support URL for App Store review and user support."
    >
      <ContactBlock />

      <section>
        <h2>Before App Review</h2>
        <p>
          These values are intentionally centralized and must be replaced before
          final submission:
        </p>
        <ul>
          {requiredBeforeReview.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Common support topics</h2>
        <h3>Restore purchases</h3>
        <p>
          Open Loops, go to Settings, and choose Restore Purchases. Purchases are
          managed through Apple&apos;s StoreKit system.
        </p>

        <h3>Cancel or change a subscription</h3>
        <p>
          Loops Pro subscriptions are managed in Apple account settings. Loops
          cannot directly cancel, refund, or change App Store subscriptions
          outside Apple&apos;s billing system.
        </p>

        <h3>Import suggestions look wrong</h3>
        <p>
          Import parsing is review-based. Edit or reject any suggestion before
          accepting it. Loops does not silently add imported subscriptions.
        </p>

        <h3>Reminders are not appearing</h3>
        <p>
          Check notification permission in iOS Settings and in Loops Settings.
          Renewal reminders depend on the dates and billing cycles saved in the
          app.
        </p>

        <h3>Delete account</h3>
        <p>
          Account deletion is available from Loops Settings when signed in. You
          can also contact support from this page for help with deletion or
          privacy requests.
        </p>
      </section>

      <section>
        <h2>What to include in a support email</h2>
        <ul>
          <li>The email address used for your Loops account.</li>
          <li>Your device model and iOS version, if the issue is app-related.</li>
          <li>A short description of what happened and what you expected.</li>
          <li>
            Do not send passwords, full payment card numbers, or unrelated
            sensitive documents.
          </li>
        </ul>
        <p>
          Support email:{" "}
          <a href={`mailto:${siteConfig.supportEmail}`}>
            {siteConfig.supportEmail}
          </a>
        </p>
      </section>
    </LegalPage>
  );
}
