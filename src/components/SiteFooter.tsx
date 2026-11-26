import { profile } from '../content/profile.ts';
import { navItems } from './SiteHeader.tsx';

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {profile.name} · {profile.jobTitle} · {profile.locality}, {profile.country}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
            {profile.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-ink" rel="me noopener">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="hover:text-ink">
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
