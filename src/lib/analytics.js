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

export function summarizeSales(sales) {
  return sales.reduce(
    (summary, sale) => ({
      revenue: summary.revenue + sale.total,
      cost: summary.cost + sale.cost,
      profit: summary.profit + sale.profit,
      units: summary.units + sale.qty,
      count: summary.count + 1,
    }),
    { revenue: 0, cost: 0, profit: 0, units: 0, count: 0 },
  );
}

export function salesOnDay(sales, date = new Date()) {
  const day = date.toDateString();
  return sales.filter((sale) => new Date(sale.createdAt).toDateString() === day);
}
