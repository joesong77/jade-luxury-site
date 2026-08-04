export function formatPrice(value) {
  if (value === null || value === undefined) return "價格洽詢";
  return new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0
  }).format(value);
}
