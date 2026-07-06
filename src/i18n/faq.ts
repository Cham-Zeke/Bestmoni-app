import type { Lang } from './translations';

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export const FAQ: FaqItem[] = [
  {
    q: {
      en: 'Does bestmoni hold or send my money?',
      fr: "bestmoni conserve-t-il ou envoie-t-il mon argent ?",
    },
    a: {
      en: 'No. bestmoni is a comparison tool. You always complete the transfer on the provider\'s own secure, licensed website. We never touch your funds or bank details.',
      fr: "Non. bestmoni est un outil de comparaison. Vous finalisez toujours le transfert sur le site sécurisé et agréé du prestataire. Nous ne touchons jamais à vos fonds ni à vos coordonnées bancaires.",
    },
  },
  {
    q: {
      en: 'How are the fees and rates calculated?',
      fr: 'Comment les frais et les taux sont-ils calculés ?',
    },
    a: {
      en: 'We show the live mid-market exchange rate, then estimate what each provider delivers after their fee and exchange margin. Always confirm the final quote on the provider\'s site.',
      fr: "Nous affichons le taux de change interbancaire en direct, puis estimons ce que chaque prestataire verse après ses frais et sa marge de change. Confirmez toujours le devis final sur le site du prestataire.",
    },
  },
  {
    q: {
      en: 'How often do exchange rates update?',
      fr: 'À quelle fréquence les taux sont-ils mis à jour ?',
    },
    a: {
      en: 'Rates refresh automatically about once a minute, and you can refresh manually anytime with the ↻ button.',
      fr: "Les taux se rafraîchissent automatiquement environ une fois par minute, et vous pouvez les actualiser à tout moment avec le bouton ↻.",
    },
  },
  {
    q: {
      en: 'Which providers do you compare?',
      fr: 'Quels prestataires comparez-vous ?',
    },
    a: {
      en: 'Sendwave, TapTap Send, Wise, Remitly, WorldRemit, Xoom, MoneyGram and Western Union. The cheapest five are shown as cards; the rest appear in the dropdown.',
      fr: "Sendwave, TapTap Send, Wise, Remitly, WorldRemit, Xoom, MoneyGram et Western Union. Les cinq moins chers sont affichés en cartes ; les autres apparaissent dans le menu déroulant.",
    },
  },
  {
    q: {
      en: 'Is bestmoni free to use?',
      fr: "L'utilisation de bestmoni est-elle gratuite ?",
    },
    a: {
      en: 'Yes, bestmoni is completely free for you. Compare as often as you like.',
      fr: 'Oui, bestmoni est entièrement gratuit pour vous. Comparez autant que vous le souhaitez.',
    },
  },
];
