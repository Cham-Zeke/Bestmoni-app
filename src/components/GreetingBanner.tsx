import { useClock } from '../hooks/useClock';
import { useLang } from '../context/LanguageContext';
import { quoteOfTheDay } from '../i18n/quotes';

/**
 * Warm, time-aware greeting plus a short daily inspirational quote.
 * The quote is deterministic per calendar day, so it changes every day.
 */
export function GreetingBanner({ name }: { name: string }) {
  const now = useClock();
  const { t, lang } = useLang();

  const hour = now.getHours();
  const greetingKey =
    hour < 12 ? 'greeting.morning' : hour < 18 ? 'greeting.afternoon' : 'greeting.evening';

  const firstName = name.split(' ')[0];
  const quote = quoteOfTheDay(lang, now);

  return (
    <section className="greeting-banner">
      <h2 className="greeting-hello">
        {t(greetingKey)}, {firstName} 👋
      </h2>
      <p className="greeting-quote">“{quote}”</p>
    </section>
  );
}
