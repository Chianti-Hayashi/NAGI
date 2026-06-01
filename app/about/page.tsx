import { Compass, Moon, Trees } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";

const values = [
  { icon: Moon, en: "01 / STILLNESS", title: "静寂を測る。", text: "交通音、区画間の距離、夜間照明、利用組数。設備表には現れない静けさを、現地で確かめます。" },
  { icon: Trees, en: "02 / IMMERSION", title: "自然との距離を見る。", text: "森、湖、沢、稜線。サイトに立った時に自然がどれだけ近く感じられるかを大切にしています。" },
  { icon: Compass, en: "03 / MARGIN", title: "余白を残す。", text: "便利さを足しすぎず、ひとりで整える時間を残す。必要十分な野営地を選びます。" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <PageHero en="ABOUT NAGI" title="静けさには、理由がある。" description="NAGIは、ソロキャンパーが自分の時間を取り戻すための野営地案内です。" image="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=88" />
      <section className="px-6 py-20 md:px-10 lg:px-16">
        <Reveal>
          <SectionHeading en="OUR POINT OF VIEW" title="多さではなく、深さで選ぶ。" description="情報が増えるほど、選ぶことは難しくなります。NAGIは候補を増やすためではなく、本当に静かな場所へ迷わず辿り着くためにつくりました。" />
        </Reveal>
        <div className="mt-12 grid gap-px bg-[#1C1F1D]/10 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return <Reveal key={value.en} delay={index * 0.08} className="bg-[#F9F8F6] p-7 md:p-9"><Icon className="size-6 text-[#4A5D4E]" strokeWidth={1.2} /><p className="font-display mt-10 text-[10px] tracking-[0.24em] text-[#4A5D4E]">{value.en}</p><h2 className="font-serif-jp mt-3 text-2xl tracking-[0.1em]">{value.title}</h2><p className="mt-5 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/55">{value.text}</p></Reveal>;
          })}
        </div>
      </section>
      <section className="grid bg-[#E8EBE7] lg:grid-cols-2">
        <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=88" alt="" className="min-h-[420px] size-full object-cover" />
        <Reveal className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
          <p className="font-display text-[10px] tracking-[0.28em] text-[#4A5D4E]">EDITORIAL POLICY</p>
          <h2 className="font-serif-jp mt-4 text-3xl leading-relaxed tracking-[0.12em]">現地の時間を、<br />言葉にする。</h2>
          <p className="mt-5 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/60">掲載候補は、利用組数、音環境、自然環境、運営方針を確認しています。掲載情報は定期的に見直し、過ごし方に影響する変更があれば更新します。</p>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}

