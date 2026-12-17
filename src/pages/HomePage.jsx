import { Link } from 'react-router-dom';
import CategoryStrip from '../components/public/CategoryStrip';
import Hero from '../components/public/Hero';
import ProductGrid from '../components/public/ProductGrid';
import SectionHeading from '../components/ui/SectionHeading';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import ProductImage from '../components/ui/ProductImage';
import { useProducts } from '../hooks/useStore';

export default function HomePage() {
  const products = useProducts();
  const featured = products.filter((product) => product.featured).slice(0, 4);

  return (
    <>
      <Hero />
      <CategoryStrip />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Handpicked in Kigali"
          title="New on the rack"
          description="A rotating edit of our favourite pieces - when it is gone, it is gone."
          action={
            <Link
              to="/shop"
              className="text-xs font-semibold uppercase tracking-[0.2em] underline decoration-gold decoration-2 underline-offset-8 transition hover:text-gold"
            >
              View all
            </Link>
          }
        />
        <div className="mt-8">
          <ProductGrid products={featured} />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-sand md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Our story</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Thrift with intention, style with heart.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">
              MASCOTT started with a simple idea: good style should not cost the earth. We mix new
              pieces with carefully chosen thrift finds, so every rack has something special.
            </p>
            <div className="mt-6">
              <Link
                to="/about"
                className="text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4"
              >
                Read our story
              </Link>
            </div>
          </div>
          <div className="min-h-64 bg-ink/5">
            <ProductImage
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
              alt="Inside the MASCOTT store"
            />
          </div>
        </div>
      </section>
      <section className="bg-gold">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ink/60">
              Visit the store
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Find us in Kigali.</h2>
            <p className="mt-2 text-sm text-ink/70">
              KN 4 Ave, Kigali City Centre · Mon – Sat, 9:00 – 19:00
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition hover:bg-cream hover:text-ink"
            >
              Contact us
            </Link>
            <WhatsAppButton
              variant="outline"
              message="Hi MASCOTT Store!"
              className="border-ink/30 text-ink hover:bg-ink hover:text-cream"
            >
              Chat on WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  );
}
