export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">{eyebrow}</p>
      <h2 className={`mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl ${invert ? "text-white" : "text-brand-ink"}`}>{title}</h2>
      {description ? <p className={`mt-4 text-base leading-7 sm:text-lg ${invert ? "text-slate-300" : "text-slate-600"}`}>{description}</p> : null}
    </div>
  );
}
