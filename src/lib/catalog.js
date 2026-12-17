export function totalStock(product) {
  if (!product || !Array.isArray(product.variants)) return 0;
  return product.variants.reduce((sum, variant) => sum + (Number(variant.stock) || 0), 0);
}

export function isSoldOut(product) {
  return totalStock(product) === 0;
}

export function variantLabel(variant) {
  if (!variant) return '';
  return [variant.size, variant.color].filter(Boolean).join(' · ');
}
