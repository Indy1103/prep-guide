import { type SectionContent } from "@/data/prepGuide";

type SectionBlockProps = {
  section: SectionContent;
};

export function SectionBlock({ section }: SectionBlockProps) {
  return (
    <section
      aria-labelledby={section.id}
      className="relative space-y-5 rounded-[2rem] border border-white/70 bg-white/80 px-6 py-7 shadow-bloom backdrop-blur-sm sm:px-8 sm:py-9"
    >
      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-rosewood/15 to-transparent" />
      <h2
        id={section.id}
        className="text-[1.7rem] font-bold leading-tight tracking-[-0.03em] text-rosewood sm:text-[2rem]"
      >
        {section.title}
      </h2>

      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="text-[1.03rem] leading-8 text-ink/95">
          {paragraph}
        </p>
      ))}

      {section.bullets ? (
        <ul className="space-y-3.5 pl-5 text-[1.03rem] leading-8 text-ink/95 marker:text-rosewood">
          {section.bullets.map((item) => (
            <li key={item.label}>
              <span className="font-semibold text-rosewood">{item.label}:</span>{" "}
              {item.body}
            </li>
          ))}
        </ul>
      ) : null}

      {section.note ? (
        <p className="rounded-[1.4rem] bg-mist px-5 py-4 text-[0.99rem] leading-7 text-ink/90 ring-1 ring-rosewood/10">
          {section.note}
        </p>
      ) : null}
    </section>
  );
}
