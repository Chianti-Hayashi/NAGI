import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { journalArticles } from "@/lib/nagi-data";

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <PageHero
        en="JOURNAL — TOOLS & MARGINS"
        title="道具と余白。"
        description="少なく持ち、深く過ごす。道具の選び方、火との付き合い方、ひとりの時間を整えるための読み物。"
        image="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="px-6 py-16 md:px-10 lg:px-16">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {journalArticles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.08}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#E0E4DF]">
                  <img src={article.image} alt="" className="size-full object-cover grayscale-[15%] transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="font-display mt-5 text-[10px] tracking-[0.25em] text-[#4A5D4E]">{article.category} — {article.date}</p>
                <h2 className="font-serif-jp mt-3 text-2xl tracking-[0.1em] transition-colors group-hover:text-[#4A5D4E]">{article.title}</h2>
                <p className="mt-3 text-xs leading-6 tracking-[0.05em] text-[#1C1F1D]/55">{article.excerpt}</p>
                <p className="mt-4 flex items-center gap-2 font-display text-[10px] tracking-[0.2em] text-[#1C1F1D]/40"><Clock3 className="size-3.5" /> {article.readTime}</p>
                <span className="mt-4 flex items-center gap-2 text-[10px] tracking-[0.14em] text-[#4A5D4E]">続きを読む <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

