import type { Role } from "@/data/experience";

export function ExperienceItem({ role }: { role: Role }) {
  return (
    <li className="relative pl-8">
      <span aria-hidden className="absolute top-2 left-0 size-[5px] bg-fg" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div>
          <h3 className="font-serif text-[26px] leading-none">{role.title}</h3>
          <p className="mt-2 font-mono text-[13px] text-muted">{role.company}</p>
        </div>
        <p className="shrink-0 font-mono text-[13px] text-muted sm:pt-1">{role.period}</p>
      </div>
      <ol className="mt-5 flex list-none flex-col gap-3">
        {role.bullets.map((bullet, index) => (
          <li key={bullet} className="grid grid-cols-[1.75rem_1fr] gap-2">
            <span className="pt-1 font-mono text-[13px] text-fg">{index + 1}.</span>
            <p className="text-[17px] leading-[1.7] text-muted">{bullet}</p>
          </li>
        ))}
      </ol>
    </li>
  );
}
