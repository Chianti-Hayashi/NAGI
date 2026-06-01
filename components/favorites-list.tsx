"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Search } from "lucide-react";

import { CampCard } from "@/components/camp-card";
import { getFavoriteIds } from "@/components/camp-actions";
import { camps } from "@/lib/nagi-data";

export function FavoritesList() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const update = () => setIds(getFavoriteIds());
    update();
    window.addEventListener("nagi-favorites", update);
    return () => window.removeEventListener("nagi-favorites", update);
  }, []);

  const favorites = camps.filter((camp) => ids.includes(camp.id));

  if (favorites.length === 0) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center border border-[#1C1F1D]/10 bg-white px-6 text-center">
        <Bookmark className="size-8 text-[#4A5D4E]/60" strokeWidth={1.2} />
        <h2 className="font-serif-jp mt-5 text-2xl tracking-[0.1em]">保存した場所はありません。</h2>
        <p className="mt-3 text-xs leading-6 tracking-[0.06em] text-[#1C1F1D]/50">気になる野営地を見つけたら、カードの三点リーダーまたは詳細ページから保存できます。</p>
        <Link href="/places" className="mt-6 flex h-11 items-center gap-2 bg-[#4A5D4E] px-5 text-[11px] tracking-[0.14em] text-white"><Search className="size-4" /> 場所を探す</Link>
      </div>
    );
  }

  return <div>{favorites.map((camp) => <CampCard key={camp.id} camp={camp} />)}</div>;
}

