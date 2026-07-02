# Déploiement du site ANYWHERE (anywhere.ci)

Architecture : **GitHub → Netlify (build auto) → domaine anywhere.ci (Netim)**.
Chaque `git push` sur `main` reconstruit et publie le site automatiquement.

## 1. GitHub (une seule fois)

1. Créer un dépôt **privé** sur https://github.com/new — nom suggéré : `anywhere-site`.
   Ne rien initialiser (pas de README, pas de .gitignore).
2. Pousser le code local :

```bash
cd C:\ANYWHERE\anywhere-astro
git remote add origin https://github.com/<VOTRE_COMPTE>/anywhere-site.git
git push -u origin main
```

## 2. Netlify (une seule fois)

1. Créer un compte sur https://app.netlify.com/ (bouton « Sign up with GitHub » — le plus simple).
2. **Add new site → Import an existing project → GitHub** → choisir `anywhere-site`.
3. Les réglages de build sont détectés automatiquement via `netlify.toml`
   (commande `npm run build`, dossier `dist`, Node 22). Ne rien changer.
4. Cliquer **Deploy** : le site est en ligne en ~1 minute sur une URL `*.netlify.app`.

## 3. Domaine anywhere.ci

### Côté Netlify
1. Site → **Domain management → Add a domain** → saisir `anywhere.ci` → Verify.
2. Ajouter aussi `www.anywhere.ci` (Netlify redirigera automatiquement vers l'apex).

### Côté Netim (panneau DNS du domaine)
Créer/modifier ces enregistrements :

| Type  | Nom (hôte) | Valeur                       |
|-------|------------|------------------------------|
| A     | @          | `75.2.60.5`                  |
| CNAME | www        | `<votre-site>.netlify.app.`  |

> `<votre-site>.netlify.app` = l'URL fournie par Netlify à l'étape 2.4.
> Propagation DNS : de quelques minutes à quelques heures.

### HTTPS
Une fois le DNS propagé : Domain management → **HTTPS → Verify DNS → Provision certificate**
(certificat Let's Encrypt gratuit, renouvelé automatiquement). Activer **Force HTTPS**.

## 4. Vérifications post-mise en ligne

- [ ] `https://anywhere.ci` s'ouvre (FR) et `https://anywhere.ci/en/` (EN)
- [ ] Le captcha s'affiche sans avertissement « localhost »
- [ ] Envoyer un devis de test → il arrive sur `commercial-anywhere@mkexpertise.com`
- [ ] `https://anywhere.ci/sitemap-index.xml` et `/robots.txt` répondent
- [ ] Déclarer le site sur **Google Search Console** (https://search.google.com/search-console)
      → propriété de domaine `anywhere.ci` → soumettre le sitemap
- [ ] Créer la fiche **Google Business Profile** (référencement local Abidjan)

## 5. Publier une mise à jour (au quotidien)

```bash
cd C:\ANYWHERE\anywhere-astro
# ... modifier les fichiers (ex. nouvel article dans src/content/blog/) ...
git add -A
git commit -m "Description du changement"
git push
```

Netlify reconstruit et publie automatiquement (~1 min).

## Mémo

- Article de blog = fichier Markdown dans `src/content/blog/` (front-matter : title,
  description, pubDate, tags). Le sitemap, le flux RSS et la liste se mettent à jour seuls.
- Reste à compléter : le **numéro RCCM** dans `src/pages/mentions-legales.astro`
  et `src/pages/en/legal.astro` (placeholder `【n° RCCM à compléter】`).
