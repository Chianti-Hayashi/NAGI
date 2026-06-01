export function SectionHeading({
  en,
  title,
  description,
}: {
  en: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="font-display text-[11px] tracking-[0.28em] text-[#4A5D4E]">{en}</p>
      <h2 className="font-serif-jp mt-3 text-3xl tracking-[0.12em]">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-xs leading-7 tracking-[0.08em] text-[#1C1F1D]/55">{description}</p>}
    </div>
  );
}

