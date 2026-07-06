import { useMemo, useState } from 'react';
import { compareProviders } from '../services/transferProviders';
import { formatMoney } from '../utils/format';
import { useLang } from '../context/LanguageContext';
import { ProviderCard } from './ProviderCard';
import type { ProviderQuote } from '../types';

interface Props {
  base: string;
  target: string;
  rate: number | null;
  amount: number;
  onAmountChange: (value: number) => void;
}

/**
 * Compares every provider for the current corridor + amount.
 * Shows the cheapest 5 as cards; the rest live in a dropdown.
 */
export function ProviderComparison({
  base,
  target,
  rate,
  amount,
  onAmountChange,
}: Props) {
  const { t } = useLang();
  const quotes = useMemo<ProviderQuote[]>(
    () => (rate ? compareProviders(amount, rate) : []),
    [rate, amount],
  );

  const top5 = quotes.slice(0, 5);
  const rest = quotes.slice(5);
  const [selectedOther, setSelectedOther] = useState('');

  const otherQuote = rest.find((q) => q.provider.id === selectedOther) ?? null;

  return (
    <section className="comparison">
      <div className="comparison-head">
        <h2>{t('comparison.title')}</h2>
        <label className="amount-field">
          <span>{t('comparison.youSend')}</span>
          <div className="amount-input">
            <input
              type="number"
              min={1}
              value={amount}
              onChange={(e) => onAmountChange(Number(e.target.value))}
            />
            <span className="amount-code">{base}</span>
          </div>
        </label>
      </div>

      {!rate && <p className="muted">{t('rate.waiting')}</p>}

      {rate && (
        <>
          <div className="provider-grid">
            {top5.map((q, i) => (
              <ProviderCard
                key={q.provider.id}
                quote={q}
                base={base}
                target={target}
                rank={i + 1}
                isBest={i === 0}
              />
            ))}
          </div>

          {rest.length > 0 && (
            <div className="others">
              <label className="others-label">
                {t('comparison.more')}
                <select
                  value={selectedOther}
                  onChange={(e) => setSelectedOther(e.target.value)}
                >
                  <option value="">
                    {rest.length === 1
                      ? t('comparison.seeMoreOne')
                      : t('comparison.seeMore', { count: rest.length })}
                  </option>
                  {rest.map((q, i) => (
                    <option key={q.provider.id} value={q.provider.id}>
                      {t('comparison.otherOption', {
                        rank: i + 6,
                        name: q.provider.name,
                        amount: formatMoney(q.amountReceived, target),
                      })}
                    </option>
                  ))}
                </select>
              </label>

              {otherQuote && (
                <div className="other-selected">
                  <ProviderCard
                    quote={otherQuote}
                    base={base}
                    target={target}
                    rank={rest.indexOf(otherQuote) + 6}
                    isBest={false}
                  />
                </div>
              )}
            </div>
          )}
        </>
      )}

      <p className="disclaimer">{t('comparison.disclaimer')}</p>
    </section>
  );
}
