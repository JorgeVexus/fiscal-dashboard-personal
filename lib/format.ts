export const currencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN"
});

export const compactCurrencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  notation: "compact",
  maximumFractionDigits: 1
});

export const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  year: "numeric",
  month: "short",
  day: "2-digit"
});

export const monthFormatter = new Intl.DateTimeFormat("es-MX", {
  month: "short"
});

export function formatMoney(value: number) {
  return currencyFormatter.format(value);
}

export function formatCompactMoney(value: number) {
  return compactCurrencyFormatter.format(value);
}

export function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return 0;
  const parsed = Number(value.replaceAll(",", ""));
  return Number.isFinite(parsed) ? parsed : 0;
}
