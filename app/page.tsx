import Landing from "@/components/landing";
export default function Home() {
  return (
    <Landing studioUrl={process.env.NEXT_PUBLIC_STUDIO_URL || "#get-started"} />
  );
}
