import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

export function PageHero({
  en,
  title,
  description,
  image,
}: {
  en: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="relative min-h-[490px] overflow-hidden bg-[#26342c] text-white">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,30,25,0.8),rgba(20,30,25,0.35))]" />
      <SiteHeader light overlay />
      <div className="relative z-10 flex min-h-[490px] items-end px-6 pb-16 pt-32 md:px-10 lg:px-16">
        <Reveal>
          <p className="font-display text-xs tracking-[0.34em] text-white/65">{en}</p>
          <h1 className="font-serif-jp mt-5 text-4xl tracking-[0.13em] md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-xs leading-7 tracking-[0.08em] text-white/65">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}

