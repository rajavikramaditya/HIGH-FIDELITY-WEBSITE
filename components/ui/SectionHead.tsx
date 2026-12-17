export default function SectionHead({
  prefix,
  eyebrow,
  title,
  titleItalic,
  intro,
  size = "md:text-[6.2vw] text-[11.5vw]",
  tone = "light",
  className = "",
}: {
  prefix: string;
  eyebrow: string;
  title: string;
  titleItalic?: string;
  intro?: string;
  size?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const accent = tone === "light" ? "text-olive" : "text-pale";
  const body = tone === "light" ? "text-ink/70" : "text-bone/75";
  return (
    <div className={className}>
      <p className={`${prefix}-fade label mb-5 ${accent} md:mb-7`}>{eyebrow}</p>
      <h2 className={`${size} leading-[1] tracking-[-0.035em]`}>
        <span className="mask-line">
          <span className={`${prefix}-line block`}>{title}</span>
        </span>
        {titleItalic && (
          <span className="mask-line">
            <span className={`${prefix}-line block font-medium italic ${accent}`}>
              {titleItalic}
            </span>
          </span>
        )}
      </h2>
      {intro && (
        <p className={`${prefix}-fade mt-6 max-w-sm text-[0.95rem] leading-relaxed ${body} md:text-[1rem]`}>
          {intro}
        </p>
      )}
    </div>
  );
}
