// anader1 - formats a number as US currency, e.g. 42.5 -> $42.50
export const money = (amount) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
