// ==========================================================================
// ANYWHERE — Configuration métier & données structurées (JSON-LD)
// Fichier unique et facile à éditer. Complétez les champs marqués « À COMPLÉTER ».
// ==========================================================================

/** URL canonique du site (apex ; www redirige en 301 vers l'apex). */
export const SITE = 'https://anywhere.ci';

export const BUSINESS = {
  name: 'ANYWHERE',
  // Éditeur. NB : les statuts indiquent une SARL (le brief mentionnait « SAS » — à confirmer).
  parentOrganization: 'VEKTOR',
  url: SITE,
  logo: `${SITE}/assets/logo.png`,
  image: `${SITE}/assets/og-image.png`,
  telephone: '+2250566186486',
  telephoneDisplay: '+225 05 66 18 64 86',
  email: 'commercial-anywhere@mkexpertise.com',
  priceRange: '$$',

  // Zone desservie
  areaServed: ['Abidjan', "Côte d'Ivoire"],

  // Adresse du siège (issue des statuts VEKTOR). Adaptez si l'accueil client diffère.
  address: {
    streetAddress: 'Cocody, Bessikoi (Base CIE), Îlot 171 – Lot 1695',
    addressLocality: 'Abidjan',
    addressCountry: 'CI',
  },

  // Disponibilité : pas d'horaires d'ouverture, le support répond 24h/24, 7j/7
  // (confirmé par le client, déc. 2026). Laisser vide = non affiché dans le JSON-LD.
  // Exemple d'horaires classiques :
  //   { days: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:00' },
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ] as { days: string[]; opens: string; closes: string }[],

  // Réseaux sociaux et profils officiels
  sameAs: [
    'https://www.facebook.com/people/Anywhere-GPS/61589270121618/',
  ],
};

const SERVICE = {
  fr: {
    name: 'Géolocalisation et traceurs GPS de véhicules',
    description:
      "Installation de traceurs GPS et plateforme de géolocalisation en temps réel pour véhicules et flottes en Côte d'Ivoire : suivi en direct, historique des trajets, coupure moteur à distance, alertes anti-vol et gestion de flotte.",
  },
  en: {
    name: 'Vehicle GPS tracking & trackers',
    description:
      "GPS tracker installation and real-time vehicle tracking platform for vehicles and fleets in Côte d'Ivoire: live tracking, trip history, remote engine cut-off, anti-theft alerts and fleet management.",
  },
};

type Lang = 'fr' | 'en';
type Faq = { q: string; a: string };
type Crumb = { name: string; url: string };

/** @id stable pour référencer l'entité depuis les autres schémas. */
const BUSINESS_ID = `${SITE}/#business`;

/** LocalBusiness / Organization — injecté sur toutes les pages via Base.astro. */
export function organizationSchema() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    url: BUSINESS.url,
    logo: BUSINESS.logo,
    image: BUSINESS.image,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'Place', name })),
    address: {
      '@type': 'PostalAddress',
      ...(BUSINESS.address.streetAddress ? { streetAddress: BUSINESS.address.streetAddress } : {}),
      addressLocality: BUSINESS.address.addressLocality,
      addressCountry: BUSINESS.address.addressCountry,
    },
    parentOrganization: { '@type': 'Organization', name: BUSINESS.parentOrganization },
    sameAs: BUSINESS.sameAs,
  };
  if (BUSINESS.openingHours.length) {
    schema.openingHoursSpecification = BUSINESS.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  return schema;
}

/** Service — décrit l'offre de traçage GPS / gestion de flotte. */
export function serviceSchema(lang: Lang) {
  const s = SERVICE[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: 'GPS vehicle tracking',
    description: s.description,
    provider: { '@id': BUSINESS_ID },
    areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'Place', name })),
    url: lang === 'fr' ? `${SITE}/` : `${SITE}/en/`,
  };
}

/** FAQPage — construit à partir des vraies Q/R de la page. */
export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** BreadcrumbList — fil d'Ariane des pages internes. */
export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : `${SITE}${it.url}`,
    })),
  };
}

// ---- FAQ : source unique (alimente l'affichage ET le JSON-LD) ----

export const FAQ_FR: Faq[] = [
  { q: "Comment se passe l'installation du traceur GPS ?", a: "L'installation est réalisée par nos techniciens à Abidjan, généralement en moins d'une heure, sans abîmer votre véhicule. Le traceur est posé de façon discrète." },
  { q: "Combien ça coûte, et qu'est-ce qui est inclus ?", a: "L'abonnement comprend l'accès à l'application, la carte SIM, le suivi en temps réel et les fonctionnalités essentielles, à partir de 35 000 FCFA, sans engagement." },
  { q: "Le suivi fonctionne-t-il partout en Côte d'Ivoire ?", a: "Oui, sur l'ensemble du territoire grâce aux réseaux mobiles (Orange, MTN, Moov), avec un positionnement de secours dans les zones difficiles comme les tunnels et sous-sols." },
  { q: "Que se passe-t-il si mon véhicule est volé ?", a: "Vous localisez votre véhicule en temps réel et pouvez couper le moteur à distance depuis l'application, puis transmettre sa position aux autorités." },
  { q: "Puis-je suivre plusieurs véhicules depuis un seul compte ?", a: "Oui. Que vous ayez 1 ou 100 véhicules, vous gérez l'ensemble de votre parc depuis une seule application, sur ordinateur ou smartphone." },
  { q: "Y a-t-il une durée d'engagement ?", a: "Non, nos offres sont sans engagement de durée : vous restez libre à tout moment. Nous vous conseillons selon votre situation." },
];

export const FAQ_EN: Faq[] = [
  { q: "How is the GPS tracker installed?", a: "Installation is carried out by our technicians in Abidjan, usually in under an hour, without damaging your vehicle. The tracker is fitted discreetly." },
  { q: "How much does it cost, and what's included?", a: "The subscription includes app access, the SIM card, real-time tracking and the essential features, from 35,000 FCFA, with no commitment." },
  { q: "Does tracking work everywhere in Côte d'Ivoire?", a: "Yes, across the whole country thanks to the mobile networks (Orange, MTN, Moov), with backup positioning in difficult areas such as tunnels and basements." },
  { q: "What happens if my vehicle is stolen?", a: "You locate your vehicle in real time and can cut off the engine remotely from the app, then share its position with the authorities." },
  { q: "Can I track several vehicles from one account?", a: "Yes. Whether you have 1 or 100 vehicles, you manage your entire fleet from a single app, on computer or smartphone." },
  { q: "Is there a minimum commitment period?", a: "No, our plans have no fixed commitment period: you stay free at any time. We advise you based on your situation." },
];
