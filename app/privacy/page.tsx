import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { BRAND, COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.vidlash.si/privacy" },
  title: `Privacy Policy · ${BRAND}`,
  description: `How ${BRAND} collects, uses and protects personal data.`,
};

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal data {COMPANY.legalName}, trading as {BRAND} (&ldquo;we&rdquo;),
          collects when you use the {BRAND} website and app, why, and what rights you have. We are a United States
          business. Where they apply to you, we also follow the EU and UK General Data Protection Regulation and US
          state privacy laws such as the California Consumer Privacy Act.
        </p>
      }
    >
      <h2>1. Data we collect</h2>
      <ul>
        <li>
          <strong>Account.</strong> Your name, email address and login details. Passwords are stored by our
          authentication provider in hashed form.
        </li>
        <li>
          <strong>Your content.</strong> Topics you type, scripts, settings and any files you upload, and the videos
          you generate. Some of this may be stored in your browser on your device rather than on our servers.
        </li>
        <li>
          <strong>Billing.</strong> Your plan, payment history and billing details. Dodo Payments handles checkout and subscription billing. We do not receive or store full card numbers.
        </li>
        <li>
          <strong>Usage and device.</strong> Pages and features used, videos made, IP address, browser type and
          error logs, to run and secure the Service.
        </li>
        <li>
          <strong>Cookies.</strong> The app uses essential cookies to keep you signed in. We use PostHog to count visits and follow progress through checkout. A first-party cookie
          keeps a random browser ID across the website and studio. We honor Do Not Track and Global Privacy Control.
          You can <a href="?analytics=off">disable analytics</a> for this browser.
        </li>
      </ul>

      <h2>2. Why we use it</h2>
      <ul>
        <li>To provide the Service and generate your videos (performance of a contract).</li>
        <li>To bill you and keep financial records (contract and legal obligations).</li>
        <li>To keep the Service secure, prevent abuse and enforce our terms (legitimate interests).</li>
        <li>To send service emails, such as receipts and changes to these policies.</li>
        <li>To send product news, only if you agree. You can unsubscribe at any time.</li>
      </ul>

      <h2>3. Who we share it with</h2>
      <p>We do not sell or rent your personal data, and we do not share it for cross-context advertising. We share it only with:</p>
      <ul>
        <li>hosting, database, authentication and email providers that run the Service for us;</li>
        <li>
          AI model, voice and image providers that generate scripts, voices and pictures for your videos, which
          process your content only to provide that output;
        </li>
        <li>our payment provider, to take payments;</li>
        <li>professional advisers, and authorities or courts where the law requires it.</li>
      </ul>

      <h2>4. International transfers</h2>
      <p>
        Our providers may process data in the United States and other countries. Where the law requires it, we use
        safeguards such as standard contractual clauses.
      </p>

      <h2>5. How long we keep it</h2>
      <ul>
        <li>Account data and saved videos: while your account is open, then deleted within 30 days of closing it.</li>
        <li>Billing records: as long as tax and accounting laws require, normally up to seven years.</li>
        <li>Security logs: up to 90 days.</li>
      </ul>

      <h2>6. Security</h2>
      <p>
        We use encryption in transit, access controls and reputable infrastructure providers. No system is perfectly
        secure, so please use a strong, unique password.
      </p>

      <h2>7. Your rights</h2>
      <p>
        Depending on where you live, you can ask to access, correct, delete or export your data, object to or restrict
        how we use it, and withdraw consent. California residents can also ask what we collect and disclose and will
        not be treated differently for using these rights. Email{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>; we reply within 30 days and may need to confirm your
        identity. You may also complain to your local data protection authority.
      </p>

      <h2>8. Children</h2>
      <p>
        {BRAND} is not for children. Accounts are for people aged 18 or over, and we do not knowingly collect data
        from children under 13. If you think a child has given us data, contact us and we will delete it.
      </p>

      <h2>9. Changes and contact</h2>
      <p>
        We will post changes on this page with a new date, and email you about material changes. Questions go to{" "}
        {COMPANY.legalName}, {COMPANY.address}, <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>
    </LegalPage>
  );
}
