import { getCurrency } from '../data/currencies';
import { useLang } from '../context/LanguageContext';
import type { Corridor } from '../types';

interface Props {
  favorites: Corridor[];
  activeBase: string;
  activeTarget: string;
  onSelect: (c: Corridor) => void;
  onToggleCurrent: () => void;
  onRemove: (c: Corridor) => void;
}

/**
 * BRILLIANT FEATURE #3 — Favorite corridors.
 * Save the currency pairs you send most often and jump back to them in one tap.
 */
export function Favorites({
  favorites,
  activeBase,
  activeTarget,
  onSelect,
  onToggleCurrent,
  onRemove,
}: Props) {
  const { t } = useLang();
  const isCurrentSaved = favorites.some(
    (f) => f.base === activeBase && f.target === activeTarget,
  );

  return (
    <section className="favorites-card">
      <div className="favorites-head">
        <h3>{t('favorites.title')}</h3>
        <button type="button" className="btn-ghost small" onClick={onToggleCurrent}>
          {isCurrentSaved ? t('favorites.saved') : t('favorites.save')}
        </button>
      </div>

      {favorites.length === 0 ? (
        <p className="muted small">
          {t('favorites.empty', { base: activeBase, target: activeTarget })}
        </p>
      ) : (
        <div className="favorites-chips">
          {favorites.map((f) => {
            const active = f.base === activeBase && f.target === activeTarget;
            return (
              <span
                key={`${f.base}-${f.target}`}
                className={active ? 'chip active' : 'chip'}
              >
                <button type="button" onClick={() => onSelect(f)}>
                  {getCurrency(f.base).flag} {f.base}→{f.target}
                </button>
                <button
                  type="button"
                  className="chip-x"
                  onClick={() => onRemove(f)}
                  aria-label="Remove favorite"
                >
                  ✕
                </button>
              </span>
            );
          })}
        </div>
      )}
    </section>
  );
}
