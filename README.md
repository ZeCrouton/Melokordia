# Melokordia

Application web pour apprendre la guitare acoustique depuis zéro, en pratiquant.
Gratuite, sans publicité, sans compte : la progression reste sur l'appareil.

## Développement

```bash
npm install
npm run dev      # serveur local
npm test         # tests unitaires
npm run build    # build de production (dossier dist/)
```

## Déploiement

Poussé sur `main`, le workflow `.github/workflows/deploy.yml` construit et publie sur GitHub Pages.
Réglage à faire une fois : *Settings > Pages > Source : GitHub Actions*.

Le site est servi sous `/melokordia/` (voir `base` dans `vite.config.ts`).

## Structure

```
src/
  app/          routes et mise en page
  components/   éléments réutilisables
  features/     écrans (accueil, parcours, exercices, progrès, réglages)
  content/      univers, notes, doigts
  engine/       niveaux, statistiques
  storage/      IndexedDB, format des sauvegardes (export/import JSON)
  state/        état global
```
