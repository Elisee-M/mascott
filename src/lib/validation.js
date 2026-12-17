export function validateProduct(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Product name is required.';
  else if (values.name.trim().length < 2) errors.name = 'Use at least 2 characters.';

  if (!values.category) errors.category = 'Choose a category.';

  const price = Number(values.price);
  if (values.price === '' || values.price === null) errors.price = 'Selling price is required.';
  else if (!Number.isFinite(price) || price <= 0) errors.price = 'Selling price must be greater than 0.';

  const buyPrice = Number(values.buyPrice);
  if (values.buyPrice === '' || values.buyPrice === null) errors.buyPrice = 'Buying price is required.';
  else if (!Number.isFinite(buyPrice) || buyPrice < 0) errors.buyPrice = 'Buying price cannot be negative.';
  else if (Number.isFinite(price) && buyPrice > price) {
    errors.buyPrice = 'Buying price is usually below the selling price.';
  }

  if (!Array.isArray(values.variants) || values.variants.length === 0) {
    errors.variants = 'Add at least one size and color.';
  } else {
    const seen = new Set();
    for (const variant of values.variants) {
      if (!String(variant.size).trim() || !String(variant.color).trim()) {
        errors.variants = 'Every variant needs a size and a color.';
        break;
      }
      const key = (variant.size.trim() + '|' + variant.color.trim()).toLowerCase();
      if (seen.has(key)) {
        errors.variants = 'Each size and color combination must be unique.';
        break;
      }
      seen.add(key);
      const stock = Number(variant.stock);
      if (!Number.isFinite(stock) || stock < 0) {
        errors.variants = 'Stock cannot be negative.';
        break;
      }
    }
  }

  return errors;
}
