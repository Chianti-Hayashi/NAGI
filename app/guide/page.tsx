import Link from "next/link";
import { ArrowRight, Backpack, CloudSun, Flame, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";

const steps = [
  { icon: CloudSun, title: "場所と天候を確かめる", text: "アクセス、最低気温、風、降水確率を前日と出発前に確認します。圏外になる場所では地図を保存してください。" },
  { icon: Backpack, title: "道具を少なく整える", text: "テント、寝具、灯り、火器、水、食料、防寒、救急用品。初回はレンタルのある野営地も選べます。" },
  { icon: Flame, title: "火のルールを守る", text: "直火可否は野営地ごとに異なります。消火用の水を用意し、灰や燃え残りまで責任を持って片付けます。" },
  { icon: ShieldCheck, title: "帰宅予定を共有する", text: "滞在場所と帰宅予定時刻を家族や友人に伝えてから出発します。無理をしないことが最優先です。" },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <PageHero en="FIRST SOLO CAMP" title="最初の静かな夜へ。" description="ひとりで過ごす時間を安全に楽しむために。出発前に確認しておきたい、最低限の準備。" image="https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1800&q=88" />
      <section className="px-6 py-16 md:px-10 lg:px-16">
        <div className="grid gap-px bg-[#1C1F1D]/10 md:grid-cols-2">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return <Reveal key={step.title} delay={index * 0.07} className="bg-[#F9F8F6] p-7 md:p-10"><p className="font-display text-[10px] tracking-[0.24em] text-[#4A5D4E]">STEP 0{index + 1}</p><Icon className="mt-8 size-6 text-[#4A5D4E]" strokeWidth={1.2} /><h2 className="font-serif-jp mt-5 text-2xl tracking-[0.1em]">{step.title}</h2><p className="mt-4 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/55">{step.text}</p></Reveal>;
          })}
        </div>
        <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-5 border border-[#4A5D4E]/25 bg-[#4A5D4E]/[0.04] p-7">
          <div><p className="font-serif-jp text-xl tracking-[0.1em]">不明点は、出発前に解消してください。</p><p className="mt-2 text-xs tracking-[0.06em] text-[#1C1F1D]/55">設備や予約に関する質問は、お問い合わせから確認できます。</p></div>
          <div className="flex gap-3"><Link href="/faq" className="flex h-11 items-center border border-[#1C1F1D]/15 px-4 text-[10px] tracking-[0.14em]">よくある質問</Link><Link href="/places" className="flex h-11 items-center gap-2 bg-[#4A5D4E] px-4 text-[10px] tracking-[0.14em] text-white">場所を探す <ArrowRight className="size-4" /></Link></div>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}

