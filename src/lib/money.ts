export function formatGHS(value: number): string {
  return `GH₵ ${value.toLocaleString("en-GH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}
