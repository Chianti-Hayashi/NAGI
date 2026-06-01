import { PlacesExplorer } from "@/components/places-explorer";
import { SiteHeader } from "@/components/site-header";

export default async function PlacesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <SiteHeader />
      <PlacesExplorer initialQuery={params.q ?? ""} />
    </main>
  );
}

