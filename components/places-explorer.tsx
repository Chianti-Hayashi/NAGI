"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { CampCard } from "@/components/camp-card";
import { NagiMap } from "@/components/nagi-map";
import { Button } from "@/components/ui/button";
import { filterOptions, filterTagById, camps } from "@/lib/nagi-data";
import { cn } from "@/lib/utils";

export function PlacesExplorer({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCamp, setActiveCamp] = useState<string | null>(camps[0].id);
  const [filters, setFilters] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return camps.filter((camp) => {
      const matchesQuery = !normalized || [camp.name, camp.en, camp.location, camp.area, camp.note, ...camp.tags].join(" ").toLowerCase().includes(normalized);
      const matchesFilters = filters.every((filter) => camp.tags.includes(filterTagById[filter]));
      return matchesQuery && matchesFilters;
    });
  }, [filters, query]);

  const toggle = (id: string) => setFilters((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <section className="grid lg:h-[calc(100vh-6rem)] lg:min-h-[760px] lg:grid-cols-[58%_42%]">
      <div className="hide-scrollbar overflow-y-auto px-6 py-10 md:px-10 lg:px-14">
        <div className="border-b border-[#1C1F1D]/10 pb-7">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">CURATED PLACES</p>
              <h1 className="font-serif-jp mt-3 text-3xl tracking-[0.12em]">静けさを選ぶ。</h1>
            </div>
            <p className="font-display text-xl text-[#1C1F1D]/40"><span className="text-[#4A5D4E]">{String(filtered.length).padStart(2, "0")}</span> / PLACES</p>
          </div>
          <div className="mt-7 flex items-center gap-3 border-b border-[#1C1F1D]/25 pb-3">
            <Search className="size-4 text-[#4A5D4E]" strokeWidth={1.3} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="キャンプ場を検索" type="search" placeholder="地域、名前、条件から探す" className="min-w-0 flex-1 bg-transparent text-xs tracking-[0.1em] outline-none placeholder:text-[#1C1F1D]/35" />
            {(query || filters.length > 0) && <button aria-label="検索条件をクリア" onClick={() => { setQuery(""); setFilters([]); }}><X className="size-4 text-[#1C1F1D]/45" /></button>}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button key={option.id} onClick={() => toggle(option.id)} className={cn("border px-3 py-2 text-[10px] tracking-[0.1em] transition-colors", filters.includes(option.id) ? "border-[#4A5D4E] bg-[#4A5D4E] text-white" : "border-[#1C1F1D]/10 bg-white text-[#1C1F1D]/60 hover:border-[#4A5D4E]/50")}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        {filtered.length > 0 ? (
          <div className="pt-4">{filtered.map((camp) => <CampCard key={camp.id} camp={camp} onHover={setActiveCamp} />)}</div>
        ) : (
          <div className="flex min-h-80 flex-col items-center justify-center text-center">
            <SlidersHorizontal className="size-7 text-[#4A5D4E]/55" strokeWidth={1.2} />
            <p className="font-serif-jp mt-5 text-xl tracking-[0.12em]">条件に合う場所がありません。</p>
            <p className="mt-3 text-xs tracking-[0.08em] text-[#1C1F1D]/50">条件を少し減らして、もう一度探してください。</p>
            <Button onClick={() => { setQuery(""); setFilters([]); }} variant="outline" className="mt-5">条件をクリア</Button>
          </div>
        )}
      </div>
      <NagiMap camps={filtered.length > 0 ? filtered : camps} activeId={activeCamp} onHover={setActiveCamp} />
    </section>
  );
}

