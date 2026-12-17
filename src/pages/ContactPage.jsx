import { BRAND } from '../lib/constants';
import WhatsAppButton from '../components/ui/WhatsAppButton';

const details = [
  { label: 'WhatsApp / Phone', value: BRAND.phone },
  { label: 'Email', value: BRAND.email },
  { label: 'Store', value: BRAND.address },
  { label: 'Opening hours', value: BRAND.hours },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Say hello</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Come see us in Kigali.</h1>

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
        {/* contact:form */}
      </div>
    </div>
  );
}
