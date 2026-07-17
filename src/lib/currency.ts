export function formatCurrency(amount: number): string {
  const sign = amount < 0 ? "-" : ""
  return `${sign}₦${Math.round(Math.abs(amount)).toLocaleString("en-NG")}`
}
