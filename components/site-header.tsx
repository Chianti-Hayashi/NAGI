"use client";

import Link from "next/link";
import { Bookmark, Ellipsis, Mail, Map, ShieldQuestion } from "lucide-react";

import { navLinks } from "@/lib/nagi-data";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-end gap-3" aria-label="NAGI トップへ">
      <span className={cn("font-display text-3xl tracking-[0.34em]", light ? "text-white" : "text-[#1C1F1D]")}>
        NAGI
      </span>
      <span className={cn("font-serif-jp mb-1 text-[10px] tracking-[0.2em]", light ? "text-white/55" : "text-[#1C1F1D]/45")}>
        凪
      </span>
    </Link>
  );
}

export function SiteHeader({ light = false, overlay = false }: { light?: boolean; overlay?: boolean }) {
  return (
    <header
      className={cn(
        "z-40 flex h-24 items-center justify-between border-b px-6 md:px-10 lg:px-16",
        overlay && "absolute inset-x-0 top-0",
        light ? "border-white/15 text-white" : "border-[#1C1F1D]/10 bg-[#F9F8F6]/95 text-[#1C1F1D] backdrop-blur-xl",
      )}
    >
      <Logo light={light} />
      <nav className={cn("hidden items-center gap-9 text-[10px] tracking-[0.18em] md:flex", light ? "text-white/70" : "text-[#1C1F1D]/60")}>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className={cn("transition-colors", light ? "hover:text-white" : "hover:text-[#4A5D4E]")}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <button
            aria-label="メニューを開く"
            className={cn(
              "flex size-10 items-center justify-center rounded-full transition-colors",
              light ? "text-white hover:bg-white/10" : "text-[#1C1F1D]/70 hover:bg-[#4A5D4E]/10",
            )}
          >
            <Ellipsis className="size-6" strokeWidth={1.4} />
          </button>
        </SheetTrigger>
        <SheetContent className="max-w-lg">
          <SheetHeader>
            <p className="font-display text-xs tracking-[0.28em] text-[#4A5D4E]">NAGI NAVIGATION</p>
            <SheetTitle>静けさへ向かう。</SheetTitle>
            <SheetDescription>場所、道具、過ごし方。必要な情報へ静かに辿り着くための案内です。</SheetDescription>
          </SheetHeader>
          <nav className="mt-10">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-end justify-between border-b border-[#1C1F1D]/10 py-5"
              >
                <span className="font-serif-jp text-xl tracking-[0.12em] transition-colors group-hover:text-[#4A5D4E]">
                  {link.label}
                </span>
                <span className="font-display text-[10px] tracking-[0.24em] text-[#1C1F1D]/40">
                  0{index + 1} / {link.en}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto grid gap-2 border-t border-[#1C1F1D]/10 pt-5">
            <MenuSubLink href="/favorites" icon={Bookmark} label="保存した場所" />
            <MenuSubLink href="/faq" icon={ShieldQuestion} label="よくある質問" />
            <MenuSubLink href="/contact" icon={Mail} label="お問い合わせ" />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

function MenuSubLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Map;
  label: string;
}) {
  return (
    <Link href={href} className="flex items-center gap-3 px-2 py-2 text-xs tracking-[0.12em] text-[#1C1F1D]/60 transition-colors hover:text-[#4A5D4E]">
      <Icon className="size-4" strokeWidth={1.3} />
      {label}
    </Link>
  );
}

