"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Binoculars, MapPin, Navigation, Tent, Wind } from "lucide-react";

import { Camp } from "@/lib/nagi-data";
import { cn } from "@/lib/utils";

export function NagiMap({ camps, activeId, onHover }: { camps: Camp[]; activeId?: string | null; onHover?: (id: string | null) => void }) {
  const active = camps.find((camp) => camp.id === activeId) ?? camps[0];

  return (
    <aside className="relative min-h-[620px] overflow-hidden bg-[#d8ddd8] lg:min-h-0">
      <svg aria-hidden="true" viewBox="0 0 800 900" className="absolute inset-0 size-full opacity-70" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="900" fill="#D8DDD8" />
        <path d="M-40 175 C150 80 260 300 450 165 S700 60 880 205" fill="none" stroke="#B8C1BA" strokeWidth="65" opacity=".48" />
        <path d="M-20 600 C165 510 290 775 470 620 S670 390 880 520" fill="none" stroke="#EEF0ED" strokeWidth="90" opacity=".68" />
        <path d="M94 -40 C60 180 150 330 80 520 S115 780 35 980" fill="none" stroke="#C8D0CA" strokeWidth="14" />
        <path d="M660 -50 C610 190 760 305 675 470 S745 720 625 950" fill="none" stroke="#BEC8C0" strokeWidth="18" />
        <path d="M300 -50 C385 170 225 360 370 535 S420 770 515 950" fill="none" stroke="#F5F5F2" strokeWidth="5" strokeDasharray="5 13" />
        <path d="M-20 370 C190 410 295 315 440 380 S675 450 830 325" fill="none" stroke="#F5F5F2" strokeWidth="5" strokeDasharray="5 13" />
        {Array.from({ length: 7 }).map((_, index) => (
          <path key={index} d={`M${155 + index * 32} ${90 + index * 4} C${70 + index * 30} ${260 + index * 20} ${205 + index * 42} ${420 + index * 12} ${122 + index * 30} ${780 - index * 8}`} fill="none" stroke="#C4CDC6" strokeWidth="1.3" />
        ))}
        <text x="580" y="258" fill="#718077" fontSize="12" letterSpacing="5">NORTH WOODS</text>
        <text x="147" y="700" fill="#7A887F" fontSize="12" letterSpacing="5">QUIET VALLEY</text>
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_47%_48%,transparent_0%,rgba(74,93,78,0.06)_100%)]" />
      <div className="absolute left-7 top-7 flex items-center gap-3 bg-[#F9F8F6]/80 px-4 py-3 shadow-sm backdrop-blur-xl">
        <Navigation className="size-4 text-[#4A5D4E]" strokeWidth={1.4} />
        <div>
          <p className="font-display text-[9px] tracking-[0.22em] text-[#4A5D4E]">NAGI MAP</p>
          <p className="mt-1 text-[10px] tracking-[0.08em] text-[#1C1F1D]/55">関東甲信越 / 静寂度 80+</p>
        </div>
      </div>
      {camps.map((camp) => {
        const isActive = active?.id === camp.id;
        return (
          <Link
            href={`/places/${camp.id}`}
            aria-label={`${camp.name}の詳細を見る`}
            key={camp.id}
            onMouseEnter={() => onHover?.(camp.id)}
            onMouseLeave={() => onHover?.(null)}
            style={camp.pin}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className={cn("absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4A5D4E]/45", isActive && "pin-pulse")} />
            <span className={cn("relative flex size-9 items-center justify-center rounded-full border border-[#F9F8F6]/75 bg-[#4A5D4E] text-white shadow-lg transition-all duration-500", isActive && "scale-125 bg-[#1C1F1D]")}>
              <Tent className="size-4" strokeWidth={1.4} />
            </span>
            <AnimatePresence>
              {isActive && (
                <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} className="absolute left-1/2 top-12 w-max -translate-x-1/2 bg-[#1C1F1D] px-3 py-2 text-[10px] tracking-[0.08em] text-white shadow-xl">
                  {camp.name}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        );
      })}
      {active && (
        <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
          <Link href={`/places/${active.id}`} className="bg-[#1C1F1D]/90 px-5 py-4 text-white shadow-xl backdrop-blur-lg transition-colors hover:bg-[#1C1F1D]">
            <p className="font-display text-[9px] tracking-[0.24em] text-white/50">FOCUSED PLACE</p>
            <p className="font-serif-jp mt-2 text-sm tracking-[0.14em]">{active.name}</p>
            <p className="mt-1 flex items-center gap-1 text-[9px] tracking-[0.08em] text-white/55">
              <MapPin className="size-3" strokeWidth={1.3} />
              {active.location}
            </p>
          </Link>
          <Link href={`/places/${active.id}`} className="flex size-16 flex-col items-center justify-center rounded-full border border-[#4A5D4E]/25 bg-[#F9F8F6]/75 text-[#4A5D4E] shadow-sm backdrop-blur-xl transition-transform hover:scale-105">
            <Binoculars className="size-4" strokeWidth={1.2} />
            <span className="font-display mt-1 text-[8px] tracking-[0.15em]">EXPLORE</span>
          </Link>
        </div>
      )}
      <div className="absolute right-7 top-7 flex flex-col gap-2">
        <button aria-label="地図を拡大" className="flex size-9 items-center justify-center bg-[#F9F8F6]/80 text-xl font-light text-[#4A5D4E] shadow-sm backdrop-blur-xl transition-colors hover:bg-white">+</button>
        <button aria-label="地図を縮小" className="flex size-9 items-center justify-center bg-[#F9F8F6]/80 text-xl font-light text-[#4A5D4E] shadow-sm backdrop-blur-xl transition-colors hover:bg-white">−</button>
      </div>
      <div className="absolute bottom-7 right-28 hidden items-center gap-2 text-[9px] tracking-[0.14em] text-[#4A5D4E]/70 sm:flex">
        <Wind className="size-3.5" strokeWidth={1.2} />
        WIND 1.2 M/S
      </div>
    </aside>
  );
}

