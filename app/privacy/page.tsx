import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-6 py-16 md:px-10">
        <p className="font-display text-xs tracking-[0.28em] text-[#4A5D4E]">PRIVACY POLICY</p>
        <h1 className="font-serif-jp mt-4 text-3xl tracking-[0.12em]">プライバシーポリシー</h1>
        <div className="mt-10 space-y-8 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/65">
          <p>NAGIは、お問い合わせ対応に必要な範囲で氏名、メールアドレス、お問い合わせ内容を取得します。</p>
          <p>取得した情報は、お問い合わせへの回答、予約確認、サービス改善のために利用します。法令に基づく場合を除き、本人の同意なく第三者へ提供しません。</p>
          <p>保存した場所の情報は、お使いのブラウザ内にのみ保存されます。NAGIのサーバーには送信されません。</p>
          <p>本ポリシーに関するお問い合わせは、お問い合わせフォームからご連絡ください。</p>
          <p className="text-[#1C1F1D]/40">制定日: 2026年6月1日</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

