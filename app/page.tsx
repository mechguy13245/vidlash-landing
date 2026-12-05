import Landing from "@/components/landing";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/app-url";

export default function Home() {
  return <Landing signupUrl={SIGNUP_URL} loginUrl={LOGIN_URL} />;
}
