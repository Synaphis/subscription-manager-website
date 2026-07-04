import type { Metadata } from "next";
import { ContactBlock, LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Choices and Account Deletion",
  description:
    "How Loops users can request access, correction, export, deletion, and account deletion.",
};

export default function PrivacyChoicesPage() {
  return (
    <LegalPage
      title="Privacy Choices and Account Deletion"
      description="Loops gives users ways to control subscription data, import data, notification permissions, and account deletion."
    >
      <section>
        <h2>Your choices</h2>
        <ul>
          <li>Add, edit, or soft-delete tracked subscriptions in the app.</li>
          <li>Review, edit, accept, or reject import suggestions.</li>
          <li>Dismiss or resolve audit findings without automatic data changes.</li>
          <li>Manage notification permission in iOS Settings.</li>
          <li>Restore purchases or manage Loops Pro through Apple.</li>
          <li>Request access, correction, export, or deletion by contacting support.</li>
        </ul>
      </section>

      <section>
        <h2>Account deletion</h2>
        <p>
          Signed-in users can request account deletion from Loops Settings.
          Account deletion is handled by an authenticated server-side deletion
          flow.
        </p>
        <ol>
          <li>Open Loops on iOS.</li>
          <li>Go to Settings.</li>
          <li>Choose Delete Account.</li>
          <li>Confirm the deletion request.</li>
        </ol>
        <p>
          If you cannot access the app, contact {siteConfig.supportEmail} from
          the email address associated with your Loops account.
        </p>
      </section>

      <section>
        <h2>What deletion covers</h2>
        <p>
          Deletion is intended to remove or anonymize account-owned Loops data,
          including tracked subscriptions, import jobs, audit state, sync
          records, and account records, subject to security, fraud prevention,
          legal, and operational retention needs.
        </p>
        <p>
          Apple may retain App Store purchase and subscription records according
          to Apple&apos;s own policies. Loops cannot delete Apple account billing
          records.
        </p>
      </section>

      <section>
        <h2>Import and AI-assisted parsing choices</h2>
        <p>
          Import parsing only happens when a user submits text for review.
          Optional backend parsing assistance may use OpenAI through Supabase
          Edge Functions. Users can reject suggestions and avoid using import
          parsing by manually adding subscriptions instead.
        </p>
      </section>

      <ContactBlock />
    </LegalPage>
  );
}
