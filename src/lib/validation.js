export function validateProduct(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Product name is required.';
  else if (values.name.trim().length < 2) errors.name = 'Use at least 2 characters.';

  if (!values.category) errors.category = 'Choose a category.';

  return errors;
}
