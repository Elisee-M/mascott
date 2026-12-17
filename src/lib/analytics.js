import { LOW_STOCK_THRESHOLD } from './constants';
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

export function lowStockVariants(products, threshold = LOW_STOCK_THRESHOLD) {
  return products
    .flatMap((product) =>
      product.variants
        .filter((variant) => variant.stock <= threshold)
        .map((variant) => ({ product, variant })),
    )
    .sort((a, b) => a.variant.stock - b.variant.stock);
}

export function salesInRange(sales, days) {
  if (!days) return sales;
  const from = new Date();
  from.setHours(0, 0, 0, 0);
  from.setDate(from.getDate() - (days - 1));
  return sales.filter((sale) => new Date(sale.createdAt) >= from);
}

export function bestSellers(sales, limit = 5) {
  const map = new Map();
  sales.forEach((sale) => {
    const entry = map.get(sale.productId) || {
      productId: sale.productId,
      name: sale.productName,
      units: 0,
      revenue: 0,
      profit: 0,
    };
    entry.units += sale.qty;
    entry.revenue += sale.total;
    entry.profit += sale.profit;
    map.set(sale.productId, entry);
  });
  return [...map.values()]
    .sort((a, b) => b.units - a.units || b.revenue - a.revenue)
    .slice(0, limit);
}

export function categoryBreakdown(sales) {
  const map = new Map();
  sales.forEach((sale) => {
    const key = sale.category || 'Other';
    const entry = map.get(key) || { category: key, revenue: 0, units: 0 };
    entry.revenue += sale.total;
    entry.units += sale.qty;
    map.set(key, entry);
  });
  return [...map.values()].sort((a, b) => b.revenue - a.revenue);
}

export function salesByDay(sales, days = 7) {
  const result = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - offset);
    const key = date.toDateString();
    const total = sales
      .filter((sale) => new Date(sale.createdAt).toDateString() === key)
      .reduce((sum, sale) => sum + sale.total, 0);
    result.push({
      date,
      total,
      label: date.toLocaleDateString('en-RW', { weekday: 'short' }),
    });
  }
  return result;
}
