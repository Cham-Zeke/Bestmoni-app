import { useEffect, useState } from 'react';
import { getCurrency } from '../data/currencies';
import { formatNumber } from '../utils/format';
import { loadState, saveState, STORAGE_KEYS } from '../utils/storage';
import { useLang } from '../context/LanguageContext';
import type { RateAlert } from '../types';

interface Props {
  base: string;
  target: string;
  currentRate: number | null;
}

/**
 * BRILLIANT FEATURE #2 — Rate Alerts.
 * Set a target rate for a corridor. When the live rate reaches it, the alert
 * lights up as "triggered" so the user knows it's a good time to send.
 * Stored locally so it survives refreshes.
 */
export function RateAlerts({ base, target, currentRate }: Props) {
  const { t } = useLang();
  const [alerts, setAlerts] = useState<RateAlert[]>(() =>
    loadState<RateAlert[]>(STORAGE_KEYS.alerts, []),
  );
  const [targetRate, setTargetRate] = useState('');

  useEffect(() => {
    saveState(STORAGE_KEYS.alerts, alerts);
  }, [alerts]);

  function addAlert() {
    const value = Number(targetRate);
    if (!value || value <= 0) return;
    setAlerts((prev) => [
      {
        id: crypto.randomUUID(),
        base,
        target,
        targetRate: value,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setTargetRate('');
  }

  function removeAlert(id: string) {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <section className="alerts-card">
      <h3>{t('alerts.title')}</h3>
      <p className="muted small">{t('alerts.hint', { base, target })}</p>

      <div className="alert-add">
        <input
          type="number"
          placeholder={
            currentRate
              ? t('alerts.placeholderEg', { rate: formatNumber(currentRate) })
              : t('alerts.placeholder')
          }
          value={targetRate}
          onChange={(e) => setTargetRate(e.target.value)}
        />
        <button type="button" className="btn-primary" onClick={addAlert}>
          {t('common.add')}
        </button>
      </div>

      {alerts.length === 0 && <p className="muted small">{t('alerts.empty')}</p>}

      <ul className="alert-list">
        {alerts.map((a) => {
          const triggered =
            currentRate != null &&
            a.base === base &&
            a.target === target &&
            currentRate >= a.targetRate;
          return (
            <li key={a.id} className={triggered ? 'alert triggered' : 'alert'}>
              <span className="alert-corridor">
                {getCurrency(a.base).flag} {a.base}→{a.target}
              </span>
              <span className="alert-target">
                ≥ {formatNumber(a.targetRate)}
              </span>
              {triggered && (
                <span className="alert-pill">{t('alerts.reached')}</span>
              )}
              <button
                type="button"
                className="alert-remove"
                onClick={() => removeAlert(a.id)}
                aria-label="Remove alert"
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
