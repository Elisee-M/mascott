import { Link, useNavigate, useParams } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';
import { useProduct } from '../../hooks/useStore';
import { addProduct, createId, updateProduct } from '../../lib/db';
import PageHeader from '../PageHeader';
import ProductForm from '../ProductForm';

const emptyProduct = () => ({
  name: '',
  category: 'Jeans',
  description: '',
  price: '',
  buyPrice: '',
  featured: false,
  images: [],
  variants: [{ id: createId('variant'), size: 'M', color: 'Black', stock: 1 }],
});

export default function ProductFormPage({ mode = 'new' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useProduct(id);
  const editing = mode === 'edit';

  if (editing && !product) {
    return (
      <EmptyState
        title="Product not found"
        message="It may have been deleted from the inventory."
        action={
          <Link to="/admin/products" className="rounded-full bg-ink px-5 py-2.5 text-xs uppercase tracking-wider text-cream">
            Back to products
          </Link>
        }
      />
    );
  }

  const initial = product
    ? {
        ...product,
        price: String(product.price),
        buyPrice: String(product.buyPrice),
      }
    : emptyProduct();

  function handleSubmit(values) {
    if (editing) updateProduct(product.id, values);
    else addProduct(values);
    navigate('/admin/products');
  }

  return (
    <div>
      <PageHeader
        eyebrow="Inventory"
        title={editing ? 'Edit product' : 'New product'}
        description={editing ? 'Update details, stock or photos.' : 'Add a piece to the rack.'}
        action={
          <Link
            to="/admin/products"
            className="text-xs font-medium uppercase tracking-wider text-ink/50 underline decoration-gold decoration-2 underline-offset-4 hover:text-ink"
          >
            Back to products
          </Link>
        }
      />
      <div className="mt-6">
        <ProductForm
          key={product ? product.id : 'new'}
          initial={initial}
          onSubmit={handleSubmit}
          submitLabel={editing ? 'Save changes' : 'Add product'}
        />
      </div>
    </div>
  );
}
