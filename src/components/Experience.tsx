import { useId, useLayoutEffect, useRef, useState } from 'react';
import { focusAreas, roles, type FocusArea } from '../content/profile.ts';
import SectionHeading from './SectionHeading.tsx';

type Filter = FocusArea | 'all';

/**
 * Motion's WAAPI build (~4.6 KB gz) is fetched on the first filter click, never on page load.
 * Springs are critically damped (bounce 0): nothing here was flicked, so nothing overshoots.
 */
let motionLib: Promise<typeof import('../lib/motion.ts')> | null = null;
const loadMotion = () => (motionLib ??= import('../lib/motion.ts'));

async function animateIn(els: HTMLElement[]) {
  if (!els.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Hide new cards in the same frame they mount, so they never flash before the chunk arrives.
  els.forEach((el) => (el.style.opacity = '0'));
  try {
    const { animate, spring } = await loadMotion();
    els.forEach((el, i) => {
      animate(
        el,
        reduce
          ? { opacity: [0, 1] }
          : { opacity: [0, 1], transform: ['translate3d(0,10px,0)', 'translate3d(0,0,0)'] },
        reduce ? { duration: 0.2 } : { type: spring, bounce: 0, duration: 0.4, delay: Math.min(i, 6) * 0.03 },
      );
    });
  } finally {
    // The running animation owns opacity now; if loading failed, just show the cards.
    els.forEach((el) => (el.style.opacity = ''));
  }
}

const totalHighlights = roles.reduce((n, r) => n + r.highlights.length, 0);

export default function Experience() {
  const [filter, setFilter] = useState<Filter>('all');
  const statusId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const prevShown = useRef<Set<string> | null>(null);

  const visible = (areas: FocusArea[]) => filter === 'all' || areas.includes(filter);
  const shown = roles.reduce((n, r) => n + r.highlights.filter((h) => visible(h.areas)).length, 0);
  const activeLabel = focusAreas.find((f) => f.id === filter)!.label;

  // After a filter change, animate only the cards that just appeared.
  useLayoutEffect(() => {
    const nodes = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-highlight]') ?? []);
    const ids = new Set(nodes.map((n) => n.dataset.highlight!));
    if (prevShown.current) {
      const prev = prevShown.current;
      animateIn(nodes.filter((n) => !prev.has(n.dataset.highlight!)));
    }
    prevShown.current = ids;
  }, [filter]);

  return (
    <section aria-labelledby="experience-title" className="border-t border-line">
      <div id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience & impact"
          title="Where I've worked and what I built there"
          intro="Three companies since 2016. Filter by the kind of work you're hiring for."
        />

        <div className="mt-10" data-reveal>
          <div role="group" aria-label="Filter highlights by type of work" aria-describedby={statusId} className="flex flex-wrap gap-2">
            {focusAreas.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onPointerDown={loadMotion}
                  onClick={() => setFilter(f.id)}
                  className={`chip pressable min-h-10 cursor-pointer ${
                    active ? 'border-ink bg-ink text-paper' : 'text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <p id={statusId} role="status" className="mt-3 text-sm text-muted">
            {filter === 'all'
              ? `Showing all ${totalHighlights} highlights.`
              : `Showing ${shown} of ${totalHighlights} highlights tagged “${activeLabel}”.`}
          </p>
        </div>

        <ol ref={listRef} className="mt-12 space-y-16">
          {roles.map((role) => {
            const items = role.highlights.filter((h) => visible(h.areas));
            return (
              <li key={role.id} data-reveal>
                <article aria-labelledby={`role-${role.id}`} className="grid gap-6 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-12">
                  <header className="md:sticky md:top-24 md:self-start">
                    <h3 id={`role-${role.id}`} className="text-xl font-semibold leading-snug tracking-tight">
                      {role.title}
                      <span className="block text-muted">{role.company}</span>
                    </h3>
                    <ul className="mt-3 space-y-1 text-sm text-muted">
                      {role.periods.map((p) => (
                        <li key={p.start}>
                          <time dateTime={p.start}>{p.label.split(' – ')[0]}</time>
                          {' – '}
                          {p.end ? <time dateTime={p.end}>{p.label.split(' – ')[1]}</time> : 'Present'}
                          {p.note && <span> · {p.note}</span>}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{role.summary}</p>
                  </header>

                  <div>
                    <ul className="grid gap-3">
                        {items.map((h) => (
                          <li
                            key={h.id}
                            data-highlight={h.id}
                            className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
                          >
                            <h4 className="text-[1.05rem] font-semibold leading-snug tracking-tight">{h.title}</h4>
                            <p className="mt-2 leading-relaxed text-muted">{h.body}</p>
                            {h.stack.length > 0 && (
                              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                                {h.stack.map((s) => (
                                  <li key={s} className="rounded-md bg-accent-soft px-2 py-1 font-mono text-xs text-ink">
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                    </ul>
                    {items.length === 0 && (
                      <p className="rounded-2xl border border-dashed border-line p-5 text-sm text-muted">
                        No “{activeLabel}” highlights for this role.{' '}
                        <button type="button" className="link cursor-pointer" onClick={() => setFilter('all')}>
                          Show all work
                        </button>
                      </p>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
