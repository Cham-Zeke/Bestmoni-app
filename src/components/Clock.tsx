import { useClock } from '../hooks/useClock';
import { useLang } from '../context/LanguageContext';

/** Shows the signed-in user's local day, date, and live-ticking time. */
export function Clock({ signedInAt }: { signedInAt: string }) {
  const now = useClock();
  const { t, lang } = useLang();
  const locale = lang === 'fr' ? 'fr-FR' : 'en-GB';

  const day = now.toLocaleDateString(locale, { weekday: 'long' });
  const date = now.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const time = now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const signedIn = new Date(signedInAt).toLocaleString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="clock-card">
      <div className="clock-day">{day}</div>
      <div className="clock-time">{time}</div>
      <div className="clock-date">{date}</div>
      <div className="clock-meta">
        <span>🌍 {tz}</span>
        <span>{t('clock.signedIn', { time: signedIn })}</span>
      </div>
    </div>
  );
}
