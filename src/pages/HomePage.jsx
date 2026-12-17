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
      {/* home:sections */}
    </>
  );
}
