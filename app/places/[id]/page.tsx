import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Car, CircleGauge, Clock3, Flame, MapPin, Tent, Trees } from "lucide-react";

import { FavoriteButton } from "@/components/camp-actions";
import { Indicator } from "@/components/indicator";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { camps, formatPrice } from "@/lib/nagi-data";

export function generateStaticParams() {
  return camps.map((camp) => ({ id: camp.id }));
}

export default async function PlaceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const camp = camps.find((item) => item.id === id);
  if (!camp) notFound();

  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <section className="relative min-h-[640px] overflow-hidden bg-[#26342c] text-white">
        <img src={camp.image} alt={`${camp.name}の景色`} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,30,25,0.78),rgba(20,30,25,0.2))]" />
        <SiteHeader light overlay />
        <div className="relative z-10 flex min-h-[640px] items-end px-6 pb-16 pt-32 md:px-10 lg:px-16">
          <Reveal>
            <Link href="/places" className="mb-8 flex items-center gap-2 text-[10px] tracking-[0.18em] text-white/65 transition-colors hover:text-white"><ArrowLeft className="size-4" /> 場所の一覧に戻る</Link>
            <p className="font-display text-xs tracking-[0.32em] text-white/65">{camp.en}</p>
            <h1 className="font-serif-jp mt-5 text-4xl tracking-[0.14em] md:text-6xl">{camp.name}</h1>
            <p className="mt-4 flex items-center gap-2 text-xs tracking-[0.12em] text-white/70"><MapPin className="size-4" strokeWidth={1.3} /> {camp.location}</p>
          </Reveal>
        </div>
      </section>

      <section className="grid gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1fr_340px] lg:px-16">
        <div>
          <Reveal>
            <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">ABOUT THIS PLACE</p>
            <h2 className="font-serif-jp mt-3 text-3xl leading-relaxed tracking-[0.12em]">{camp.note}</h2>
            <p className="mt-6 max-w-3xl text-sm leading-8 tracking-[0.06em] text-[#1C1F1D]/60">{camp.description}</p>
          </Reveal>
          <Reveal className="mt-12 grid gap-5 border-y border-[#1C1F1D]/10 py-7 sm:grid-cols-2">
            <Indicator label="静寂度" value={camp.silence} />
            <Indicator label="自然への没入度" value={camp.immersion} />
          </Reveal>
          <Reveal className="mt-12">
            <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">FIELD INFORMATION</p>
            <div className="mt-5 grid gap-px bg-[#1C1F1D]/10 sm:grid-cols-2">
              <Info icon={Car} label="アクセス" text={camp.access} />
              <Info icon={Tent} label="区画" text={camp.capacity} />
              <Info icon={Clock3} label="チェックイン" text={camp.checkin} />
              <Info icon={CalendarDays} label="営業期間" text={camp.season} />
            </div>
          </Reveal>
          <Reveal className="mt-12">
            <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">EQUIPMENT & RULES</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {camp.features.map((feature) => <div key={feature} className="flex items-center gap-3 border border-[#1C1F1D]/10 bg-white p-4 text-xs tracking-[0.08em] text-[#1C1F1D]/65"><Trees className="size-4 text-[#4A5D4E]" strokeWidth={1.3} />{feature}</div>)}
            </div>
          </Reveal>
        </div>
        <Reveal className="lg:sticky lg:top-8 lg:self-start">
          <aside className="border border-[#1C1F1D]/10 bg-white p-6 shadow-sm">
            <p className="font-display text-[10px] tracking-[0.24em] text-[#4A5D4E]">BOOKING INFORMATION</p>
            <p className="mt-5 text-xs tracking-[0.08em] text-[#1C1F1D]/50">1泊 / 1区画</p>
            <p className="font-display mt-1 text-4xl">{formatPrice(camp.price)}</p>
            <div className="mt-6 space-y-3 border-t border-[#1C1F1D]/10 pt-5 text-[11px] leading-5 tracking-[0.06em] text-[#1C1F1D]/55">
              <p>予約状況はお問い合わせ後に運営者が確認します。</p>
              <p>キャンセル規定と現地ルールは予約確定前にご案内します。</p>
            </div>
            <Link href={`/contact?place=${camp.id}`} className="mt-6 flex h-12 items-center justify-center gap-2 bg-[#4A5D4E] text-[11px] tracking-[0.16em] text-white transition-colors hover:bg-[#394b3e]">空き状況を問い合わせる <ArrowRight className="size-4" /></Link>
            <div className="mt-3"><FavoriteButton id={camp.id} /></div>
          </aside>
        </Reveal>
      </section>
      <section className="grid grid-cols-1 gap-1 px-1 pb-1 md:grid-cols-3">
        {camp.gallery.map((image, index) => <img key={image} src={image} alt={`${camp.name} ギャラリー ${index + 1}`} className="aspect-[4/3] size-full object-cover" />)}
      </section>
      <SiteFooter />
    </main>
  );
}

function Info({ icon: Icon, label, text }: { icon: typeof CircleGauge; label: string; text: string }) {
  return <div className="bg-[#F9F8F6] p-5"><Icon className="size-4 text-[#4A5D4E]" strokeWidth={1.3} /><p className="mt-4 text-[10px] tracking-[0.16em] text-[#1C1F1D]/45">{label}</p><p className="mt-2 text-xs leading-6 tracking-[0.06em]">{text}</p></div>;
}

