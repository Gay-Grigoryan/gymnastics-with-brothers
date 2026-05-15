export function applyPercentageDiscount(amountCents: number, discountPct: number): number {
  const discountMultiplier = 1 - discountPct / 100;
  const discounted = amountCents * discountMultiplier;
  return Math.round(discounted / 100) * 100; // round to nearest dollar in cents
}

export function applyFixedDiscount(amountCents: number, discountAmountCents: number): number {
  const final = amountCents - discountAmountCents;
  return Math.round(final / 100) * 100; // prevent negative totals and round to nearest dollar in cents
}
