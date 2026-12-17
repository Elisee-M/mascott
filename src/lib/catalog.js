export function totalStock(product) {
  if (!product || !Array.isArray(product.variants)) return 0;
  return product.variants.reduce((sum, variant) => sum + (Number(variant.stock) || 0), 0);
}
