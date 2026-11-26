import { useEffect, useRef, useState } from 'react';
import { profile } from '../content/profile.ts';
import SectionHeading from './SectionHeading.tsx';

type CopyState = 'idle' | 'copied' | 'failed';

export default function Contact() {
  const [copy, setCopy] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopy('idle'), 2500);
  }

  return (
    <section aria-labelledby="contact-title" className="border-t border-line">
      <div id="contact" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let’s talk about your project or role"
            intro="Hiring for a software engineering or QA automation role, or need help with a web app, store or test suite? Send me an email and I’ll get back to you."
          />
          <p className="mt-6 text-sm text-muted" data-reveal>
            Based in Cebu City, Philippines (UTC+8).
          </p>
        </div>

        <div className="self-start rounded-3xl border border-line bg-surface p-6 sm:p-8" data-reveal>
          <p className="type-eyebrow">Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="link mt-3 block break-all text-xl font-semibold tracking-tight sm:text-2xl"
          >
            {profile.email}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary pressable">
              Email Sheen
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-ghost pressable cursor-pointer">
              {copy === 'copied' ? 'Copied' : 'Copy email address'}
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {copy === 'copied' && (
                <span className="animate-fade-up font-medium text-success">Email address copied to clipboard.</span>
              )}
              {copy === 'failed' && (
                <span className="animate-fade-up font-medium text-danger">
                  Couldn’t copy automatically. Select the address above instead.
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
