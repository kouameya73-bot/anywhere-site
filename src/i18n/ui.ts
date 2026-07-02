export const defaultLang = 'fr';

export const ui = {
  fr: {
    'skip': 'Aller au contenu',
    'html.lang': 'fr',
    'og.locale': 'fr_CI',
    'og.localeAlt': 'en_US',
    'og.imageAlt': "ANYWHERE - géolocalisation de véhicules en Côte d'Ivoire",

    'nav.features': 'Fonctionnalités',
    'nav.ranges': 'Gammes',
    'nav.why': 'Pourquoi nous',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.login': 'Espace client',
    'nav.loginAria': "Espace client (s'ouvre dans un nouvel onglet)",
    'nav.cta': 'Demander un devis',
    'nav.menuAria': 'Ouvrir le menu',
    'lang.switchAria': 'Switch to English',
    'logo.homeAria': 'ANYWHERE - accueil',
    'wa.aria': 'Discuter sur WhatsApp',
    'wa.text': 'Bonjour, je souhaite des informations sur ANYWHERE (géolocalisation de véhicules).',

    'footer.tagline': 'La géolocalisation intelligente, partout, à tout moment.',
    'footer.solutionPre': 'Une solution ',
    'footer.solutionPost': '',
    'footer.facebookAria': 'ANYWHERE sur Facebook (nouvelle fenêtre)',
    'footer.navHeading': 'Navigation',
    'footer.rangesLink': 'Gammes de traceurs',
    'footer.contactHeading': 'Contact',
    'footer.accountHeading': 'Espace client',
    'footer.accountBtn': 'Accéder à mon compte',
    'footer.accountText': 'Vous êtes déjà client ? Connectez-vous à la plateforme ANYWHERE.',
    'footer.rights': 'Tous droits réservés.',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Confidentialité',
    'backToTop': 'Retour en haut',
  },
  en: {
    'skip': 'Skip to content',
    'html.lang': 'en',
    'og.locale': 'en_US',
    'og.localeAlt': 'fr_CI',
    'og.imageAlt': "ANYWHERE - vehicle tracking in Côte d'Ivoire",

    'nav.features': 'Features',
    'nav.ranges': 'Trackers',
    'nav.why': 'Why us',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.login': 'Client area',
    'nav.loginAria': 'Client area (opens in a new tab)',
    'nav.cta': 'Request a quote',
    'nav.menuAria': 'Open menu',
    'lang.switchAria': 'Passer en français',
    'logo.homeAria': 'ANYWHERE - home',
    'wa.aria': 'Chat on WhatsApp',
    'wa.text': "Hello, I'd like information about ANYWHERE (vehicle tracking).",

    'footer.tagline': 'Smart vehicle tracking, anywhere, anytime.',
    'footer.solutionPre': 'A ',
    'footer.solutionPost': ' solution',
    'footer.facebookAria': 'ANYWHERE on Facebook (new window)',
    'footer.navHeading': 'Navigation',
    'footer.rangesLink': 'GPS trackers',
    'footer.contactHeading': 'Contact',
    'footer.accountHeading': 'Client area',
    'footer.accountBtn': 'Log in to my account',
    'footer.accountText': 'Already a client? Log in to the ANYWHERE platform.',
    'footer.rights': 'All rights reserved.',
    'footer.legal': 'Legal notice',
    'footer.privacy': 'Privacy',
    'backToTop': 'Back to top',
  },
} as const;

export type Lang = keyof typeof ui;

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['fr']): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
  };
}
