import { CoverageTable } from "@/components/coverage-table";
import { SectionBlock } from "@/components/section-block";
import {
  citations,
  clinicalSections,
  hero,
  introSections,
  monitoringSections,
  regimenSections
} from "@/data/prepGuide";

const sectionGroups = [
  ...introSections,
  ...regimenSections,
  ...monitoringSections,
  ...clinicalSections
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <section className="relative isolate overflow-hidden px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="hero-orb" />
        <div className="mx-auto max-w-reading">
          <div className="rounded-[2.6rem] border border-white/45 bg-white/20 px-6 pb-7 pt-12 shadow-bloom backdrop-blur-[2px] sm:px-9 sm:pb-10 sm:pt-16">
            <h1 className="max-w-4xl text-[2.7rem] font-bold leading-[0.95] tracking-[-0.05em] text-rosewood sm:text-[4rem] lg:text-[4.5rem]">
              {hero.title}
            </h1>
            <p className="mt-4 text-lg text-rosewood/90 sm:text-[1.3rem]">
              {hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="relative px-5 pb-20 sm:px-8 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute left-[-7rem] top-[18rem] h-44 w-44 rounded-full bg-blush/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-[-6rem] top-[46rem] h-52 w-52 rounded-full bg-[#f4c0ca]/45 blur-3xl"
        />

        <div className="mx-auto max-w-reading space-y-6 sm:space-y-7">
          {sectionGroups.map((section, index) => (
            <div key={section.id} className="space-y-6">
              <SectionBlock section={section} />
              {index < sectionGroups.length - 1 ? (
                <div className="section-divider" />
              ) : null}
            </div>
          ))}

          <section className="space-y-6 rounded-[2rem] border border-white/70 bg-white/82 px-6 py-7 shadow-bloom backdrop-blur-sm sm:px-8 sm:py-9">
            <h2 className="text-[1.7rem] font-bold leading-tight tracking-[-0.03em] text-rosewood sm:text-[2rem]">
              Citations
            </h2>
            <ol className="space-y-3 text-[1.02rem] leading-8 text-ink/95">
              {citations.map((citation) => (
                <li key={citation.index}>
                  <span className="font-semibold text-rosewood">[{citation.index}]</span>{" "}
                  <a
                    href={citation.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline decoration-rosewood/35 transition-colors duration-200 hover:text-rosewood hover:decoration-rosewood"
                  >
                    {citation.text}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-6 pt-4">
            <div className="space-y-3">
              <h2 className="text-[1.9rem] font-bold leading-tight tracking-[-0.03em] text-rosewood sm:text-[2.2rem]">
                Provincial and Territorial Coverage Overview
              </h2>
              <p className="max-w-3xl text-[1.02rem] leading-8 text-ink/90">
                Coverage varies by jurisdiction and private plan. This table carries over the
                PDF overview into accessible HTML so the information stays readable on the web
                while preserving the original layout and emphasis.
              </p>
            </div>
            <CoverageTable />
          </section>
        </div>
      </div>
    </main>
  );
}
