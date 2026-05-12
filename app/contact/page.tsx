'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    // Simulér send — i produktion koblet til API route eller form-service
    setTimeout(() => setStatus('sent'), 1200);
  }

  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-10 pt-40 md:pt-56 pb-16 md:pb-24">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <Reveal className="col-span-12 md:col-span-2">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60">
              (04) Contact
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="col-span-12 md:col-span-10 md:col-start-3"
          >
            <h1 className="font-display text-huge tracking-tightest leading-[0.9]">
              <span className="italic font-light">Skriv</span>{' '}
              <span className="font-medium">til os.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* To-kolonne — info + form */}
      <section className="px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-12 gap-8 md:gap-16">
          {/* Info */}
          <Reveal className="col-span-12 md:col-span-4 space-y-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink/55 mb-3">
                Studio
              </p>
              <p className="text-lg leading-relaxed">
                Exners Plads 9
                <br />
                8000 Aarhus C<br />
                Danmark
              </p>
            </div>
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink/55 mb-3">
                Henvendelser
              </p>
              <a
                href="mailto:studio@frederikoscar.dk"
                className="link-underline text-lg"
              >
                studio@frederikoscar.dk
              </a>
              <p className="mt-2">
                <a href="tel:+4500000000" className="link-underline text-lg">
                  +45 00 00 00 00
                </a>
              </p>
            </div>
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink/55 mb-3">
                Sociale
              </p>
              <ul className="space-y-1 text-lg">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://are.na"
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline"
                  >
                    Are.na
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal
            delay={160}
            className="col-span-12 md:col-span-7 md:col-start-6"
          >
            {status === 'sent' ? (
              <div className="border-t border-ink py-12 text-center">
                <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink/60 mb-4">
                  Modtaget
                </p>
                <p className="font-display text-3xl md:text-5xl tracking-tightest leading-tight">
                  Tak. Vi vender tilbage
                  <br />
                  inden for et par dage.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <Field
                  label="Navn"
                  value={form.name}
                  onChange={(v) => setForm((s) => ({ ...s, name: v }))}
                  required
                />
                <Field
                  label="E-mail"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((s) => ({ ...s, email: v }))}
                  required
                />
                <Field
                  label="Type af projekt"
                  value={form.project}
                  onChange={(v) => setForm((s) => ({ ...s, project: v }))}
                  placeholder="Identitet, installation, editorial…"
                />
                <FieldArea
                  label="Fortæl om projektet"
                  value={form.message}
                  onChange={(v) => setForm((s) => ({ ...s, message: v }))}
                  required
                />

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group flex items-center gap-3 border-t border-ink pt-6 w-full justify-between text-left disabled:opacity-50"
                >
                  <span className="font-display text-3xl md:text-4xl tracking-tightest">
                    {status === 'sending' ? 'Sender…' : 'Send besked'}
                  </span>
                  <span className="text-2xl transition-transform duration-500 group-hover:translate-x-2">
                    →
                  </span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink/55">
        {label}
        {required ? ' *' : ''}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 block w-full border-b border-ink/30 bg-transparent py-3 text-lg outline-none focus:border-ink transition-colors"
      />
    </label>
  );
}

function FieldArea({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink/55">
        {label}
        {required ? ' *' : ''}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={5}
        className="mt-2 block w-full border-b border-ink/30 bg-transparent py-3 text-lg outline-none focus:border-ink transition-colors resize-none"
      />
    </label>
  );
}
