import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/legal-page";
import { BRAND, COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.vidlash.si/company" },
  title: `Company details · ${BRAND}`,
  description: `The company behind ${BRAND}, and how to contact it.`,
};

export default function Company() {
  const rows: [string, ReactNode][] = [
    ["Legal name", COMPANY.legalName],
    ["Trading name", BRAND],
    ["Entity", COMPANY.registration],
    ["Registered address", COMPANY.address],
    ["Email", <a key="e" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>],
    ["What we sell", "Subscriptions to an AI explainer-video app"],
    ["Prices", <Link key="p" href="/#pricing">Planned monthly subscriptions in US dollars; checkout is not available yet</Link>],
  ];
  return (
    <LegalPage
      path="/company"
      title="Company details"
      intro={
        <p>
          {BRAND} is a trading name of {COMPANY.legalName}. This website, the {BRAND} app and all subscriptions are
          provided by this company.
        </p>
      }
    >
      <table className="vl-legal-table">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </LegalPage>
  );
}
