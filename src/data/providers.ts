import type { Provider } from '../types';

/**
 * Money-transfer providers compared by bestmoni.
 *
 * ⚠️  Fees & margins below are realistic *estimates* for demonstration. The
 * named services do not publish free public pricing APIs. To go live, replace
 * these static values with data from each provider's official pricing endpoint
 * (or an aggregator) inside `services/transferProviders.ts` — the comparison
 * engine already consumes this shape, so nothing else needs to change.
 *
 * `feeValue`        — flat fee in the SEND currency (feeType 'flat') or a percent.
 * `exchangeMargin`  — markup over mid-market rate (0.015 = 1.5% worse).
 */
export const PROVIDERS: Provider[] = [
  {
    id: 'sendwave',
    name: 'Sendwave',
    badge: '🌊',
    url: 'https://www.sendwave.com/',
    feeType: 'flat',
    feeValue: 0,
    exchangeMargin: 0.012,
    deliveryKey: 'minutes',
    tagline: 'No transfer fees, mobile-first.',
    taglineFr: 'Sans frais de transfert, priorité au mobile.',
  },
  {
    id: 'taptap',
    name: 'TapTap Send',
    badge: '👆',
    url: 'https://www.taptapsend.com/',
    feeType: 'flat',
    feeValue: 0,
    exchangeMargin: 0.018,
    deliveryKey: 'minutes',
    tagline: 'Zero fees to select corridors.',
    taglineFr: 'Zéro frais vers certains corridors.',
  },
  {
    id: 'wise',
    name: 'Wise',
    badge: '💠',
    url: 'https://wise.com/',
    feeType: 'percent',
    feeValue: 0.6,
    exchangeMargin: 0.0,
    deliveryKey: 'hours',
    tagline: 'True mid-market rate, transparent fee.',
    taglineFr: 'Vrai taux interbancaire, frais transparents.',
  },
  {
    id: 'remitly',
    name: 'Remitly',
    badge: '💸',
    url: 'https://www.remitly.com/',
    feeType: 'flat',
    feeValue: 1.99,
    exchangeMargin: 0.015,
    deliveryKey: 'minutesHours',
    tagline: 'Economy & express options.',
    taglineFr: 'Options économique et express.',
  },
  {
    id: 'worldremit',
    name: 'WorldRemit',
    badge: '🌐',
    url: 'https://www.worldremit.com/',
    feeType: 'flat',
    feeValue: 2.99,
    exchangeMargin: 0.02,
    deliveryKey: 'minutesHours',
    tagline: '130+ countries, many payout options.',
    taglineFr: '130+ pays, nombreuses options de retrait.',
  },
  {
    id: 'xoom',
    name: 'Xoom (PayPal)',
    badge: '🅿️',
    url: 'https://www.xoom.com/',
    feeType: 'flat',
    feeValue: 3.99,
    exchangeMargin: 0.025,
    deliveryKey: 'minutes',
    tagline: 'Backed by PayPal.',
    taglineFr: 'Soutenu par PayPal.',
  },
  {
    id: 'moneygram',
    name: 'MoneyGram',
    badge: '🏦',
    url: 'https://www.moneygram.com/',
    feeType: 'flat',
    feeValue: 4.99,
    exchangeMargin: 0.03,
    deliveryKey: 'minutes',
    tagline: 'Huge global cash-pickup network.',
    taglineFr: 'Vaste réseau mondial de retrait en espèces.',
  },
  {
    id: 'westernunion',
    name: 'Western Union',
    badge: '💛',
    url: 'https://www.westernunion.com/',
    feeType: 'flat',
    feeValue: 5.99,
    exchangeMargin: 0.032,
    deliveryKey: 'minutes',
    tagline: 'Send to almost anywhere.',
    taglineFr: "Envoyez presque partout.",
  },
];
