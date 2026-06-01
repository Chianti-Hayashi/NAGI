import Link from "next/link";

import { Logo } from "@/components/site-header";
import { navLinks } from "@/lib/nagi-data";

export function SiteFooter() {
  return (
    <footer className="bg-[#1C1F1D] px-6 py-12 text-white md:px-10 lg:px-16">
      <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-sm text-xs leading-7 tracking-[0.08em] text-white/50">
            都会のノイズから離れ、本当に必要な道具と静かな時間だけを持っていく。ソロキャンパーのための野営地案内。
          </p>
        </div>
        <div className="space-y-3 text-xs tracking-[0.12em] text-white/60">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="block transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="space-y-3 text-xs tracking-[0.12em] text-white/60">
          <Link href="/favorites" className="block transition-colors hover:text-white">保存した場所</Link>
          <Link href="/faq" className="block transition-colors hover:text-white">よくある質問</Link>
          <Link href="/contact" className="block transition-colors hover:text-white">お問い合わせ</Link>
          <Link href="/privacy" className="block transition-colors hover:text-white">プライバシーポリシー</Link>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-3 pt-6 font-display text-[10px] tracking-[0.2em] text-white/35">
        <span>© 2026 NAGI FIELD NOTES</span>
        <span>SLOW & MINIMALIST</span>
      </div>
    </footer>
  );
}

