import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { journalArticles } from "@/lib/nagi-data";

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export default async function JournalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <SiteHeader />
      <article>
        <header className="mx-auto max-w-4xl px-6 py-14 text-center md:px-10 md:py-20">
          <Link href="/journal" className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] text-[#4A5D4E]"><ArrowLeft className="size-4" /> JOURNAL に戻る</Link>
          <p className="font-display mt-9 text-xs tracking-[0.28em] text-[#4A5D4E]">{article.category} — {article.date}</p>
          <h1 className="font-serif-jp mt-5 text-4xl leading-relaxed tracking-[0.13em] md:text-5xl">{article.title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 tracking-[0.06em] text-[#1C1F1D]/55">{article.excerpt}</p>
          <p className="mt-5 flex items-center justify-center gap-2 font-display text-[10px] tracking-[0.2em] text-[#1C1F1D]/40"><Clock3 className="size-3.5" /> {article.readTime}</p>
        </header>
        <img src={article.image} alt="" className="mx-auto aspect-[16/7] w-full max-w-6xl object-cover" />
        <div className="mx-auto max-w-2xl px-6 py-14 md:py-20">
          {article.body.map((paragraph) => <p key={paragraph} className="mb-7 text-sm leading-9 tracking-[0.06em] text-[#1C1F1D]/70">{paragraph}</p>)}
          <div className="mt-12 border-t border-[#1C1F1D]/10 pt-8">
            <p className="font-serif-jp text-lg tracking-[0.1em]">次の静かな夜のために。</p>
            <Link href="/places" className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#4A5D4E]">野営地を探す</Link>
          </div>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}

