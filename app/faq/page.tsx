import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";

const faqs = [
  ["NAGIから直接予約できますか？", "現在は、各野営地への空き状況確認と予約問い合わせを受け付けています。予約確定前に、料金、キャンセル規定、現地ルールをご案内します。"],
  ["掲載されている静寂度とは何ですか？", "交通音、区画間の距離、利用組数、照明、周囲の環境をもとにしたNAGI独自の目安です。天候や当日の状況により体験は変化します。"],
  ["初心者でも利用できますか？", "利用できます。場所一覧で「初心者向け」を検索してください。初回はレンタル設備や管理者のサポートがある場所をおすすめします。"],
  ["直火はどこでも可能ですか？", "直火可と明記した場所でも、指定スペースや天候による制限があります。現地ルールを必ず確認し、消火と灰の処理を徹底してください。"],
  ["電波オフの場所で注意することは？", "出発前に地図を保存し、滞在場所と帰宅予定を家族や友人へ共有してください。緊急時の連絡手段も事前に運営者へ確認してください。"],
];

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <PageHero en="FREQUENTLY ASKED QUESTIONS" title="よくある質問。" description="予約、設備、野営地での過ごし方について。お問い合わせ前にご確認ください。" image="https://images.unsplash.com/photo-1517825738774-7de9363ef735?auto=format&fit=crop&w=1800&q=88" />
      <section className="mx-auto max-w-4xl px-6 py-16 md:px-10">
        {faqs.map(([question, answer], index) => <details key={question} className="group border-b border-[#1C1F1D]/10 py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif-jp text-lg tracking-[0.08em]"><span><span className="font-display mr-4 text-sm text-[#4A5D4E]">0{index + 1}</span>{question}</span><span className="text-xl font-light text-[#4A5D4E] transition-transform group-open:rotate-45">+</span></summary><p className="pl-9 pt-4 text-xs leading-7 tracking-[0.06em] text-[#1C1F1D]/60">{answer}</p></details>)}
      </section>
      <SiteFooter />
    </main>
  );
}

