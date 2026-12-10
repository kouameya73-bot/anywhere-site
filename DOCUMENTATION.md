# Documentation technique & passation — Site ANYWHERE (anywhere.ci)

> **But de ce document** : permettre à toute personne (développeur, web designer)
> de comprendre, modifier et maintenir le site **sans contexte préalable**.
> Dernière mise à jour : **juillet 2026**.

---

## Table des matières
1. [Présentation](#1-présentation)
2. [Comptes & services (accès)](#2-comptes--services-accès)
3. [Stack technique](#3-stack-technique)
4. [Structure du projet](#4-structure-du-projet)
5. [Installation & développement local](#5-installation--développement-local)
6. [Déploiement (mise en ligne)](#6-déploiement-mise-en-ligne)
7. [Système bilingue FR / EN](#7-système-bilingue-fr--en)
8. [Guide d'édition du contenu](#8-guide-dédition-du-contenu)
9. [Design system (couleurs, polices)](#9-design-system-couleurs-polices)
10. [Le blog](#10-le-blog)
11. [SEO & données structurées](#11-seo--données-structurées)
12. [Mesure marketing (Pixel, GA4, Google Ads, CAPI)](#12-mesure-marketing)
13. [Variables d'environnement](#13-variables-denvironnement)
14. [Formulaire de devis](#14-formulaire-de-devis)
15. [Éléments juridiques](#15-éléments-juridiques)
16. [Tâches en attente (TODO)](#16-tâches-en-attente-todo)
17. [Historique des travaux réalisés](#17-historique-des-travaux-réalisés)

---

## 1. Présentation

- **Site** : site vitrine de **ANYWHERE**, service de **géolocalisation et de traceurs GPS** de véhicules en Côte d'Ivoire.
- **Éditeur** : société **VEKTOR** (SARL — voir §15).
- **Domaine** : **https://anywhere.ci** (apex ; `www.anywhere.ci` redirige en 301 vers l'apex).
- **Langues** : Français (racine `/`) et Anglais (`/en/`).
- **Type** : site **statique** (pas de base de données), pensé pour la conversion (demande de devis) et le référencement local (Abidjan).

**Pages du site :**
| URL | Rôle |
|---|---|
| `/` et `/en/` | Accueil (one-page : hero, réassurance, piliers, défis, fonctionnalités, gammes, comment ça marche, pourquoi nous, FAQ, contact) |
| `/blog/` + `/blog/<article>/` | Blog (FR uniquement, pour le SEO) |
| `/mentions-legales/` · `/en/legal/` | Mentions légales |
| `/confidentialite/` · `/en/privacy/` | Politique de confidentialité |
| `/404` | Page d'erreur personnalisée (bilingue) |
| `/rss.xml` · `/sitemap-index.xml` · `/robots.txt` | Flux & SEO |

---

## 2. Comptes & services (accès)

> ⚠️ Les **mots de passe et le token secret** ne sont **pas** dans ce document.
> Le token Meta CAPI est stocké uniquement dans les variables d'environnement Netlify.

| Service | Rôle | Identifiant / URL |
|---|---|---|
| **GitHub** | Code source (dépôt privé) | `github.com/kouameya73-bot/anywhere-site` |
| **Netlify** | Hébergement + build automatique | site `heartfelt-frangipane-ac2c14.netlify.app` (compte via Google `kouameya73`) |
| **Netim** | Registrar du domaine | `anywhere.ci` (3 ans, expire **02/07/2029**) |
| **Web3Forms** | Réception du formulaire de devis | clé publique `f3442f1a-2a13-49c3-bfb8-5723d416f7ad` — destinataire `commercial-anywhere@mkexpertise.com` (compte `kouameya73@gmail.com`) |
| **Meta Events Manager** | Meta Pixel + Conversions API | Pixel `2119139482361526` |
| **Google Analytics 4** | Statistiques d'audience | `G-FH3M3PFMQV` |
| **Google Ads** | Publicités Google | `AW-18317362607` |
| **Google Search Console** | Indexation Google | propriété `anywhere.ci` |
| **Facebook** | Page de la marque | `facebook.com/people/Anywhere-GPS/61589270121618/` |
| **Espace client** (produit séparé) | Application de suivi des clients | `anywhere.mkexpertise.com` (hébergement indépendant, hors de ce projet) |

**Contacts affichés sur le site :** tél. **+225 05 66 18 64 86** · email **commercial-anywhere@mkexpertise.com** · WhatsApp **+225 05 66 18 64 86**.

---

## 3. Stack technique

- **Générateur** : [Astro](https://astro.build) **v7**, en mode **statique** (`output: static`, aucun serveur).
- **Hébergement** : **Netlify** (CDN mondial, HTTPS Let's Encrypt automatique, redéploiement à chaque `git push`).
- **Fonctions serverless** : **Netlify Functions** — une seule (`netlify/functions/capi.mjs`) pour l'API de conversion Meta.
- **Sitemap** : plugin `@astrojs/sitemap` (génération automatique).
- **Styles** : **CSS pur** écrit à la main (`src/styles/global.css`), pas de framework (Tailwind/Bootstrap). Variables CSS dans `:root`.
- **JavaScript** : **vanilla JS** (`public/script.js`) + modules TypeScript dans `src/scripts/` (animations), aucun framework front (React/Vue…).
- **Animations** : **GSAP 3** + **ScrollTrigger** (scènes pilotées par le défilement, accueil uniquement) et **Lenis** (défilement fluide). Bibliothèques gratuites, installées via npm.
- **Polices** : Google Fonts — **Archivo** (titres, police variable avec axe de largeur) + **Instrument Sans** (texte).
- **Node.js** : version **22** (imposée à Netlify via `netlify.toml`).

> Pas de React, pas de base de données, pas de CMS. Un développeur web classique
> (HTML/CSS/JS) peut tout modifier. Astro utilise une syntaxe très proche du HTML.

---

## 4. Structure du projet

```
anywhere-astro/
├── astro.config.mjs          # Config Astro (URL du site, langues, sitemap)
├── netlify.toml              # Config Netlify (build, fonctions, redirections)
├── package.json              # Dépendances & scripts (dev / build / preview)
├── .env.example              # Modèle des variables d'environnement (sans valeurs)
├── .env.local                # VOS vraies valeurs — IGNORÉ par git (à ne jamais committer)
├── DEPLOY.md                 # Procédure de déploiement pas-à-pas
├── DOCUMENTATION.md          # CE fichier
│
├── public/                   # Fichiers servis tels quels (copiés à la racine du site)
│   ├── assets/
│   │   ├── logo.png              # Logo couleur (en-tête, mockup)
│   │   ├── logo-white.png        # Logo blanc (footer sur fond sombre)
│   │   ├── favicon.svg           # Favicon (épingle)
│   │   ├── apple-touch-icon.png  # Icône iOS 180×180
│   │   └── og-image.png          # Image de partage réseaux sociaux 1200×630
│   ├── script.js             # JS du site (menu, onglets, animations, tracking, formulaire)
│   └── robots.txt            # Directives moteurs de recherche + lien sitemap
│
├── netlify/
│   └── functions/
│       └── capi.mjs          # Meta Conversions API (côté serveur)
│
└── src/
    ├── config/
    │   └── business.ts       # ★ CONFIG CENTRALE : infos société, FAQ (FR/EN), données structurées
    ├── assets/
    │   └── app/              # Captures de l'application (optimisées en AVIF/WebP au build)
    ├── i18n/
    │   ├── ui.ts             # Dictionnaire de traduction (menu, footer, boutons…)
    │   └── home.ts           # ★ TOUS les textes de la page d'accueil (FR + EN)
    ├── layouts/
    │   └── Base.astro        # ★ Gabarit commun : <head> SEO, en-tête, pied de page, tracking
    ├── components/
    │   ├── Analytics.astro   # ★ Bandeau de consentement + Meta Pixel + GA4 + Google Ads
    │   └── home/             # ★ Page d'accueil (partagée FR/EN)
    │       ├── Home.astro            # Assemble toutes les sections de l'accueil
    │       ├── HeroScene.astro       # Scène 1 : véhicule + pose du traceur + signal GPS
    │       ├── TrackingScene.astro   # Scène 2 : « Suivi en direct » (carte, trajet, alertes)
    │       ├── AppShowcase.astro     # « L'application » : vraies captures dans des téléphones
    │       ├── Solutions.astro       # Section sombre Fonctionnalités (texte géant, onglets)
    │       ├── FleetScene.astro      # Scène « Pourquoi nous » : ville de nuit, flotte suivie
    │       ├── ContactSection.astro  # Contact + formulaire de devis (Web3Forms)
    │       └── Icon.astro            # Jeu d'icônes trait (SVG)
    ├── scripts/
    │   ├── smooth.ts         # Défilement fluide (Lenis) + ancres
    │   ├── interactions.ts   # Curseur, boutons magnétiques, cartes 3D, menu déroulant, en-tête
    │   └── scenes.ts         # Scènes animées de l'accueil (GSAP + ScrollTrigger)
    ├── content/
    │   └── blog/
    │       └── *.md          # Articles de blog (Markdown)
    ├── content.config.ts     # Schéma des articles de blog
    ├── styles/
    │   ├── global.css        # ★ Styles communs + variables de design (:root)
    │   └── home.css          # ★ Styles de la page d'accueil
    └── pages/                # ★ Chaque fichier = une page du site
        ├── index.astro           # Accueil FR (appelle components/home/Home.astro)
        ├── mentions-legales.astro
        ├── confidentialite.astro
        ├── 404.astro
        ├── rss.xml.js            # Génère le flux RSS
        ├── blog/
        │   ├── index.astro       # Liste des articles
        │   └── [...slug].astro   # Gabarit d'un article
        └── en/                   # Version anglaise
            ├── index.astro       # Accueil EN (même composant, lang="en")
            ├── legal.astro
            └── privacy.astro
```

Les fichiers marqués **★** sont les plus importants.

---

## 5. Installation & développement local

**Prérequis** : [Node.js](https://nodejs.org) version **22**.

```bash
# 1. Récupérer le code
git clone https://github.com/kouameya73-bot/anywhere-site.git
cd anywhere-site

# 2. Installer les dépendances
npm install

# 3. Créer le fichier d'environnement local
#    Copier .env.example en .env.local puis renseigner les valeurs
#    (les vraies valeurs sont aussi dans Netlify → Environment variables)

# 4. Lancer le serveur de développement
npm run dev
#    → ouvre http://localhost:4321 (rechargement automatique à chaque modif)

# 5. Construire le site (génère le dossier dist/)
npm run build

# 6. Prévisualiser le site construit
npm run preview
```

> La **fonction Netlify** (CAPI) ne tourne pas avec `npm run dev`. Pour la tester en
> local, utiliser `npx netlify dev` (nécessite le CLI Netlify), sinon elle est testable
> directement en production.

---

## 6. Déploiement (mise en ligne)

**Automatique via Git.** Le dépôt GitHub est connecté à Netlify.

```
Modifier le code  →  git commit  →  git push (branche main)
                                          ↓
                     Netlify détecte le push, lance « npm run build »,
                     publie le dossier dist/  →  EN LIGNE en ~1-2 min
```

Exemple pour publier une modification :
```bash
git add -A
git commit -m "Description de la modification"
git push
```

**Points importants :**
- La branche déployée est **`main`**.
- La configuration de build est dans **`netlify.toml`** (ne pas modifier sans raison).
- ⚠️ Une modification des **variables d'environnement** (Netlify) ne prend effet
  qu'au **prochain déploiement** (relancer un déploiement après changement).
- Le **domaine** `anywhere.ci` pointe vers Netlify via la zone DNS chez **Netim** :
  `A @ → 75.2.60.5` et `CNAME www → heartfelt-frangipane-ac2c14.netlify.app`.
- Détails complets dans **`DEPLOY.md`**.

---

## 7. Système bilingue FR / EN

- **Français** = pages à la racine (`/`, `/blog/`, `/mentions-legales/`…).
- **Anglais** = pages sous **`/en/`** (`/en/`, `/en/legal/`, `/en/privacy/`).
- Le **blog est en français uniquement** (pas de lien « Blog » dans le menu anglais).

**Deux sources de traduction :**
1. **Textes de l'interface** (menu, pied de page, boutons, bandeau cookies) →
   dictionnaire **`src/i18n/ui.ts`** (objets `fr` et `en`).
2. **Page d'accueil** → un seul jeu de composants (`src/components/home/`), et tous
   ses textes dans **`src/i18n/home.ts`** (objets `fr` et `en`). Modifier un texte de
   l'accueil = éditer ce fichier (les deux langues côte à côte).
3. **Pages légales** → dupliquées par langue (`mentions-legales.astro` / `en/legal.astro`, etc.).

**Sélecteur de langue + balises `hreflang`** : gérés automatiquement par `Base.astro`
via les props `lang` et `altUrl` passées par chaque page.

**Ajouter une nouvelle page bilingue :** créer la version FR dans `src/pages/` et la
version EN dans `src/pages/en/`, puis passer à chacune `lang="fr"` / `lang="en"` et
`altUrl="/chemin-de-l-autre-langue/"`.

---

## 8. Guide d'édition du contenu

| Je veux modifier… | Où | Comment |
|---|---|---|
| **Un texte de l'accueil** | `src/i18n/home.ts` | Modifier la valeur dans `fr` **et** `en` |
| **Le menu / le pied de page** | `src/i18n/ui.ts` | Modifier les valeurs FR et EN |
| **Le prix affiché** | `src/i18n/home.ts` (`hero.price`) + FAQ dans `src/config/business.ts` | Ne jamais indiquer de durée (pas de « /mois ») |
| **Les questions/réponses de la FAQ** | `src/config/business.ts` (`FAQ_FR` et `FAQ_EN`) | Source unique : met à jour l'affichage **et** les données structurées |
| **Le téléphone** | `+2250566186486` (lien) / `+225 05 66 18 64 86` (affiché) | Rechercher/remplacer dans tout le projet |
| **L'email** | `commercial-anywhere@mkexpertise.com` | Idem |
| **Le numéro WhatsApp** | `wa.me/2250566186486` | Dans `Base.astro` + `src/components/home/ContactSection.astro` |
| **Le lien Espace client** | `https://anywhere.mkexpertise.com/` | Dans `Base.astro` (en-tête + pied de page) |
| **Le menu déroulant « Solutions »** | `Base.astro` (tableau `solutions`) + libellés dans `src/i18n/ui.ts` (`nav.*`) | Ajouter/retirer une ligne du tableau |
| **Les animations** | `src/scripts/scenes.ts` (scènes) et `src/scripts/interactions.ts` (micro-interactions) | Voir §9 « Animations » |
| **Le logo** | `public/assets/logo.png` (couleur), `logo-white.png` (footer), `favicon.svg`, `apple-touch-icon.png` | Remplacer les fichiers (garder les mêmes noms). Le logo couleur fait 647×141 px |
| **Les couleurs / polices** | `src/styles/global.css`, bloc `:root` en haut | Voir §9 |
| **Ajouter un article de blog** | `src/content/blog/` | Voir §10 |
| **Les infos légales (RCCM, etc.)** | `src/pages/mentions-legales.astro` + `en/legal.astro` | Voir §15 |
| **Les captures de l'application** | `src/assets/app/` (`appli-carte-flotte.png`, `appli-historique-trajets.png`) | Remplacer les fichiers en gardant les mêmes noms (format portrait ~496×1080). Légendes et textes alternatifs : `src/i18n/home.ts` → `app` |

Après toute modification : `git commit` + `git push` pour publier (voir §6).

---

## 9. Design system (couleurs, polices)

Défini dans **`src/styles/global.css`**, section `:root` (variables CSS).

**Couleurs de marque :**
| Variable | Valeur | Usage |
|---|---|---|
| `--brand-dark` | `#033E46` | Vert sapin (fonds sombres, titres) |
| `--brand-dark-2` | `#052E33` | Footer |
| `--brand-accent` | `#0E7C8A` | Teal (boutons, accents, liens) |
| `--brand-accent-hover` | `#0a6571` | Teal foncé (survol, contraste texte) |
| `--brand-light` | `#D6EBED` | Teal très clair (badges, fonds doux) |
| `--brand-light-2` | `#EAF5F6` | Fonds doux, survols |
| `--paper` | `#F3F5F2` | Fond « papier » des scènes claires (hero, suivi, gammes, FAQ) |
| `--night` / `--night-2` | `#041A1E` / `#072A30` | Scènes de nuit (Fonctionnalités, Pourquoi nous, Contact) |
| `--glow` | `#3FD0C9` | Lueur teal sur fonds sombres (icônes, signal GPS) |

**Polices** (variables `--font-display` et `--font-body`) :
- Titres : **Archivo** (500→900, largeur 100→125 %). Les grands titres en capitales
  utilisent la classe **`.display`** (largeur 125 %, la 2ᵉ ligne `.dim` est grisée).
- Texte : **Instrument Sans** (400/500/600/700)
- Chargées depuis Google Fonts dans `Base.astro`.

Fichiers : `global.css` (commun : boutons en pilule, en-tête, menu déroulant, curseur,
bouton retour en haut, pages internes) et `home.css` (accueil). Breakpoints : 1100, 968,
899 et 700 px.

### Animations (refonte « scrollytelling » 2026)

Inspirées d'une référence « Site of the Day » (logistique), adaptées à la géolocalisation :

| Scène / effet | Fichier | Description |
|---|---|---|
| **Hero** | `HeroScene.astro` + `scenes.ts` → `heroScene()` | Au chargement : l'antenne-traceur descend et se pose sur le toit, le signal GPS part, le repère « Traceur en ligne » apparaît. Au défilement (≥ 900 px) : la scène est épinglée et le véhicule démarre et sort de l'écran. |
| **L'application** (`#application`) | `AppShowcase.astro` + `appScene()` | Deux vraies captures dans des téléphones ; légère parallaxe au défilement (grand écran), simple apparition sur mobile. |
| **Suivi en direct** (`#suivi`) | `TrackingScene.astro` + `trackingScene()` | Scène épinglée : le véhicule suit l'itinéraire sur une carte vue du dessus, l'historique se trace, entrée de zone, alerte vitesse (92 km/h), coupure moteur à distance, véhicule immobilisé. Les 4 étapes de texte s'activent tour à tour. |
| **Fonctionnalités** | `Solutions.astro` + `solutionsScene()` | Texte géant défilant, piliers en colonnes, cartes « projecteur » (halo qui suit la souris). |
| **Comment ça marche** | `Home.astro` + `howScene()` | L'itinéraire se trace entre les 4 étapes au défilement. |
| **Pourquoi nous** | `FleetScene.astro` + `fleetScene()` | Ville de nuit vue du ciel avec véhicules suivis (animations SVG natives, en pause hors écran), parallaxe. |
| Titres | `headingReveals()`, `scrambles()` | Montée ligne par ligne ; effet « décodage » sur certains mots. |

**Micro-interactions** (`interactions.ts`, toutes les pages) : boutons magnétiques
(`data-magnetic`), cartes 3D inclinables (`data-tilt`, gammes), projecteur
(`data-spotlight`), curseur personnalisé (anneau, souris uniquement), en-tête qui se
masque en descendant / réapparaît en remontant, menu déroulant « Solutions »,
défilement fluide (Lenis), bouton « retour en haut » avec anneau de progression.

**Accessibilité & performances :**
- Si l'utilisateur a activé « réduire les animations » (réglage système), **rien n'est
  animé** : la page s'affiche directement dans son état final (trajet complet, alertes
  visibles). Idem sans JavaScript.
- GSAP (~46 Ko compressé) n'est chargé **que sur l'accueil**, en module différé ;
  Lenis (~7 Ko) sur toutes les pages. Aucun script ne bloque l'affichage.
- Les états animés sont activés par les classes `motion-ok` (sur `<html>`) et
  `is-live` (sur la scène) ; sans elles, le CSS affiche l'état final statique.
- Sur mobile/tactile : pas de curseur, d'effet magnétique ni d'inclinaison ; le
  défilement reste natif.

---

## 10. Le blog

Chaque article = **un fichier Markdown** dans `src/content/blog/`.

**Structure d'un article** (`src/content/blog/mon-article.md`) :
```markdown
---
title: "Titre de l'article"
description: "Résumé court pour Google et les réseaux sociaux."
pubDate: 2026-07-15
author: "L'équipe ANYWHERE"
tags: ["Sécurité", "Conseils"]
draft: false          # true = brouillon (non publié)
image: "/assets/mon-image.png"   # optionnel (image de couverture)
---

Le contenu de l'article en **Markdown** (titres ##, listes, liens, etc.).
```

Une fois le fichier ajouté et poussé (`git push`), **tout se met à jour automatiquement** :
la liste `/blog/`, le flux RSS, le plan de site (sitemap). Aucune autre manipulation.

> Le schéma des champs autorisés est dans `src/content.config.ts`.

---

## 11. SEO & données structurées

**En place :**
- **Balises meta** (title, description) uniques par page + Open Graph + Twitter Card.
- **Canonical** = URL apex (`https://anywhere.ci/...`).
- **hreflang** FR / EN / x-default (uniquement sur les pages qui ont un équivalent traduit).
- **sitemap** auto (`/sitemap-index.xml`) couvrant toutes les pages FR+EN.
- **robots.txt** (`public/robots.txt`) autorise l'indexation et référence le sitemap.
- **Données structurées JSON-LD** générées depuis **`src/config/business.ts`** :
  - `LocalBusiness` (toutes les pages) — nom, téléphone, email, adresse, zone desservie, réseaux sociaux.
  - `FAQPage` (accueil) — reprend les vraies Q/R.
  - `Service` (accueil) — décrit l'offre de traçage GPS.
  - `BreadcrumbList` (pages internes) — fil d'Ariane.
  - `BlogPosting` (articles).

**Pour modifier les infos de l'entreprise dans les données structurées**
(adresse, horaires, réseaux sociaux) : éditer **`src/config/business.ts`**, objet `BUSINESS`.
Les **horaires** (`openingHours`) indiquent une disponibilité **24h/24, 7j/7** : pas
d'horaires d'ouverture, le support répond en permanence (confirmé par le client, déc. 2026).

**À faire côté comptes** (hors code) :
- **Google Search Console** : sitemap soumis (peut mettre 24-72 h à être lu sur un domaine récent).
- **Google Business Profile** : à créer (levier n°1 du référencement local à Abidjan).

---

## 12. Mesure marketing

Trois systèmes, **tous chargés uniquement après acceptation du bandeau de consentement**
(conformité RGPD / loi ivoirienne). Tout est dans **`src/components/Analytics.astro`**.

| Système | Variable d'env | Événements suivis |
|---|---|---|
| **Meta Pixel** | `PUBLIC_META_PIXEL_ID` = `2119139482361526` | PageView, **Lead** (WhatsApp + formulaire), **Contact** (téléphone), **ViewContent** (page offres) |
| **Google Analytics 4** | `PUBLIC_GA4_MEASUREMENT_ID` = `G-FH3M3PFMQV` | page_view, **generate_lead**, **contact**, view_item |
| **Google Ads** | `PUBLIC_GOOGLE_ADS_ID` = `AW-18317362607` | Balise de base (config) |
| **Meta Conversions API** (serveur) | `META_PIXEL_ID` + `META_CAPI_ACCESS_TOKEN` (secret) | Lead & Contact renvoyés **côté serveur** avec le même `event_id` → **déduplication** |

**Fonctionnement :**
- Le **bandeau de consentement** (bilingue, aux couleurs de la marque) apparaît au 1ᵉʳ passage.
  Le choix est mémorisé (`localStorage`, clé `aw-consent`). Rien ne se charge avant « Accepter ».
- **Google Consent Mode v2** est initialisé (refus par défaut) ; une seule librairie `gtag.js`
  configure **GA4 et Google Ads** ensemble.
- Une API globale **`window.AWTrack`** (définie dans `Analytics.astro`) est appelée depuis
  **`public/script.js`** : clic WhatsApp → `Lead`, clic téléphone → `Contact`, envoi du
  formulaire → `Lead` avec **advanced matching** (email/téléphone hachés en SHA-256).
- La **CAPI** (`netlify/functions/capi.mjs`) reçoit les mêmes événements côté serveur, via
  l'endpoint **`/api/capi`**, et les transmet à Meta avec le même `event_id` (évite le double comptage).

**À faire côté comptes (hors code) :**
- **GA4** : marquer `generate_lead` et `contact` comme **« Événements clés »**.
- **Google Ads** : pour compter les conversions, **lier GA4 ↔ Google Ads** et **importer**
  ces événements (aucun code à ajouter), ou câbler un « libellé de conversion ».

> ⚠️ Ne **jamais** ajouter les snippets bruts (Pixel / gtag) fournis par Meta ou Google
> dans le `<head>` : ils créeraient des **doublons** et se chargeraient **sans consentement**.
> Tout est déjà intégré proprement.

---

## 13. Variables d'environnement

Définies à **deux endroits** : `.env.local` (développement, **ignoré par git**) et
**Netlify** → *Site configuration → Environment variables* (production).

| Variable | Public ? | Valeur / rôle |
|---|---|---|
| `PUBLIC_META_PIXEL_ID` | oui (navigateur) | `2119139482361526` |
| `PUBLIC_GA4_MEASUREMENT_ID` | oui (navigateur) | `G-FH3M3PFMQV` |
| `PUBLIC_GOOGLE_ADS_ID` | oui (navigateur) | `AW-18317362607` |
| `META_PIXEL_ID` | non (serveur) | même Pixel, pour la fonction CAPI |
| `META_CAPI_ACCESS_TOKEN` | 🔒 **SECRET** | token Meta CAPI — **jamais dans le code, jamais public, jamais commité** |
| `META_CAPI_TEST_EVENT_CODE` | non (optionnel) | code de test CAPI (laisser vide en prod) |

**Règles de sécurité :**
- En Astro, seules les variables préfixées **`PUBLIC_`** sont envoyées au navigateur.
- Le fichier **`.env.local` ne doit jamais être commité** (protégé par `.gitignore : .env.*`).
- Le **token CAPI** est un secret : s'il est exposé, le régénérer dans le Gestionnaire
  d'événements Meta et mettre à jour Netlify.
- Après ajout/modif d'une variable dans Netlify : **relancer un déploiement**.

---

## 14. Formulaire de devis

- **Backend** : [Web3Forms](https://web3forms.com) (aucun serveur à gérer).
- **Clé** : `f3442f1a-2a13-49c3-bfb8-5723d416f7ad` (publique, dans le HTML — normal).
- **Destinataire** : `commercial-anywhere@mkexpertise.com` (réglé dans le tableau de bord Web3Forms).
- **Anti-spam** : double protection — champ « honeypot » invisible **+ captcha hCaptcha**
  (widget `data-captcha="true"`, script Web3Forms chargé en différé à l'approche du formulaire).
- **Logique** : dans `public/script.js` (envoi via `fetch`, messages bilingues, vérification
  du captcha, événement de conversion à l'envoi réussi).

> L'avertissement « localhost detected » du captcha n'apparaît qu'en développement local ;
> il disparaît sur le vrai domaine.

---

## 15. Éléments juridiques

Société **VEKTOR** (d'après les statuts) :
- **Forme** : SARL (Société à Responsabilité Limitée, OHADA). *NB : certains documents
  mentionnent « SAS » par erreur — la forme correcte est SARL.*
- **Capital** : 1 000 000 FCFA
- **Siège** : Abidjan, Commune de Cocody, Bessikoi (Base CIE), Îlot 171 – Lot 1695
- **Gérant / directeur de la publication** : M. Koffi Morou
- **Hébergeur déclaré** : Netlify, Inc.

Pages `mentions-legales.astro` / `en/legal.astro` et `confidentialite.astro` / `en/privacy.astro`.

- **RCCM** : CI-ABJ-03-2026-B12-04663 (renseigné dans les mentions légales FR et EN).

---

## 16. Tâches en attente (TODO)

| Tâche | Où |
|---|---|
| Harmoniser le **lien Facebook du footer** (pointe encore vers l'ancien `/share/…` au lieu de `/people/Anywhere-GPS/…`) | `Base.astro` (section `footer-socials`) |
| Ajouter une section **témoignages clients** (aucun concurrent local n'en a) | nouvelle section sur l'accueil |
| **GA4** : marquer `generate_lead` / `contact` comme événements clés | interface GA4 |
| **Google Ads** : importer les conversions depuis GA4 | interface Google Ads |
| **Auto-renouvellement du domaine** chez Netim (était désactivé) | espace Netim |
| Publier des **articles de blog** régulièrement (SEO) | `src/content/blog/` |

---

## 17. Historique des travaux réalisés

Résumé chronologique de la construction du site (2026) :

1. **Point de départ** : livrable initial = site en HTML/CSS/JS simple (une page, dossier `anywhere-site/`, conservé comme archive).
2. **Audit & correctifs** : liens `tel:` cassés, formulaire, SEO de base, accessibilité, favicon.
3. **Migration vers Astro 7** pour permettre un vrai blog SEO et une architecture maintenable (structure actuelle).
4. **Logo officiel** : intégration du logo horizontal (détouré, versions couleur + blanc transparent + favicon + image de partage).
5. **Formulaire Web3Forms** + captcha hCaptcha (anti-spam).
6. **Version bilingue FR/EN** : i18n Astro, sélecteur de langue, hreflang, pages EN.
7. **Ajouts « conversion »** (d'après une analyse des concurrents locaux) : bouton WhatsApp, section « Comment ça marche », **FAQ** + prix « à partir de 35 000 FCFA, sans engagement », bandeau de réassurance.
8. **Pages légales** remplies à partir des statuts VEKTOR.
9. **Redynamisation du design** : nouvelles polices (Bricolage Grotesque / Instrument Sans), animations (radar du hero, compteurs animés, entrée en cascade), effets premium.
10. **Audit pré-production** (accessibilité, SEO, responsive, performances) et correction de tous les points (P0/P1/P2).
11. **Mise en ligne** : GitHub → Netlify → domaine `anywhere.ci` (DNS Netim) + HTTPS.
12. **Mesure marketing** : Meta Pixel + GA4 + **Conversions API** serveur + **bandeau de consentement** (Consent Mode v2) + **données structurées** JSON-LD.
13. **Tag Google Ads** (`AW-18317362607`) intégré au système existant.
14. **Refonte « scrollytelling »** (décembre 2026) : accueil reconstruit en composants partagés FR/EN (textes dans `src/i18n/home.ts`), scènes animées GSAP/ScrollTrigger (pose du traceur, suivi en direct épinglé, ville de nuit), police Archivo élargie, défilement fluide Lenis, 10 micro-interactions (bouton magnétique, projecteur, cartes 3D, apparition au défilement, en-tête rétractable, retours au survol, menu déroulant, curseur, défilement fluide, retour en haut avec progression). Palette teal conservée.
15. **Contenus réels** (décembre 2026) : section « L'application » avec de vraies captures de l'appli, numéro **RCCM** dans les mentions légales, disponibilité **24h/24, 7j/7** dans les données structurées, correction du bandeau cookies sur mobile.

---

*Fin du document. Pour toute reprise du projet : commencer par les §5 (installation),
§4 (structure) et §8 (édition du contenu).*
