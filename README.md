# portfolio

Portfolio professionnel réalisé avec React, TypeScript et Vite.

## Personnalisation

Modifiez les informations professionnelles dans `src/portfolioData.ts` :

- identité, titre, e-mail et liens sociaux ;
- compétences ;
- projets, expériences et formation ;
- certifications et services ;
- URL du CV (`cvUrl`) ;
- point d’envoi du formulaire (`formEndpoint`).

Placez votre CV PDF dans `public/` puis renseignez son nom dans `cvUrl`, sans barre oblique
initiale (par exemple `cv.pdf`). Le lien ajoute automatiquement le chemin de base Vite.
Pour activer le formulaire, renseignez une URL compatible avec une requête `POST` ou utilisez
un service de formulaires externe. Sans URL, le formulaire propose un lien `mailto:` prérempli ;
la personne doit envoyer le message depuis son application de messagerie.

## Développement

```bash
npm install
npm run dev
```

## Vérifications

```bash
npm run lint
npm run build
npm run preview
```

## Déploiement

Déployez le dossier `dist` sur une plateforme statique telle que Netlify, Vercel, GitHub Pages
ou Cloudflare Pages. Configurez auparavant les informations personnelles et les liens réels.

Pour un domaine personnalisé ou une URL à la racine, définissez `VITE_BASE_PATH=/`.
Pour un déploiement GitHub Pages dans un sous-chemin, définissez par exemple
`VITE_BASE_PATH=/nom-du-depot/` avant la compilation. Pour ce dépôt, la configuration par défaut
est `/portfolio/`. Le workflow
`.github/workflows/deploy.yml` construit et publie automatiquement `dist` sur GitHub Pages
après un push sur la branche `main`.
