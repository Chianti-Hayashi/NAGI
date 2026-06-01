"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";

import { camps } from "@/lib/nagi-data";

export function ContactForm({ initialPlace = "" }: { initialPlace?: string }) {
  const [sent, setSent] = useState(false);
  const [place, setPlace] = useState(initialPlace);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-[430px] flex-col items-center justify-center border border-[#1C1F1D]/10 bg-white p-8 text-center">
        <CheckCircle2 className="size-10 text-[#4A5D4E]" strokeWidth={1.1} />
        <p className="font-display mt-6 text-[10px] tracking-[0.28em] text-[#4A5D4E]">MESSAGE RECEIVED</p>
        <h2 className="font-serif-jp mt-3 text-2xl tracking-[0.12em]">お問い合わせを受け付けました。</h2>
        <p className="mt-4 max-w-sm text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/55">内容を確認のうえ、通常2営業日以内にご連絡します。この画面はフロントエンドのデモ送信完了状態です。</p>
        <Link href="/places" className="mt-7 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#4A5D4E]">場所の一覧に戻る <ArrowRight className="size-4" /></Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-[#1C1F1D]/10 bg-white p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="お名前" name="name" placeholder="凪 太郎" required />
        <Field label="メールアドレス" name="email" placeholder="nagi@example.com" type="email" required />
      </div>
      <label className="mt-5 block">
        <span className="text-[10px] tracking-[0.14em] text-[#1C1F1D]/55">お問い合わせ対象</span>
        <select value={place} onChange={(event) => setPlace(event.target.value)} className="mt-2 h-12 w-full border border-[#1C1F1D]/10 bg-[#F9F8F6] px-3 text-xs tracking-[0.06em] outline-none focus:border-[#4A5D4E]">
          <option value="">一般的なお問い合わせ</option>
          {camps.map((camp) => <option key={camp.id} value={camp.id}>{camp.name} / {camp.location}</option>)}
        </select>
      </label>
      <label className="mt-5 block">
        <span className="text-[10px] tracking-[0.14em] text-[#1C1F1D]/55">お問い合わせ内容</span>
        <textarea name="message" required rows={7} placeholder="宿泊希望日、ご利用人数、ご質問をご記入ください。" className="mt-2 w-full resize-y border border-[#1C1F1D]/10 bg-[#F9F8F6] p-3 text-xs leading-6 tracking-[0.06em] outline-none placeholder:text-[#1C1F1D]/30 focus:border-[#4A5D4E]" />
      </label>
      <label className="mt-5 flex items-start gap-3 text-[10px] leading-5 tracking-[0.06em] text-[#1C1F1D]/55">
        <input required type="checkbox" className="mt-1 accent-[#4A5D4E]" />
        <span><Link href="/privacy" className="text-[#4A5D4E] underline underline-offset-2">プライバシーポリシー</Link>を確認し、入力内容の送信に同意します。</span>
      </label>
      <button type="submit" className="mt-7 flex h-12 w-full items-center justify-center gap-2 bg-[#4A5D4E] text-[11px] tracking-[0.16em] text-white transition-colors hover:bg-[#394b3e]">
        送信内容を確認する
        <Send className="size-4" strokeWidth={1.3} />
      </button>
    </form>
  );
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-[10px] tracking-[0.14em] text-[#1C1F1D]/55">{label}</span>
      <input {...props} className="mt-2 h-12 w-full border border-[#1C1F1D]/10 bg-[#F9F8F6] px-3 text-xs tracking-[0.06em] outline-none placeholder:text-[#1C1F1D]/30 focus:border-[#4A5D4E]" />
    </label>
  );
}

