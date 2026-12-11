// Türkçe sayı ekleri: 2023'ten, 50'den …
export function ablative(n: number) {
  const last = n % 10;
  const byLast: Record<number, string> = { 0: n % 100 === 0 ? 'den' : ({ 10: 'dan', 20: 'den', 30: 'dan', 40: 'tan', 50: 'den', 60: 'tan', 70: 'ten', 80: 'den', 90: 'dan' } as Record<number, string>)[n % 100] ?? 'den', 1: 'den', 2: 'den', 3: 'ten', 4: 'ten', 5: 'ten', 6: 'dan', 7: 'den', 8: 'den', 9: 'dan' };
  return `${n}'${byLast[last]}`;
}
/** 54 → 50 (vitrin metinlerinde "50'den fazla") */
export const floorTen = (n: number) => Math.max(10, Math.floor(n / 10) * 10);
