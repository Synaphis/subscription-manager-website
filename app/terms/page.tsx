import type { Metadata } from "next";
import { ContactBlock, LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms for using Loops, including subscriptions, trials, acceptable use, and product limitations.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      description="These terms describe how Loops may be used and what users should understand before relying on the app."
    >
      <section>
        <h2>Agreement</h2>
        <p>
          These Terms of Use apply to Loops, a native iOS subscription manager
          operated by {siteConfig.legalEntityName}. By using Loops, you agree to
          these terms and the Privacy Policy.
        </p>
      </section>

      <section>
        <h2>What Loops provides</h2>
        <p>
          Loops helps users track subscriptions, trials, recurring bills,
          upcoming charges, import suggestions, reminders, audit findings, and
          cancellation checklists. Loops is designed to make recurring payments
          easier to review.
        </p>
        <p>
          Loops does not connect to bank accounts, scan email accounts, cancel
          services automatically, guarantee savings, or provide financial,
          legal, tax, or investment advice.
        </p>
      </section>

      <section>
        <h2>User responsibilities</h2>
        <ul>
          <li>Keep subscription details accurate and up to date.</li>
          <li>Review import suggestions before accepting them.</li>
          <li>
            Confirm renewal, cancellation, and billing details directly with the
            service provider when needed.
          </li>
          <li>
            Use Loops only for lawful personal or internal purposes and do not
            abuse import parsing, support, or backend systems.
          </li>
        </ul>
      </section>

      <section>
        <h2>Loops Pro subscriptions</h2>
        <p>
          Loops Pro is offered through Apple&apos;s in-app purchase system. The
          current planned prices are {siteConfig.monthlyPrice} per month or{" "}
          {siteConfig.yearlyPrice} per year, with a {siteConfig.trialLength} free
          trial for eligible users.
        </p>
        <p>
          Payment, renewal, cancellation, refund, family sharing, and billing
          controls are handled by Apple through the user&apos;s App Store account.
          Users can manage or cancel subscriptions in Apple account settings.
        </p>
        <p>
          Restore purchases, account deletion, sign out, privacy, terms, and
          support remain reachable even when the main product is blocked by a
          paywall.
        </p>
      </section>

      <section>
        <h2>Import parsing and audit findings</h2>
        <p>
          Import parsing and audit findings are suggestions. Loops may identify
          possible subscriptions, trial endings, annual renewals, duplicate
          categories, or high-cost items, but the user is responsible for
          reviewing and confirming the information.
        </p>
        <p>
          Loops will not silently add subscriptions from imports or silently
          modify user data based on audit findings.
        </p>
      </section>

      <section>
        <h2>Availability and changes</h2>
        <p>
          Loops may change, suspend, or discontinue features when needed for
          security, maintenance, legal compliance, platform requirements, or
          product improvements. Loops may update these terms by posting a new
          version with a revised last-updated date.
        </p>
      </section>

      <section>
        <h2>Disclaimers</h2>
        <p>
          Loops is provided on an as-is and as-available basis. Renewal dates,
          charges, reminders, imports, and audit findings may be incomplete or
          incorrect if user-entered information is incomplete or if external
          services change their billing terms.
        </p>
      </section>

      <ContactBlock />
    </LegalPage>
  );
}
