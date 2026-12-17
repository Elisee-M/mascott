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

  return errors;
}
