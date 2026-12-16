export function formatNaira(amountInNaira: number): string {
  return "₦" + Math.round(amountInNaira).toLocaleString("en-NG");
}
