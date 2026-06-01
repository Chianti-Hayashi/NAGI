import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ place?: string }> }) {
  const params = await searchParams;
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <PageHero en="CONTACT & BOOKING REQUEST" title="静かな夜について、話す。" description="空き状況、設備、過ごし方について。予約前に確認したいことをお送りください。" image="https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1800&q=88" />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">BEFORE YOU SEND</p>
          <h2 className="font-serif-jp mt-4 text-2xl leading-relaxed tracking-[0.12em]">予約は、場所との相性を<br />確かめてから。</h2>
          <p className="mt-5 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/55">宿泊希望日、人数、車両台数、確認したい設備をご記入ください。野営地ごとの運営者へ確認後、通常2営業日以内にご連絡します。</p>
          <p className="mt-5 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/55">お急ぎの場合や安全に関わる内容は、予約確定時にご案内する現地連絡先をご利用ください。</p>
        </div>
        <ContactForm initialPlace={params.place ?? ""} />
      </section>
      <SiteFooter />
    </main>
  );
}

