import { getCurrency } from '../data/currencies';
import { formatNumber } from '../utils/format';
import { useLang } from '../context/LanguageContext';
import type { ExchangeRateResult } from '../types';

interface Props {
  data: ExchangeRateResult | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

/** The headline live mid-market rate for the selected corridor. */
export function RateDisplay({ data, loading, error, onRefresh }: Props) {
  const { t } = useLang();
  const base = data ? getCurrency(data.base) : null;
  const target = data ? getCurrency(data.target) : null;

  return (
    <div className="rate-display">
      <div className="rate-header">
        <h2>{t('rate.title')}</h2>
        <button
          type="button"
          className="btn-ghost"
          onClick={onRefresh}
          disabled={loading}
        >
          {loading ? t('common.refreshing') : t('common.refresh')}
        </button>
      </div>

      {error && <p className="form-error">⚠️ {error}</p>}

      {data && base && target && (
        <>
          <div className="rate-big">
            <span className="rate-from">
              {base.flag} 1 {base.code}
            </span>
            <span className="rate-eq">=</span>
            <span className="rate-to">
              {formatNumber(data.rate)} {target.code} {target.flag}
            </span>
          </div>
          <div className="rate-footnote">
            {t('rate.footnote', { source: data.source, updated: data.updatedAt })}
          </div>
        </>
      )}

      {!data && loading && (
        <div className="rate-big skeleton">{t('rate.loading')}</div>
      )}
    </div>
  );
}
