export function calculateDiscount(price: number, customerTier: string): number {
  if (customerTier === 'premium') return price * 0.8;
  if (customerTier === 'vip') return price * 0.7;
  return price;
}
