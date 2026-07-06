import { formatMoney, formatNumber } from '../utils/format';
import { useLang } from '../context/LanguageContext';
import type { ProviderQuote } from '../types';

interface Props {
  quote: ProviderQuote;
  base: string;
  target: string;
  rank: number;
  isBest: boolean;
}

/**
 * A single provider result. Clicking anywhere on the card (or the CTA) opens
 * the provider's site in a new tab so the user can complete the transfer.
 */
export function ProviderCard({ quote, base, target, rank, isBest }: Props) {
  const { t, lang } = useLang();
  const { provider, fee, amountReceived, totalCost } = quote;
  const tagline = lang === 'fr' ? provider.taglineFr : provider.tagline;

  function go() {
    window.open(provider.url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      className={`provider-card${isBest ? ' is-best' : ''}`}
      onClick={go}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' ? go() : undefined)}
      title={`Open ${provider.name} to send money`}
    >
      {isBest && <div className="best-flag">{t('provider.best')}</div>}
      <div className="pc-head">
        <span className="pc-badge">{provider.badge}</span>
        <div>
          <div className="pc-name">
            <span className="pc-rank">#{rank}</span> {provider.name}
          </div>
          <div className="pc-tagline">{tagline}</div>
        </div>
      </div>

      <div className="pc-received">
        <span className="pc-received-label">{t('provider.received')}</span>
        <span className="pc-received-value">
          {formatMoney(amountReceived, target)}
        </span>
      </div>

      <div className="pc-stats">
        <div>
          <span className="pc-stat-label">{t('provider.fee')}</span>
          <span className="pc-stat-value">
            {fee === 0 ? t('common.free') : formatMoney(fee, base)}
          </span>
        </div>
        <div>
          <span className="pc-stat-label">{t('provider.totalCost')}</span>
          <span className="pc-stat-value">{formatMoney(totalCost, base)}</span>
        </div>
        <div>
          <span className="pc-stat-label">{t('provider.delivery')}</span>
          <span className="pc-stat-value">
            {t(`delivery.${provider.deliveryKey}`)}
          </span>
        </div>
      </div>

      <div className="pc-cta">
        {t('provider.sendWith', { name: provider.name })}{' '}
        <span aria-hidden>↗</span>
      </div>
      <div className="pc-rate">
        {t('provider.theirRate', {
          rate: formatNumber(quote.effectiveRate),
          target,
          base,
        })}
      </div>
    </div>
  );
}
