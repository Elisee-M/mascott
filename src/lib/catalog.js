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

export function availableSizes(product) {
  if (!product) return [];
  return [...new Set(product.variants.filter((v) => v.stock > 0).map((v) => v.size))];
}

export function availableColors(product) {
  if (!product) return [];
  return [...new Set(product.variants.map((v) => v.color))];
}

export function stockFor(product, size, color) {
  if (!product) return 0;
  return product.variants
    .filter((v) => (!size || v.size === size) && (!color || v.color === color))
    .reduce((sum, variant) => sum + variant.stock, 0);
}

export function colorsForSize(product, size) {
  if (!product) return [];
  return [
    ...new Set(
      product.variants
        .filter((variant) => (!size || variant.size === size) && variant.stock > 0)
        .map((variant) => variant.color),
    ),
  ];
}
