"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Search, Sparkles, Tent, Trees } from "lucide-react";

import { CampCard } from "@/components/camp-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { camps, journalArticles } from "@/lib/nagi-data";

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(query.trim() ? `/places?q=${encodeURIComponent(query.trim())}` : "/places");
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F9F8F6]">
      <section className="relative min-h-[720px] overflow-hidden bg-[#26342c] text-white lg:h-screen">
        <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=2200&q=90" alt="霧がかった深い森" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,25,20,0.78)_0%,rgba(20,34,27,0.48)_42%,rgba(16,24,20,0.18)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1F1D]/45 via-transparent to-[#1C1F1D]/15" />
        <SiteHeader light overlay />
        <div className="relative z-10 flex h-screen min-h-[720px] flex-col justify-center px-6 pb-14 pt-24 md:px-10 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
            <p className="font-display text-xs tracking-[0.4em] text-white/65">ESCAPE THE NOISE — EMBRACE THE STILLNESS</p>
            <h1 className="font-serif-jp mt-7 text-4xl leading-[1.5] tracking-[0.14em] sm:text-5xl lg:text-[64px]">
              ノイズを捨て、
              <br />
              <span className="text-white/92">静寂をまとう。</span>
            </h1>
            <p className="mt-7 max-w-md text-xs leading-7 tracking-[0.08em] text-white/65">
              誰にも急かされない時間と、本当に必要な道具だけ。
              <br />
              ひとりのための、静かな野営地を探す。
            </p>
          </motion.div>
          <motion.form onSubmit={search} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="mt-12 max-w-3xl">
            <div className="flex items-center gap-3 border-b border-white/45 pb-4">
              <Search className="size-5 text-white/80" strokeWidth={1.3} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="キャンプ場を検索" type="search" placeholder="静けさのある場所を探す" className="min-w-0 flex-1 bg-transparent text-sm tracking-[0.12em] text-white outline-none placeholder:text-white/60" />
              <Button type="submit" variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white">検索する</Button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[9px] tracking-[0.18em] text-white/45">KEYWORDS</span>
              {["直火可", "星空観測", "電波オフ"].map((tag) => (
                <Link key={tag} href={`/places?q=${encodeURIComponent(tag)}`} className="border border-white/20 bg-white/[0.06] px-3 py-1.5 text-[10px] tracking-[0.12em] text-white/70 backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white">
                  #{tag}
                </Link>
              ))}
            </div>
          </motion.form>
        </div>
        <div className="absolute bottom-7 right-7 z-10 hidden items-center gap-4 text-white/60 md:flex">
          <div className="h-px w-16 bg-white/35" />
          <span className="font-display text-[10px] tracking-[0.32em]">SCROLL TO EXPLORE</span>
          <Compass className="size-4" strokeWidth={1.2} />
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 lg:px-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading en="CURATED PLACES" title="静けさを選ぶ。" description="数ではなく、密度で選ぶ。NAGIが実際の環境と過ごし方を確認した、小さな野営地です。" />
          <Link href="/places" className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#4A5D4E]">すべての場所を見る <ArrowRight className="size-4" /></Link>
        </Reveal>
        <div className="mt-10 grid gap-x-8 lg:grid-cols-2">
          {camps.slice(0, 4).map((camp) => <CampCard key={camp.id} camp={camp} />)}
        </div>
      </section>

      <section className="grid bg-[#E8EBE7] lg:grid-cols-2">
        <div className="min-h-[430px] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1400&q=88" alt="森の中のテント" className="size-full object-cover" />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
          <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">THE NAGI STANDARD</p>
          <h2 className="font-serif-jp mt-4 text-3xl leading-relaxed tracking-[0.12em]">足さずに、<br />深く満たされる。</h2>
          <p className="mt-5 max-w-lg text-xs leading-7 tracking-[0.08em] text-[#1C1F1D]/60">設備の多さだけでは測れない静けさ、自然との距離、ひとりで過ごす余白。NAGIは現地の体験を基準に、野営地を選びます。</p>
          <Link href="/about" className="mt-7 flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#4A5D4E]">私たちの基準を見る <ArrowRight className="size-4" /></Link>
        </Reveal>
      </section>

      <section className="px-6 py-20 md:px-10 lg:px-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading en="JOURNAL" title="道具と余白。" description="持ち込みすぎないための道具選びと、自然の中で静かに過ごすためのフィールドノート。" />
          <Link href="/journal" className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#4A5D4E]">すべての記事を読む <ArrowRight className="size-4" /></Link>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {journalArticles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.08}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#E0E4DF]">
                  <img src={article.image} alt="" className="size-full object-cover grayscale-[15%] transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="font-display mt-5 text-[10px] tracking-[0.25em] text-[#4A5D4E]">{article.category} — {article.date}</p>
                <h3 className="font-serif-jp mt-3 text-xl tracking-[0.1em] transition-colors group-hover:text-[#4A5D4E]">{article.title}</h3>
                <p className="mt-3 text-xs leading-6 tracking-[0.05em] text-[#1C1F1D]/55">{article.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#4A5D4E] px-6 py-14 text-white md:px-10 lg:px-16">
        <Reveal className="flex flex-wrap items-center justify-between gap-7">
          <div className="flex items-center gap-5">
            <Sparkles className="size-6 text-white/65" strokeWidth={1.2} />
            <div>
              <p className="font-display text-[10px] tracking-[0.28em] text-white/55">FIRST SOLO CAMP</p>
              <h2 className="font-serif-jp mt-2 text-2xl tracking-[0.12em]">最初の静かな夜へ。</h2>
            </div>
          </div>
          <Link href="/guide" className="flex h-12 items-center gap-2 border border-white/30 px-5 text-[11px] tracking-[0.16em] transition-colors hover:bg-white hover:text-[#4A5D4E]"><Tent className="size-4" /> はじめての方へ</Link>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}

