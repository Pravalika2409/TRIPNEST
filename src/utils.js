export const TAX_RATE = 0.05; // sample rate for the demo, not a real tax calculation
export const money = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
export const lineTotal = (item) => item.counts.reduce((total, c) => total * c, item.price);
export const totals = (cart) => {
  const subtotal = cart.reduce((sum, item) => sum + lineTotal(item), 0);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  return { subtotal, tax, total: subtotal + tax };
};
