import { Section } from "@/components/layout/Section";
import { Chip } from "@/components/ui/Chip";
import { Marquee } from "@/components/ui/Marquee";
import { site } from "@/data/site";
import { marqueeItems, skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills" title={site.sections.skills}>
      <div className="flex flex-col gap-8">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-3 font-mono text-[13px] text-muted">{group.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="-mx-5 mt-10 md:-mx-8">
        <Marquee items={marqueeItems} />
      </div>
    </Section>
  );
}
