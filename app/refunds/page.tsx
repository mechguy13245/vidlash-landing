import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { BRAND, COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  title: `Refund & Cancellation Policy · ${BRAND}`,
  description: `How to cancel a ${BRAND} plan and when you can get a refund.`,
};

export default function Refunds() {
  return (
    <LegalPage
      path="/refunds"
      title="Refund & Cancellation Policy"
      intro={
        <p>
          This policy is part of our <Link href="/terms">Terms of Service</Link>. It does not affect any rights you
          have under the consumer laws where you live.
        </p>
      }
    >
      <h2>1. Cancel any time</h2>
      <p>
        Cancel from your account settings or by emailing <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Your
        plan stays active until the end of the period you have paid for and then stops renewing. You will not be
        charged again.
      </p>

      <h2>2. 7-day refund on your first payment</h2>
      <p>
        If {BRAND} is not for you, ask within 7 days of your first payment for a plan and we will refund it in full,
        as long as you have made no more than 3 videos. This applies once per customer, to monthly and yearly plans.
      </p>

      <h2>3. Renewals</h2>
      <ul>
        <li>Monthly renewals are not refundable. Cancel before the renewal date to avoid the next charge.</li>
        <li>
          Yearly renewals can be refunded in full if you ask within 7 days of the renewal and have not made a video
          since it.
        </li>
        <li>We do not refund part-used periods or unused video allowance.</li>
      </ul>

      <h2>4. When we always refund</h2>
      <ul>
        <li>If you were charged twice or charged after cancelling.</li>
        <li>If the Service was unavailable for a long stretch of a period you paid for, we refund or credit that time.</li>
        <li>If we close your account without cause, we refund the unused part of your prepaid period.</li>
      </ul>

      <h2>5. Upgrades and downgrades</h2>
      <p>
        Upgrades apply straight away and you pay the difference for the rest of the period. Downgrades apply from your
        next renewal.
      </p>

      <h2>6. How to ask</h2>
      <p>
        Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> from your account email with the date of the
        charge. We reply within 2 business days. Approved refunds go back to the original payment method, normally
        within 5 to 10 business days depending on your provider.
      </p>
    </LegalPage>
  );
}
