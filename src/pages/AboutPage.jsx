import { Link } from 'react-router-dom';
import ProductImage from '../components/ui/ProductImage';
import SectionHeading from '../components/ui/SectionHeading';

const values = [
  {
    title: 'Curated, not crowded',
    text: 'Every piece is chosen by hand - new arrivals and thrift finds side by side.',
  },
  {
    title: 'Fair prices in RWF',
    text: 'Clear pricing, no surprises. What you see is what you pay.',
  },
  {
    title: 'Musanze at heart',
    text: 'We are a neighbourhood store, proud to dress our city.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-ink/10 bg-ink py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">Our story</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
            Good style, honestly priced, right here in Musanze.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
        <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
          <ProductImage
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
            alt="Inside MASCOTT Store"
          />
        </div>
        <div>
          <SectionHeading eyebrow="Since day one" title="Because you deserve to look fabulous" />
          <p className="mt-5 text-sm leading-relaxed text-ink/60">
            MASCOTT Store is a clothing and thrift shop in the heart of Musanze. We mix fresh pieces
            with hand-picked second-hand treasures, so you can build a wardrobe that feels like you -
            without stretching your budget.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            Whether you are after the perfect pair of jeans, a dress for a big night, or a bag that
            goes everywhere, our rack is waiting.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream transition hover:bg-gold hover:text-ink"
            >
              Shop the collection
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-ink/15 px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition hover:border-ink"
            >
              Visit us
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="What we stand for" title="Small store, big care" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-ink/10 bg-cream p-6">
                <h3 className="font-display text-xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
