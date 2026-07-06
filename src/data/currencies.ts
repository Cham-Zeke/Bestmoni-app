import type { Currency } from '../types';

/**
 * Supported currencies. Naira (NGN) and USD are first-class citizens for this
 * app, but the exchange service supports any code returned by the rates API.
 */
export const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'NGN', name: 'Nigerian Naira', flag: '🇳🇬' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'GHS', name: 'Ghanaian Cedi', flag: '🇬🇭' },
  { code: 'KES', name: 'Kenyan Shilling', flag: '🇰🇪' },
  { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
  { code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪' },
  { code: 'XOF', name: 'West African CFA', flag: '🌍' },
  { code: 'XAF', name: 'Central African CFA Franc', flag: '🌍' },
  { code: 'EGP', name: 'Egyptian Pound', flag: '🇪🇬' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷' },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽' },
];

export function getCurrency(code: string): Currency {
  return (
    CURRENCIES.find((c) => c.code === code) ?? {
      code,
      name: code,
      flag: '🏳️',
    }
  );
}
