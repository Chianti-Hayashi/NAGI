import { FavoritesList } from "@/components/favorites-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function FavoritesPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-6 py-14 md:px-10 md:py-16">
        <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">SAVED PLACES</p>
        <h1 className="font-serif-jp mt-4 text-3xl tracking-[0.12em]">保存した場所。</h1>
        <p className="mt-4 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/55">次の静かな夜のために、気になる場所を手元に残しておけます。</p>
        <div className="mt-9"><FavoritesList /></div>
      </section>
      <SiteFooter />
    </main>
  );
}

