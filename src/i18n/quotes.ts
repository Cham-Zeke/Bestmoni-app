import type { Lang } from './translations';

/**
 * Short, hopeful/motivational quotes. One is shown per day (stable for the
 * whole day, rotates automatically). Kept intentionally brief.
 */
export const QUOTES: Record<Lang, string>[] = [
  { en: 'Small steps every day add up to big journeys.', fr: 'De petits pas chaque jour mènent à de grands voyages.' },
  { en: 'Every dollar you send carries love across borders.', fr: "Chaque euro envoyé porte de l'amour au-delà des frontières." },
  { en: 'Progress, not perfection.', fr: 'Le progrès, pas la perfection.' },
  { en: 'Your effort today builds someone’s tomorrow.', fr: "Votre effort d'aujourd'hui bâtit le demain de quelqu'un." },
  { en: 'Dream big, start small, act now.', fr: 'Rêvez grand, commencez petit, agissez maintenant.' },
  { en: 'Kindness travels further than money.', fr: "La gentillesse voyage plus loin que l'argent." },
  { en: 'The best time to plant a tree was yesterday. The next best is today.', fr: "Le meilleur moment pour planter un arbre était hier. Le prochain, c'est aujourd'hui." },
  { en: 'You are closer than you were yesterday.', fr: "Vous êtes plus proche qu'hier." },
  { en: 'Great things are built one transfer at a time.', fr: 'Les grandes choses se construisent un transfert à la fois.' },
  { en: 'Hope is the fuel of every journey.', fr: 'L’espoir est le carburant de chaque voyage.' },
  { en: 'Save smart today, smile wider tomorrow.', fr: "Économisez malin aujourd'hui, souriez plus demain." },
  { en: 'Distance means nothing when someone means everything.', fr: "La distance n'est rien quand quelqu'un est tout." },
  { en: 'Believe in the power of a fresh start.', fr: "Croyez au pouvoir d'un nouveau départ." },
  { en: 'A little help goes a long way.', fr: 'Un peu d’aide fait beaucoup de chemin.' },
  { en: 'Today is a good day to do good.', fr: 'Aujourd’hui est un bon jour pour faire le bien.' },
];

/** Deterministic day-of-year index so the quote is stable per calendar day. */
export function quoteOfTheDay(lang: Lang, date = new Date()): string {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86_400_000);
  return QUOTES[dayOfYear % QUOTES.length][lang];
}
