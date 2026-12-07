import { Section } from "@/components/layout/Section";
import { education } from "@/data/education";
import { site } from "@/data/site";

export function Education() {
  return (
    <Section id="education" title={site.sections.education}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <div>
          <h3 className="text-[17px] leading-snug">{education.school}</h3>
          <p className="mt-1 text-[17px] leading-[1.7] text-muted">{education.degree}</p>
        </div>
        <p className="shrink-0 font-mono text-[13px] text-muted">{education.period}</p>
      </div>
    </Section>
  );
}
