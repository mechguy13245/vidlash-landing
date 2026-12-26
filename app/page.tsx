import type { Metadata } from "next";
import Landing from "@/components/landing";
import { APP_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/app-url";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.vidlash.si/" },
};

export default function Home() {
  return <Landing createUrl={APP_URL + "/#new"} signupUrl={SIGNUP_URL} loginUrl={LOGIN_URL} />;
}
