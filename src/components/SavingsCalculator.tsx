import { useMemo } from 'react';
import { compareProviders } from '../services/transferProviders';
import { formatMoney } from '../utils/format';
import { useLang } from '../context/LanguageContext';

interface Props {
  base: string;
  target: string;
  rate: number | null;
  amount: number;
}

/**
 * BRILLIANT FEATURE #1 — Savings Calculator.
 * Quantifies exactly how much the recipient gains by choosing the best
 * provider instead of the worst one, for the current amount and corridor.
 */
export function SavingsCalculator({ base, target, rate, amount }: Props) {
  const { t } = useLang();
  const savings = useMemo(() => {
    if (!rate) return null;
    const quotes = compareProviders(amount, rate);
    if (quotes.length < 2) return null;
    const best = quotes[0];
    const worst = quotes[quotes.length - 1];
    const diffReceived = best.amountReceived - worst.amountReceived;
    const pct = worst.amountReceived
      ? (diffReceived / worst.amountReceived) * 100
      : 0;
    return { best, worst, diffReceived, pct };
  }, [rate, amount]);

  if (!savings) return null;

  return (
    <section className="savings-card">
      <h3>{t('savings.title')}</h3>
      <p className="savings-lead">
        {t('savings.lead', {
          best: savings.best.provider.name,
          worst: savings.worst.provider.name,
        })}
      </p>
      <div className="savings-amount">
        +{formatMoney(savings.diffReceived, target)}
      </div>
      <p className="savings-sub">
        {t('savings.sub', {
          pct: savings.pct.toFixed(1),
          amount: formatMoney(amount, base),
        })}
      </p>
    </section>
  );
}
