// Company details used by the footer and every legal page. VidLash is a
// trading name of Helion Studio LLC (the same details as helion.agency).
// A production build fails while a required field is empty, so placeholder
// legal pages can never go live.

export const BRAND = "VidLash";

export const COMPANY = {
  legalName: "Helion Studio LLC",
  registration: "Wyoming limited liability company, United States",
  address: "30 N Gould St Ste R, Sheridan, WY 82801, United States",
  email: "team@helion.agency",
  phone: "",
  governingLaw: "the laws of the State of Wyoming and applicable United States federal law",
  disputeForum: "the state and federal courts located in Wyoming, United States",
};

export const LEGAL_UPDATED = "8 December 2026";

export const LEGAL_LINKS = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refunds", label: "Refund & Cancellation Policy" },
  { href: "/company", label: "Company details" },
] as const;

const REQUIRED = ["legalName", "registration", "address", "email", "governingLaw", "disputeForum"] as const;

export function assertCompanyComplete() {
  const missing = REQUIRED.filter((k) => !COMPANY[k].trim());
  if (missing.length && process.env.VERCEL_ENV === "production") {
    throw new Error(`lib/legal.ts: company details missing (${missing.join(", ")}).`);
  }
}
