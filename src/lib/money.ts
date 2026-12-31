const formatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
});

export function formatCents(cents: number): string {
  return formatter.format(cents / 100);
}

/** Parses user input like "12.5" into cents; returns null if invalid. */
export function parseToCents(input: string): number | null {
  const trimmed = input.trim();
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return null;
  return Math.round(Number(trimmed) * 100);
}
