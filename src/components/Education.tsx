import { profile } from '../content/profile.ts';
import SectionHeading from './SectionHeading.tsx';

export default function Education() {
  const { degree, school, place } = profile.education;
  return (
    <section aria-labelledby="education-title" className="border-t border-line">
      <div id="education" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading id="education-title" eyebrow="Education" title="Degree" />
        <article
          aria-labelledby="degree-title"
          data-reveal
          className="mt-10 flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-baseline sm:justify-between sm:p-8"
        >
          <div>
            <h3 id="degree-title" className="text-xl font-semibold tracking-tight">
              {degree}
            </h3>
            <p className="mt-1 text-muted">{school}</p>
          </div>
          <p className="text-sm text-muted">{place}</p>
        </article>
      </div>
    </section>
  );
}
