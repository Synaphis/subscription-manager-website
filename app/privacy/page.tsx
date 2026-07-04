import type { Metadata } from "next";
import { ContactBlock, LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Loops collects, uses, stores, and protects account, subscription, import, purchase, and support data.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains what Loops collects, why it is used, and how users can ask for access, correction, or deletion."
    >
      <section>
        <h2>Overview</h2>
        <p>
          Loops is a native iOS subscription manager operated by{" "}
          {siteConfig.legalEntityName}. Loops helps users manually track
          subscriptions, trials, recurring bills, upcoming charges, reminders,
          imports, audit findings, and cancellation checklists.
        </p>
        <p>
          Loops is not a bank-linking app, does not scan Gmail, does not
          automatically cancel services, and does not provide financial advice.
        </p>
      </section>

      <section>
        <h2>Information Loops collects</h2>
        <ul>
          <li>
            Account information, such as email address, authentication
            identifiers, Sign in with Apple identifiers, and session metadata.
          </li>
          <li>
            Subscription information that users add or approve, such as service
            names, prices, currencies, renewal dates, billing cycles, categories,
            trial status, notes, and soft-delete state.
          </li>
          <li>
            Import text that users intentionally paste from receipts,
            statements, or subscription-related messages for parsing.
          </li>
          <li>
            Audit and reminder information, such as trial warnings, upcoming
            annual renewals, duplicate-category suggestions, dismissed findings,
            and resolved findings.
          </li>
          <li>
            Purchase and entitlement information needed to verify Loops Pro
            status through StoreKit and Apple transaction data.
          </li>
          <li>
            Support messages and related contact details when users contact
            Loops for help.
          </li>
        </ul>
      </section>

      <section>
        <h2>How information is used</h2>
        <ul>
          <li>Provide, sync, and secure the Loops account and app experience.</li>
          <li>Show subscription lists, calendars, totals, reminders, and audits.</li>
          <li>
            Parse user-submitted import text and return reviewable suggestions.
          </li>
          <li>Verify purchases, restore purchases, and enforce Pro entitlements.</li>
          <li>Respond to support, privacy, billing, and account deletion requests.</li>
          <li>Prevent abuse, enforce rate limits, and protect backend systems.</li>
        </ul>
      </section>

      <section>
        <h2>Service providers</h2>
        <p>
          Loops uses Supabase for backend storage, authentication, database
          access controls, and Edge Functions. Supabase is the backend source of
          truth while SwiftData acts as the local iOS cache/offline store.
        </p>
        <p>
          Loops uses Apple StoreKit and App Store services for purchases,
          subscriptions, restore purchases, refunds, and cancellation controls.
        </p>
        <p>
          Optional import parsing assistance may use OpenAI only from backend
          Edge Functions. The OpenAI API key is never embedded in the iOS app.
          Users must review and accept import suggestions before anything is
          added to their subscription list.
        </p>
      </section>

      <section>
        <h2>No ads, tracking, or sale of data</h2>
        <p>
          Loops does not sell personal data. Loops does not use advertising
          networks, tracking pixels, marketing analytics, or cross-app tracking
          for launch.
        </p>
      </section>

      <section>
        <h2>Retention and deletion</h2>
        <p>
          Loops keeps account and subscription data while an account is active
          or as needed to provide the app, comply with legal obligations, prevent
          abuse, resolve disputes, or maintain security. Users can request
          deletion from the app or by contacting support.
        </p>
        <p>
          Account deletion is handled by an authenticated backend function.
          Some purchase history may remain available through Apple according to
          Apple&apos;s own records and policies.
        </p>
      </section>

      <section>
        <h2>User choices</h2>
        <ul>
          <li>Users decide what subscriptions to add, edit, delete, or import.</li>
          <li>
            Import suggestions are review-only until the user accepts them.
          </li>
          <li>
            Notification permissions can be managed in iOS Settings and in the
            Loops settings screen.
          </li>
          <li>
            Users can request access, correction, export, or deletion through
            support.
          </li>
        </ul>
      </section>

      <ContactBlock />
    </LegalPage>
  );
}
