"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Ellipsis, ExternalLink, Link2 } from "lucide-react";

import { cn } from "@/lib/utils";

const STORAGE_KEY = "nagi-favorite-camps";

export function getFavoriteIds() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function toggleFavorite(id: string) {
  const current = getFavoriteIds();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("nagi-favorites"));
  return next.includes(id);
}

export function useFavorite(id: string) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const update = () => setFavorite(getFavoriteIds().includes(id));
    update();
    window.addEventListener("nagi-favorites", update);
    return () => window.removeEventListener("nagi-favorites", update);
  }, [id]);

  return { favorite, toggle: () => setFavorite(toggleFavorite(id)) };
}

export function CampActions({ id, name, inverse = false }: { id: string; name: string; inverse?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { favorite, toggle } = useFavorite(id);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const share = async () => {
    const url = `${window.location.origin}/places/${id}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div ref={wrapper} className="relative z-20">
      <button
        type="button"
        aria-label={`${name}のその他の操作`}
        aria-expanded={open}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen((current) => !current);
        }}
        className={cn(
          "flex size-8 items-center justify-center rounded-full transition-colors",
          inverse ? "text-white/80 hover:bg-white/15" : "text-[#1C1F1D]/45 hover:bg-[#4A5D4E]/10 hover:text-[#4A5D4E]",
        )}
      >
        <Ellipsis className="size-5" strokeWidth={1.5} />
      </button>
      {open && (
        <div className="absolute right-0 top-10 w-44 border border-[#1C1F1D]/10 bg-[#F9F8F6] p-1.5 text-[#1C1F1D] shadow-xl">
          <button type="button" onClick={toggle} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[10px] tracking-[0.1em] hover:bg-[#4A5D4E]/10">
            <Bookmark className={cn("size-3.5", favorite && "fill-[#4A5D4E] text-[#4A5D4E]")} strokeWidth={1.4} />
            {favorite ? "保存を解除" : "場所を保存"}
          </button>
          <button type="button" onClick={share} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[10px] tracking-[0.1em] hover:bg-[#4A5D4E]/10">
            {copied ? <Check className="size-3.5 text-[#4A5D4E]" /> : <Link2 className="size-3.5" strokeWidth={1.4} />}
            {copied ? "リンクをコピー済み" : "リンクをコピー"}
          </button>
          <Link href={`/places/${id}`} className="flex items-center gap-2 px-3 py-2.5 text-[10px] tracking-[0.1em] hover:bg-[#4A5D4E]/10">
            <ExternalLink className="size-3.5" strokeWidth={1.4} />
            詳細を見る
          </Link>
        </div>
      )}
    </div>
  );
}

export function FavoriteButton({ id }: { id: string }) {
  const { favorite, toggle } = useFavorite(id);
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "flex h-12 items-center gap-2 border px-5 text-[11px] tracking-[0.14em] transition-colors",
        favorite ? "border-[#4A5D4E] bg-[#4A5D4E] text-white" : "border-[#1C1F1D]/15 bg-white text-[#1C1F1D] hover:border-[#4A5D4E]",
      )}
    >
      <Bookmark className={cn("size-4", favorite && "fill-white")} strokeWidth={1.4} />
      {favorite ? "保存済み" : "場所を保存"}
    </button>
  );
}

