import { whatsappLink } from '../../lib/utils';
import { WhatsAppIcon } from '../ui/WhatsAppButton';

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Hi MASCOTT Store!')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-cream shadow-lg transition hover:bg-gold hover:text-ink"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
