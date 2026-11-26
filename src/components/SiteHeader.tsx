import { profile } from '../content/profile.ts';

export const navItems = [
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader() {
  return (
    <header className="chrome sticky top-0 z-40 border-b border-line/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
        <a href="#top" className="pressable shrink-0 text-[0.95rem] font-semibold tracking-tight">
          <span className="sm:hidden" aria-hidden="true">SMA</span>
          <span className="max-sm:sr-only">{profile.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center text-[0.8125rem] sm:gap-1 sm:text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="pressable inline-flex min-h-10 items-center rounded-full px-2 text-muted hover:bg-ink/5 hover:text-ink sm:px-3.5"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
