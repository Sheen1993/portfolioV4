import { profile, roles } from '../content/profile.ts';

const current = roles[0];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
      <p className="type-eyebrow flex flex-wrap items-center gap-x-2">
        <span>{profile.jobTitle}</span>
        <span aria-hidden="true">·</span>
        <span>
          {profile.locality}, {profile.country}
        </span>
      </p>

      {/* The LCP element. Deliberately not animated so it paints immediately. */}
      <h1 id="hero-title" className="type-display mt-5 max-w-[14ch]">
        {profile.name}
      </h1>

      <p className="mt-7 max-w-[38rem] text-lg leading-relaxed text-muted sm:text-xl">
        I build and maintain the web software businesses run on: HR systems, financial reporting, e-commerce
        stores, and the automated tests that catch problems before users do. {profile.yearsExperience} years of
        React, .NET, PHP/Laravel and SQL, with AI-assisted tools like Cursor, Claude and Gemini to ship and
        refactor faster.
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#contact" className="btn btn-primary pressable">
          Get in touch
        </a>
        <a href="#experience" className="btn btn-ghost pressable">
          See my experience
        </a>
      </div>

      <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-line pt-8 text-sm sm:grid-cols-3">
        <div>
          <dt className="type-eyebrow">Experience</dt>
          <dd className="mt-1.5 text-base font-medium">{profile.yearsExperience} years in software</dd>
        </div>
        <div>
          <dt className="type-eyebrow">Currently</dt>
          <dd className="mt-1.5 text-base font-medium">
            {current.title}, {current.company}
          </dd>
        </div>
        <div>
          <dt className="type-eyebrow">Based in</dt>
          <dd className="mt-1.5 text-base font-medium">
            {profile.locality}, {profile.countryCode}
          </dd>
        </div>
      </dl>

      {profile.links.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Profiles">
          {profile.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link" rel="me noopener">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
