import { totalStock } from './catalog';

export function inventoryValue(products) {
  return products.reduce(
    (totals, product) => {
      const stock = totalStock(product);
      return {
        cost: totals.cost + stock * product.buyPrice,
        retail: totals.retail + stock * product.price,
      };
    },
    { cost: 0, retail: 0 },
  );
}
