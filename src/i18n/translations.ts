export type Lang = 'en' | 'fr';

export const LANGUAGES: { code: Lang; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

/**
 * Flat translation dictionary. Use `t('key', { var: 'x' })` — any `{var}`
 * placeholder in the string is replaced with the matching param.
 */
export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    'common.appTagline': 'Send money smarter.',
    'common.signOut': 'Sign out',
    'common.refresh': '↻ Refresh',
    'common.refreshing': 'Refreshing…',
    'common.add': 'Add',
    'common.from': 'From',
    'common.to': 'To',
    'common.free': 'Free',

    'signin.lead':
      'Sign in to see live exchange rates and the cheapest way to send money abroad — right now, from your location.',
    'signin.name': 'Name',
    'signin.email': 'Email',
    'signin.submit': 'Sign in',
    'signin.errName': 'Please enter your name.',
    'signin.errEmail': 'Please enter a valid email address.',
    'signin.note':
      'No password needed — this demo keeps your session on this device only.',

    'greeting.morning': 'Good morning',
    'greeting.afternoon': 'Good afternoon',
    'greeting.evening': 'Good evening',

    'clock.signedIn': 'Signed in {time}',

    'rate.title': 'Live exchange rate',
    'rate.loading': 'Loading rate…',
    'rate.footnote': 'Mid-market rate · source {source} · updated {updated}',
    'rate.waiting': 'Waiting for a live rate to compare providers…',

    'savings.title': '💰 Your savings',
    'savings.lead': 'By choosing {best} over {worst}, your recipient gets',
    'savings.sub':
      "that's {pct}% more on a {amount} transfer. Multiply that across every send.",

    'alerts.title': '🔔 Rate alerts',
    'alerts.hint': 'Get a heads-up when {base}→{target} hits your target rate.',
    'alerts.placeholder': 'Target rate',
    'alerts.placeholderEg': 'e.g. {rate}',
    'alerts.empty': 'No alerts yet. Add one above.',
    'alerts.reached': 'Reached! 🎉',

    'favorites.title': '⭐ Favorite corridors',
    'favorites.saved': '★ Saved',
    'favorites.save': '☆ Save current',
    'favorites.empty':
      'Save {base}→{target} to pin it here for quick access.',

    'comparison.title': 'Compare transfer providers',
    'comparison.youSend': 'You send',
    'comparison.more': 'More providers',
    'comparison.seeMore': 'See {count} more providers…',
    'comparison.seeMoreOne': 'See 1 more provider…',
    'comparison.otherOption': '#{rank} {name} — recipient gets {amount}',
    'comparison.disclaimer':
      "ⓘ Fees and margins are illustrative estimates for comparison. Confirm the final quote on each provider's site before sending.",

    'provider.best': '★ Best value',
    'provider.received': 'Recipient gets',
    'provider.fee': 'Fee',
    'provider.totalCost': 'Total cost',
    'provider.delivery': 'Delivery',
    'provider.sendWith': 'Send with {name}',
    'provider.theirRate': 'Their rate: {rate} {target}/{base}',

    'delivery.minutes': 'Minutes',
    'delivery.hours': 'Hours',
    'delivery.minutesHours': 'Minutes – hours',

    'footer.rates': 'bestmoni · rates by open.er-api.com',
    'footer.confirm': "Always confirm the final quote on the provider's site.",
    'footer.contact': 'Contact us',

    'lang.switchTo': 'Switch to French',

    'help.button': 'How can I help?',
    'help.title': 'How can I help?',
    'help.faq': 'Frequently asked questions',
    'help.contactCta': "Still need help? Contact us",
    'help.close': 'Close',

    'contact.title': 'Contact us',
    'contact.intro':
      'Send us a message and we\'ll get back to you at info@bestmoni.com.',
    'contact.name': 'Your name',
    'contact.email': 'Your email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.cancel': 'Cancel',
    'contact.errName': 'Please enter your name.',
    'contact.errEmail': 'Please enter a valid email address.',
    'contact.errMessage': 'Please enter a message.',
    'contact.hint':
      'This opens your email app with the message pre-filled to info@bestmoni.com.',
  },
  fr: {
    'common.appTagline': "Envoyez de l'argent plus intelligemment.",
    'common.signOut': 'Se déconnecter',
    'common.refresh': '↻ Actualiser',
    'common.refreshing': 'Actualisation…',
    'common.add': 'Ajouter',
    'common.from': 'De',
    'common.to': 'Vers',
    'common.free': 'Gratuit',

    'signin.lead':
      "Connectez-vous pour voir les taux de change en direct et le moyen le moins cher d'envoyer de l'argent à l'étranger — maintenant, depuis votre position.",
    'signin.name': 'Nom',
    'signin.email': 'E-mail',
    'signin.submit': 'Se connecter',
    'signin.errName': 'Veuillez saisir votre nom.',
    'signin.errEmail': 'Veuillez saisir une adresse e-mail valide.',
    'signin.note':
      'Aucun mot de passe requis — cette démo garde votre session uniquement sur cet appareil.',

    'greeting.morning': 'Bonjour',
    'greeting.afternoon': 'Bon après-midi',
    'greeting.evening': 'Bonsoir',

    'clock.signedIn': 'Connecté à {time}',

    'rate.title': 'Taux de change en direct',
    'rate.loading': 'Chargement du taux…',
    'rate.footnote': 'Taux interbancaire · source {source} · mis à jour {updated}',
    'rate.waiting': 'En attente d\'un taux en direct pour comparer les prestataires…',

    'savings.title': '💰 Vos économies',
    'savings.lead': 'En choisissant {best} plutôt que {worst}, votre destinataire reçoit',
    'savings.sub':
      "soit {pct}% de plus sur un transfert de {amount}. Multipliez cela à chaque envoi.",

    'alerts.title': '🔔 Alertes de taux',
    'alerts.hint': 'Soyez prévenu quand {base}→{target} atteint votre taux cible.',
    'alerts.placeholder': 'Taux cible',
    'alerts.placeholderEg': 'ex. {rate}',
    'alerts.empty': 'Aucune alerte. Ajoutez-en une ci-dessus.',
    'alerts.reached': 'Atteint ! 🎉',

    'favorites.title': '⭐ Corridors favoris',
    'favorites.saved': '★ Enregistré',
    'favorites.save': '☆ Enregistrer',
    'favorites.empty':
      'Enregistrez {base}→{target} pour un accès rapide.',

    'comparison.title': 'Comparez les prestataires de transfert',
    'comparison.youSend': 'Vous envoyez',
    'comparison.more': 'Plus de prestataires',
    'comparison.seeMore': 'Voir {count} autres prestataires…',
    'comparison.seeMoreOne': 'Voir 1 autre prestataire…',
    'comparison.otherOption': '#{rank} {name} — le destinataire reçoit {amount}',
    'comparison.disclaimer':
      "ⓘ Les frais et marges sont des estimations indicatives. Confirmez le devis final sur le site de chaque prestataire avant d'envoyer.",

    'provider.best': '★ Meilleure valeur',
    'provider.received': 'Le destinataire reçoit',
    'provider.fee': 'Frais',
    'provider.totalCost': 'Coût total',
    'provider.delivery': 'Délai',
    'provider.sendWith': 'Envoyer avec {name}',
    'provider.theirRate': 'Leur taux : {rate} {target}/{base}',

    'delivery.minutes': 'Minutes',
    'delivery.hours': 'Heures',
    'delivery.minutesHours': 'Minutes – heures',

    'footer.rates': 'bestmoni · taux par open.er-api.com',
    'footer.confirm': 'Confirmez toujours le devis final sur le site du prestataire.',
    'footer.contact': 'Nous contacter',

    'lang.switchTo': 'Passer en anglais',

    'help.button': 'Comment puis-je aider ?',
    'help.title': 'Comment puis-je aider ?',
    'help.faq': 'Questions fréquentes',
    'help.contactCta': "Besoin d'aide ? Contactez-nous",
    'help.close': 'Fermer',

    'contact.title': 'Nous contacter',
    'contact.intro':
      'Envoyez-nous un message et nous vous répondrons à info@bestmoni.com.',
    'contact.name': 'Votre nom',
    'contact.email': 'Votre e-mail',
    'contact.message': 'Message',
    'contact.send': 'Envoyer le message',
    'contact.cancel': 'Annuler',
    'contact.errName': 'Veuillez saisir votre nom.',
    'contact.errEmail': 'Veuillez saisir une adresse e-mail valide.',
    'contact.errMessage': 'Veuillez saisir un message.',
    'contact.hint':
      'Cela ouvre votre application e-mail avec le message pré-rempli vers info@bestmoni.com.',
  },
};
