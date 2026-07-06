import { CURRENCIES } from '../data/currencies';
import { useLang } from '../context/LanguageContext';

interface Props {
  base: string;
  target: string;
  onBaseChange: (code: string) => void;
  onTargetChange: (code: string) => void;
  onSwap: () => void;
}

/** Pick the "from" and "to" currencies, e.g. USD → NGN. */
export function CurrencySelector({
  base,
  target,
  onBaseChange,
  onTargetChange,
  onSwap,
}: Props) {
  const { t } = useLang();
  return (
    <div className="currency-selector">
      <label className="cs-field">
        <span>{t('common.from')}</span>
        <select value={base} onChange={(e) => onBaseChange(e.target.value)}>
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code} — {c.name}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        className="cs-swap"
        onClick={onSwap}
        aria-label="Swap currencies"
        title="Swap currencies"
      >
        ⇄
      </button>

      <label className="cs-field">
        <span>{t('common.to')}</span>
        <select value={target} onChange={(e) => onTargetChange(e.target.value)}>
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code} — {c.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
