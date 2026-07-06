export interface Currency {
  code: string;
  name: string;
  flag: string;
}

export interface ExchangeRateResult {
  base: string;
  target: string;
  /** Mid-market rate: 1 unit of base = `rate` units of target. */
  rate: number;
  /** ISO timestamp of when the provider last updated the rate. */
  updatedAt: string;
  /** Where the rate came from (e.g. "open.er-api.com"). */
  source: string;
}

export type FeeType = 'flat' | 'percent';

export interface Provider {
  id: string;
  name: string;
  /** Short emoji/text badge used as a lightweight logo. */
  badge: string;
  /** Deep link where the user completes the transfer. */
  url: string;
  /** Transfer fee — either a flat amount in the send currency or a percent. */
  feeType: FeeType;
  feeValue: number;
  /**
   * Exchange-rate margin the provider adds on top of the mid-market rate,
   * expressed as a fraction (0.015 = 1.5% worse than mid-market).
   */
  exchangeMargin: number;
  /** Delivery-speed key, translated via `delivery.*` strings. */
  deliveryKey: 'minutes' | 'hours' | 'minutesHours';
  /** Marketing tagline shown on the card (English). */
  tagline: string;
  /** French tagline. */
  taglineFr: string;
}

/** The fully-computed quote for a single provider on a given corridor + amount. */
export interface ProviderQuote {
  provider: Provider;
  sendAmount: number;
  fee: number;
  /** Effective rate after the provider's margin. */
  effectiveRate: number;
  /** Amount the recipient actually gets. */
  amountReceived: number;
  /** Total cost of sending (fee + value lost to exchange margin), in send currency. */
  totalCost: number;
}

export interface RateAlert {
  id: string;
  base: string;
  target: string;
  /** Trigger when live rate is at or above this value. */
  targetRate: number;
  createdAt: string;
}

export interface Corridor {
  base: string;
  target: string;
}

export interface AuthUser {
  name: string;
  email: string;
  signedInAt: string;
}
