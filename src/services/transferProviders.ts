import type { Provider, ProviderQuote } from '../types';
import { PROVIDERS } from '../data/providers';

/**
 * Comparison engine.
 *
 * Given a send amount and the live mid-market rate, compute what each provider
 * would actually deliver to the recipient and rank them from best to worst.
 *
 * "Best" = most money received by the recipient, which naturally accounts for
 * both the up-front fee and the hidden exchange-rate margin.
 */

function computeFee(provider: Provider, sendAmount: number): number {
  if (provider.feeType === 'flat') return provider.feeValue;
  return (sendAmount * provider.feeValue) / 100;
}

export function quoteProvider(
  provider: Provider,
  sendAmount: number,
  midMarketRate: number,
): ProviderQuote {
  const fee = computeFee(provider, sendAmount);
  const effectiveRate = midMarketRate * (1 - provider.exchangeMargin);
  const amountAfterFee = Math.max(sendAmount - fee, 0);
  const amountReceived = amountAfterFee * effectiveRate;

  // What the recipient would get with an ideal, fee-free mid-market transfer.
  const idealReceived = sendAmount * midMarketRate;
  // Total cost expressed in the send currency.
  const totalCost = (idealReceived - amountReceived) / midMarketRate;

  return {
    provider,
    sendAmount,
    fee,
    effectiveRate,
    amountReceived,
    totalCost,
  };
}

export function compareProviders(
  sendAmount: number,
  midMarketRate: number,
): ProviderQuote[] {
  return PROVIDERS.map((p) => quoteProvider(p, sendAmount, midMarketRate)).sort(
    (a, b) => b.amountReceived - a.amountReceived,
  );
}
