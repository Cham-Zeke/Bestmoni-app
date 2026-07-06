export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    // Fall back for codes Intl doesn't recognise.
    return `${amount.toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })} ${currency}`;
  }
}

export function formatNumber(value: number, digits = 4): string {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: digits,
  });
}

export function formatDateTime(date: Date): {
  day: string;
  date: string;
  time: string;
} {
  return {
    day: date.toLocaleDateString(undefined, { weekday: 'long' }),
    date: date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    time: date.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };
}
