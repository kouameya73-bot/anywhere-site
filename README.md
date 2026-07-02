# Site ANYWHERE — projet Astro

Site officiel de la solution de géolocalisation **ANYWHERE** (une solution VEKTOR).
Construit avec [Astro](https://astro.build/) : page d'accueil + blog SEO + pages légales.

## Prérequis

- [Node.js](https://nodejs.org/) version 18.20+, 20.3+ ou 22+

## Démarrer en local

```bash
npm install      # une seule fois, installe les dépendances
npm run dev      # serveur de développement avec rechargement auto
```

Le site est alors visible sur http://localhost:4321

## Construire pour la production

```bash
npm run build    # génère le site statique dans le dossier dist/
npm run preview  # prévisualise le résultat de build
```

## Structure du projet

```
anywhere-astro/
├── public/                  # fichiers servis tels quels
│   ├── assets/              # logos, favicon, image de partage (og-image)
│   ├── script.js            # interactions (menu, onglets, formulaire…)
│   └── robots.txt
├── src/
│   ├── layouts/Base.astro   # <head> SEO + header + footer (commun à tout le site)
│   ├── pages/
│   │   ├── index.astro          # page d'accueil
│   │   ├── mentions-legales.astro
│   │   ├── confidentialite.astro
│   │   ├── rss.xml.js           # flux RSS du blog
│   │   └── blog/
│   │       ├── index.astro      # liste des articles
│   │       └── [...slug].astro  # gabarit d'un article
│   ├── content/blog/*.md    # LES ARTICLES (un fichier .md = un article)
│   ├── content.config.ts    # schéma des articles
│   └── styles/global.css    # tous les styles
└── netlify.toml             # configuration de déploiement
```

## ✍️ Publier un nouvel article

1. Créez un fichier `.md` dans `src/content/blog/`, par exemple `mon-article.md`.
   Le nom du fichier devient l'adresse : `anywhere.ci/blog/mon-article/`.
2. Commencez par ce bloc d'informations (« frontmatter ») :

   ```markdown
   ---
   title: "Titre de l'article"
   description: "Résumé en 1-2 phrases (affiché sur Google et les réseaux)."
   pubDate: 2026-07-01
   author: "L'équipe ANYWHERE"
   tags: ["Sécurité", "Conseils"]
   image: "/assets/blog/mon-image.jpg"   # facultatif
   draft: false                          # mettre true pour le cacher
   ---
   ```
3. Écrivez ensuite le contenu en Markdown (titres `##`, gras `**…**`, listes, liens…).
4. `npm run build` (ou le déploiement automatique) génère la page, l'index, le sitemap et le RSS.

> 💡 Plus tard, pour rédiger sans toucher au code, on pourra brancher un CMS web
> (Decap CMS) : vous écririez vos articles depuis une interface en ligne.

## 🚀 Mise en ligne (Netlify recommandé)

1. Envoyez ce dossier sur un dépôt Git (GitHub/GitLab).
2. Sur [Netlify](https://www.netlify.com/) : « Add new site » → « Import from Git ».
3. Netlify lit `netlify.toml` automatiquement (commande `npm run build`, dossier `dist`).
4. Ajoutez ensuite le domaine `anywhere.ci` dans « Domain settings ».

## ⚙️ À compléter / personnaliser

- **Formulaire de devis** : remplacez `VOTRE_CLE_WEB3FORMS_ICI` dans `src/pages/index.astro`
  par votre clé [Web3Forms](https://web3forms.com/) (sinon le formulaire ouvre le logiciel mail).
- **Espace client** : le bouton « Accéder à mon compte » (dans `src/layouts/Base.astro`)
  pointe vers `#` — remplacez par l'URL réelle de votre plateforme.
- **Pages légales** : remplacez les mentions `【à compléter】` (raison sociale, RCCM, hébergeur…).
- **Domaine** : l'URL `https://anywhere.ci` est définie dans `astro.config.mjs` (`site`).

---
© VEKTOR — Tous droits réservés
