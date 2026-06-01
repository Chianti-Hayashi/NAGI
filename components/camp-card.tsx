"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Tent } from "lucide-react";

import { CampActions } from "@/components/camp-actions";
import { Indicator } from "@/components/indicator";
import { Camp, formatPrice } from "@/lib/nagi-data";

export function CampCard({ camp, onHover }: { camp: Camp; onHover?: (id: string | null) => void }) {
  return (
    <motion.article
      onMouseEnter={() => onHover?.(camp.id)}
      onMouseLeave={() => onHover?.(null)}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="group relative border-b border-[#1C1F1D]/10 py-5 first:pt-1"
    >
      <Link href={`/places/${camp.id}`} className="grid grid-cols-[128px_1fr] gap-4 sm:grid-cols-[164px_1fr] sm:gap-5">
        <div className="relative min-h-48 overflow-hidden bg-[#e1e4de]">
          <img src={camp.image} alt={`${camp.name}の景色`} className="absolute inset-0 size-full object-cover grayscale-[20%] transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1F1D]/25 to-transparent" />
          <div className="absolute left-3 top-3 flex size-7 items-center justify-center rounded-full border border-white/35 bg-[#1C1F1D]/15 text-white backdrop-blur-md">
            <Tent className="size-3.5" strokeWidth={1.5} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col py-1">
          <p className="font-display text-[10px] tracking-[0.24em] text-[#4A5D4E]">{camp.en}</p>
          <div className="mt-2 flex items-start justify-between gap-2 pr-7">
            <div>
              <h3 className="font-serif-jp text-lg tracking-[0.1em] text-[#1C1F1D] sm:text-xl">{camp.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-[10px] tracking-[0.08em] text-[#1C1F1D]/50">
                <MapPin className="size-3" strokeWidth={1.5} />
                {camp.location}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] leading-5 text-[#1C1F1D]/55">{camp.note}</p>
          <div className="mt-auto hidden grid-cols-2 gap-5 pt-4 sm:grid">
            <Indicator label="静寂度" value={camp.silence} />
            <Indicator label="自然への没入度" value={camp.immersion} />
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {camp.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="border border-[#4A5D4E]/20 bg-[#4A5D4E]/[0.04] px-2 py-1 text-[9px] tracking-[0.1em] text-[#4A5D4E]">{tag}</span>
              ))}
            </div>
            <p className="text-[10px] tracking-[0.08em] text-[#1C1F1D]/45">
              <span className="font-display mr-1 text-xl tracking-normal text-[#1C1F1D]">{formatPrice(camp.price)}</span>
              / night
            </p>
          </div>
        </div>
      </Link>
      <div className="absolute right-0 top-6">
        <CampActions id={camp.id} name={camp.name} />
      </div>
    </motion.article>
  );
}

