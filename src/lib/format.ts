export const formatPrice = (cents: number, currency = 'USD', locale = 'en-US'): string =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(cents / 100);

export const centsToDollars = (cents: number): number => Math.round(cents) / 100;
