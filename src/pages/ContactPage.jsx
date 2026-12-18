import { useState } from 'react';
import { BRAND } from '../lib/constants';
import { whatsappLink } from '../lib/utils';
import WhatsAppButton from '../components/ui/WhatsAppButton';

const details = [
  { label: 'WhatsApp / Phone', value: BRAND.phone },
  { label: 'Email', value: BRAND.email },
  { label: 'Store', value: BRAND.address },
  { label: 'Opening hours', value: BRAND.hours },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSent(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please tell us your name.';
    if (form.message.trim().length < 5) {
      nextErrors.message = 'Please write a short message (at least 5 characters).';
    }
    if (form.message.length > 500) {
      nextErrors.message = 'Please keep your message under 500 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const text = 'Hi MASCOTT Store! My name is ' + form.name.trim() + '. ' + form.message.trim();
    window.open(whatsappLink(text), '_blank', 'noopener');
    setSent(true);
    setForm({ name: '', message: '' });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Say hello</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Come see us in Musanze.</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          {details.map((item) => (
            <div key={item.label} className="rounded-2xl border border-ink/10 bg-white/60 p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/40">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-medium">{item.value}</p>
            </div>
          ))}
          <WhatsAppButton message="Hi MASCOTT Store! I have a question." className="w-full">
            Chat on WhatsApp
          </WhatsAppButton>
        </div>
        <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-ink/10 bg-white/60 p-6 sm:p-8">
          <h2 className="font-display text-2xl">Send a message</h2>
          <p className="mt-1 text-xs text-ink/50">It opens WhatsApp with your message ready to send.</p>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
                Your name
              </label>
              <input
                id="name"
                value={form.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Aline"
                className="mt-2 w-full rounded-xl border border-ink/10 bg-cream px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(event) => update('message', event.target.value)}
                placeholder="I would love a dress for a wedding..."
                className="mt-2 w-full resize-none rounded-xl border border-ink/10 bg-cream px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
              {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink"
            >
              Send via WhatsApp
            </button>
            {sent && (
              <p className="text-center text-xs text-emerald-700">
                WhatsApp opened - finish sending your message there.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
