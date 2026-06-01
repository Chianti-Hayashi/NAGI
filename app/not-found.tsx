import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <SiteHeader />
      <section className="flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-sm tracking-[0.36em] text-[#4A5D4E]">404 / LOST IN THE WOODS</p>
        <h1 className="font-serif-jp mt-5 text-3xl tracking-[0.12em]">お探しの場所は見つかりません。</h1>
        <Link href="/" className="mt-7 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#4A5D4E]"><ArrowLeft className="size-4" /> トップに戻る</Link>
      </section>
    </main>
  );
}

