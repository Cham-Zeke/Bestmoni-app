import { useEffect, useState } from 'react';
import { Clock } from '../components/Clock';
import { GreetingBanner } from '../components/GreetingBanner';
import { CurrencySelector } from '../components/CurrencySelector';
import { Favorites } from '../components/Favorites';
import { ProviderComparison } from '../components/ProviderComparison';
import { RateAlerts } from '../components/RateAlerts';
import { RateDisplay } from '../components/RateDisplay';
import { SavingsCalculator } from '../components/SavingsCalculator';
import { useAuth } from '../context/AuthContext';
import { useExchangeRate } from '../hooks/useExchangeRate';
import { loadState, saveState, STORAGE_KEYS } from '../utils/storage';
import type { Corridor } from '../types';

export function Dashboard() {
  const { user } = useAuth();
  const [base, setBase] = useState('USD');
  const [target, setTarget] = useState('NGN');
  const [amount, setAmount] = useState(500);

  const { data, loading, error, refresh } = useExchangeRate(base, target);
  const rate = data?.rate ?? null;

  const [favorites, setFavorites] = useState<Corridor[]>(() =>
    loadState<Corridor[]>(STORAGE_KEYS.favorites, [
      { base: 'USD', target: 'NGN' },
    ]),
  );

  useEffect(() => {
    saveState(STORAGE_KEYS.favorites, favorites);
  }, [favorites]);

  function swap() {
    setBase(target);
    setTarget(base);
  }

  function toggleCurrentFavorite() {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.base === base && f.target === target);
      return exists
        ? prev.filter((f) => !(f.base === base && f.target === target))
        : [{ base, target }, ...prev];
    });
  }

  function removeFavorite(c: Corridor) {
    setFavorites((prev) =>
      prev.filter((f) => !(f.base === c.base && f.target === c.target)),
    );
  }

  function selectFavorite(c: Corridor) {
    setBase(c.base);
    setTarget(c.target);
  }

  return (
    <main className="dashboard">
      {user && <GreetingBanner name={user.name} />}

      <section className="top-grid">
        {user && <Clock signedInAt={user.signedInAt} />}
        <div className="rate-panel">
          <CurrencySelector
            base={base}
            target={target}
            onBaseChange={setBase}
            onTargetChange={setTarget}
            onSwap={swap}
          />
          <RateDisplay
            data={data}
            loading={loading}
            error={error}
            onRefresh={refresh}
          />
        </div>
      </section>

      <section className="feature-grid">
        <SavingsCalculator
          base={base}
          target={target}
          rate={rate}
          amount={amount}
        />
        <RateAlerts base={base} target={target} currentRate={rate} />
        <Favorites
          favorites={favorites}
          activeBase={base}
          activeTarget={target}
          onSelect={selectFavorite}
          onToggleCurrent={toggleCurrentFavorite}
          onRemove={removeFavorite}
        />
      </section>

      <ProviderComparison
        base={base}
        target={target}
        rate={rate}
        amount={amount}
        onAmountChange={setAmount}
      />
    </main>
  );
}
