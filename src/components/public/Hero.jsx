import { Link } from 'react-router-dom';
import WhatsAppButton from '../ui/WhatsAppButton';
import ProductImage from '../ui/ProductImage';

const stats = [
  { value: '12+', label: 'Curated pieces' },
  { value: '6', label: 'Categories' },
  { value: 'Musanze', label: 'Rwanda' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
            Clothing &amp; Thrift · Musanze
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Because you deserve to look <span className="italic text-gold">fabulous</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60 sm:text-base">
            Handpicked jeans, tops, dresses and thrift treasures. New pieces land every week -
            come find your next favourite.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-cream"
            >
              Shop Now
            </Link>
            <WhatsAppButton
              variant="light"
              message="Hi MASCOTT Store! I would like to know more about your pieces."
            >
              Order on WhatsApp
            </WhatsAppButton>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[10px] uppercase tracking-[0.25em] text-cream/40">{stat.label}</dt>
                <dd className="mt-1 font-display text-xl text-cream">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -left-4 top-8 hidden h-24 w-24 rounded-full border border-gold/40 sm:block" />
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream/5">
            <ProductImage
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
              alt="MASCOTT Store fashion edit"
            />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-cream px-5 py-4 text-ink shadow-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              WhatsApp us
            </p>
            <p className="mt-1 text-sm font-medium">+250 781 175 223</p>
          </div>
        </div>
      </div>
    </section>
  );
}
