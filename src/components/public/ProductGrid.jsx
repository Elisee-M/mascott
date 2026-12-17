import ProductCard from './ProductCard';
import EmptyState from '../ui/EmptyState';

export default function ProductGrid({
  products,
  emptyTitle = 'Nothing here yet',
  emptyMessage = 'Check back soon - new pieces land every week.',
  action = null,
}) {
  if (!products.length) {
    return <EmptyState title={emptyTitle} message={emptyMessage} action={action} />;
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
