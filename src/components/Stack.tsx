import { skillGroups } from '../content/profile.ts';
import SectionHeading from './SectionHeading.tsx';

export default function Stack() {
  return (
    <section aria-labelledby="stack-title" className="border-t border-line">
      <div id="stack" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="stack-title"
          eyebrow="Technical stack"
          title="Tools I use, grouped by layer"
          intro="Scan for the tools your team already uses."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {skillGroups.map((g) => (
            <article
              key={g.id}
              aria-labelledby={`stack-${g.id}`}
              data-reveal
              className="rounded-2xl border border-line bg-surface p-6 sm:p-7 md:last:odd:col-span-2"
            >
              <h3 id={`stack-${g.id}`} className="text-lg font-semibold tracking-tight">
                {g.title}
              </h3>
              <p className="mt-1.5 text-[0.95rem] text-muted">{g.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
