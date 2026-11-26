import { useRef, useState, type FormEvent } from 'react';
import SectionHeading from './SectionHeading.tsx';

/**
 * Netlify Forms: the prerendered HTML contains this <form data-netlify>, so Netlify
 * detects it at deploy time. Submissions are posted with fetch for inline feedback.
 * Spam protection: honeypot field + no email address or phone number published on the page.
 */

type Field = 'name' | 'email' | 'message';
type Status = 'idle' | 'submitting' | 'success' | 'error';

const FORM_NAME = 'contact';

function validate(field: Field, value: string): string {
  const v = value.trim();
  if (field === 'name') return v ? '' : 'Please enter your name.';
  if (field === 'email') {
    if (!v) return 'Please enter your email so I can reply.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'That email address doesn’t look right. Check for typos.';
  }
  if (!v) return 'Please add a short message.';
  return v.length < 10 ? 'Could you add a little more detail? (10 characters minimum)' : '';
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const onBlur = (field: Field) => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((er) => ({ ...er, [field]: validate(field, e.target.value) }));
  };

  // Once a field has been left once, re-validate as the user types so errors clear immediately.
  const onChange = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (touched[field]) setErrors((er) => ({ ...er, [field]: validate(field, e.target.value) }));
    if (status === 'error' || status === 'success') setStatus('idle');
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const next: Partial<Record<Field, string>> = {};
    (['name', 'email', 'message'] as Field[]).forEach((f) => {
      next[f] = validate(f, String(data.get(f) ?? ''));
    });
    setErrors(next);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = (['name', 'email', 'message'] as Field[]).find((f) => next[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('submitting');
    try {
      const body = new URLSearchParams(data as unknown as Record<string, string>).toString();
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setTouched({});
      setErrors({});
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    onBlur: onBlur(field),
    onChange: onChange(field),
    className: 'field mt-2',
  });

  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-2 text-sm text-danger">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section aria-labelledby="contact-title" className="border-t border-line">
      <div id="contact" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let’s talk about your project or role"
            intro="Hiring for a software engineering or QA automation role, or need help with a web app, store or test suite? Send a short note and I’ll reply by email."
          />
          <p className="mt-6 text-sm text-muted" data-reveal>
            Based in Cebu City, Philippines (UTC+8).
          </p>
        </div>

        <form
          ref={formRef}
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          noValidate
          onSubmit={onSubmit}
          aria-labelledby="contact-title"
          className="rounded-3xl border border-line bg-surface p-6 sm:p-8"
          data-reveal
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <p className="hidden">
            <label>
              Leave this field empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="grid gap-5">
            <div>
              <label htmlFor="contact-name" className="text-sm font-medium">
                Name
              </label>
              <input {...fieldProps('name')} type="text" autoComplete="name" required />
              {errorText('name')}
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-medium">
                Email
              </label>
              <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" required />
              {errorText('email')}
            </div>
            <div>
              <label htmlFor="contact-message" className="text-sm font-medium">
                Message
              </label>
              <textarea {...fieldProps('message')} rows={5} required className="field mt-2 resize-y" />
              {errorText('message')}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'submitting'}
              aria-disabled={status === 'submitting'}
              className="btn btn-primary pressable cursor-pointer disabled:cursor-progress disabled:opacity-70"
            >
              {status === 'submitting' ? 'Sending…' : 'Send message'}
            </button>

            <div role="status" aria-live="polite" className="min-h-6 text-sm">
              {status === 'success' && (
                <p key="ok" className="animate-fade-up font-medium text-success">
                  Thanks, your message was sent. I’ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p key="err" className="animate-fade-up font-medium text-danger">
                  Your message couldn’t be sent. Check your connection and try again.
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
